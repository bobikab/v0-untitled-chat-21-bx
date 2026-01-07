import { neon } from "@neondatabase/serverless"
import type { NextRequest } from "next/server"

const sql = neon(process.env.DATABASE_URL!)

export async function GET(request: NextRequest, { params }: { params: { slug: string[] } }) {
  try {
    const slug = params.slug.join("/")
    console.log("Category API called with raw slug:", slug)

    // Decode URL-encoded slug (handles Cyrillic characters)
    const decodedSlug = decodeURIComponent(slug)
    console.log("Decoded slug:", decodedSlug)

    // Clean up the slug - remove trailing hyphens and normalize
    const cleanSlug = decodedSlug.replace(/-+$/, "").trim()
    console.log("Cleaned slug:", cleanSlug)

    // Split the slug to handle nested categories
    const slugParts = cleanSlug
      .split("/")
      .map((part) => part.trim())
      .filter((part) => part.length > 0)
    console.log("Slug parts:", slugParts)

    // Try to find the category by name with various matching strategies
    let category = null
    let searchTerm = ""

    if (slugParts.length > 0) {
      // Try the last part first (most specific category)
      searchTerm = slugParts[slugParts.length - 1]

      // Try exact match first
      let categories = await sql`
        SELECT id, name, parent_id
        FROM categories
        WHERE LOWER(name) = LOWER(${searchTerm})
        LIMIT 1
      `

      if (categories.length === 0) {
        // Try with spaces instead of hyphens
        const spaceVersion = searchTerm.replace(/-/g, " ")
        console.log("Trying with spaces:", spaceVersion)

        categories = await sql`
          SELECT id, name, parent_id
          FROM categories
          WHERE LOWER(name) = LOWER(${spaceVersion})
          LIMIT 1
        `
      }

      if (categories.length === 0) {
        // Try partial match
        console.log("Trying partial match for:", searchTerm)

        categories = await sql`
          SELECT id, name, parent_id
          FROM categories
          WHERE LOWER(name) ILIKE LOWER(${"%" + searchTerm + "%"})
          OR LOWER(name) ILIKE LOWER(${"%" + searchTerm.replace(/-/g, " ") + "%"})
          ORDER BY 
            CASE 
              WHEN LOWER(name) = LOWER(${searchTerm}) THEN 1
              WHEN LOWER(name) = LOWER(${searchTerm.replace(/-/g, " ")}) THEN 2
              ELSE 3
            END
          LIMIT 1
        `
      }

      if (categories.length > 0) {
        category = categories[0]
      }
    }

    // If still no category found, try the full slug
    if (!category && slugParts.length > 1) {
      const fullSlug = slugParts.join(" ")
      console.log("Trying full slug:", fullSlug)

      const categories = await sql`
        SELECT id, name, parent_id
        FROM categories
        WHERE LOWER(name) ILIKE LOWER(${"%" + fullSlug + "%"})
        LIMIT 1
      `

      if (categories.length > 0) {
        category = categories[0]
      }
    }

    // If still no category found, return all available categories for debugging
    if (!category) {
      console.log("No category found, fetching all categories for debugging")

      const allCategories = await sql`
        SELECT id, name, parent_id
        FROM categories
        ORDER BY name
        LIMIT 20
      `

      console.log(
        "Available categories:",
        allCategories.map((c) => c.name),
      )

      return Response.json(
        {
          error: "Category not found",
          slug: decodedSlug,
          cleanSlug: cleanSlug,
          slugParts: slugParts,
          searchTerm: searchTerm,
          availableCategories: allCategories.map((c) => c.name),
          suggestion: "Try one of the available categories listed above",
        },
        { status: 404 },
      )
    }

    console.log("Found category:", category)

    // Get breadcrumbs (parent categories)
    const breadcrumbs = []
    let currentCategory = category

    // Build breadcrumbs by traversing up the parent chain
    while (currentCategory) {
      breadcrumbs.unshift(currentCategory)

      if (currentCategory.parent_id) {
        const parentResult = await sql`
          SELECT id, name, parent_id
          FROM categories
          WHERE id = ${currentCategory.parent_id}
        `
        currentCategory = parentResult[0] || null
      } else {
        currentCategory = null
      }
    }

    // Get subcategories
    const subcategories = await sql`
      SELECT id, name, parent_id
      FROM categories
      WHERE parent_id = ${category.id}
      ORDER BY name
    `

    // Get product count for this category (including subcategories)
    let productCount = 0
    try {
      // Check if product_categories_link table exists
      const tableCheck = await sql`
        SELECT COUNT(*)::int as count
        FROM information_schema.tables
        WHERE table_name = 'product_categories_link'
      `

      if (tableCheck[0]?.count > 0) {
        // Get all subcategory IDs recursively
        const getAllSubcategoryIds = async (categoryId: number): Promise<number[]> => {
          const subcats = await sql`
            SELECT id FROM categories WHERE parent_id = ${categoryId}
          `

          let allIds = [categoryId]

          for (const subcat of subcats) {
            const subIds = await getAllSubcategoryIds(subcat.id)
            allIds = allIds.concat(subIds)
          }

          return allIds
        }

        // Get all category IDs including subcategories
        const allCategoryIds = await getAllSubcategoryIds(category.id)

        // Count products from all categories and subcategories
        if (allCategoryIds.length > 0) {
          const countResult = await sql`
            SELECT COUNT(DISTINCT product_id)::int as count
            FROM product_categories_link
            WHERE category_id = ANY(${allCategoryIds})
          `
          productCount = countResult[0]?.count || 0
        }
      } else {
        // Fallback: estimate based on category distribution
        const totalProducts = await sql`SELECT COUNT(*)::int as count FROM products`
        const totalCategories = await sql`SELECT COUNT(*)::int as count FROM categories`
        productCount = Math.floor((totalProducts[0]?.count || 0) / (totalCategories[0]?.count || 1))
      }
    } catch (error) {
      console.log("Could not get product count:", error)
      productCount = 8 // Default estimate
    }

    const response = {
      category,
      breadcrumbs,
      subcategories,
      productCount,
    }

    console.log("Returning category response:", response)
    return Response.json(response)
  } catch (error) {
    console.error("Error in category API:", error)
    return Response.json(
      {
        error: "Failed to fetch category",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 },
    )
  }
}
