import { NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

interface Category {
  id: number
  name: string
  parent_id: number | null
  product_count: number
  children?: Category[]
}

function buildCategoryTree(categories: Category[]): Category[] {
  const categoryMap = new Map<number, Category>()
  const rootCategories: Category[] = []

  // First pass: create all category objects with product_count
  categories.forEach((cat) => {
    categoryMap.set(cat.id, {
      id: cat.id,
      name: cat.name,
      parent_id: cat.parent_id,
      product_count: cat.product_count,
      children: [],
    })
  })

  // Second pass: build the tree structure
  categories.forEach((cat) => {
    const category = categoryMap.get(cat.id)!

    if (cat.parent_id === null) {
      rootCategories.push(category)
    } else {
      const parent = categoryMap.get(cat.parent_id)
      if (parent) {
        if (!parent.children) {
          parent.children = []
        }
        parent.children.push(category)
      }
    }
  })

  return rootCategories
}

export async function GET() {
  try {
    // Get all categories with product counts
    const categoriesData = await sql`
      SELECT 
        c.id,
        c.name,
        c.parent_id,
        COALESCE(pc.product_count, 0) as product_count
      FROM categories c
      LEFT JOIN (
        SELECT 
          pcl.category_id,
          COUNT(DISTINCT pcl.product_id) as product_count
        FROM product_categories_link pcl
        INNER JOIN products p ON pcl.product_id = p.id
        WHERE p.status IN (0, 1, 2)
        GROUP BY pcl.category_id
      ) pc ON c.id = pc.category_id
      ORDER BY c.parent_id NULLS FIRST, c.name
    `

    const categories = categoriesData as Category[]

    // Build the category tree
    const categoryTree = buildCategoryTree(categories)

    // Calculate summary statistics
    const totalCategories = categories.length
    const rootCategories = categories.filter((cat) => cat.parent_id === null).length
    const categoriesWithChildren = categoryTree.filter((cat) => cat.children && cat.children.length > 0).length

    return NextResponse.json({
      success: true,
      categories: categoryTree,
      summary: {
        totalCategories,
        rootCategories,
        categoriesWithChildren,
      },
    })
  } catch (error) {
    console.error("Error fetching categories:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch categories",
        categories: [],
        summary: {
          totalCategories: 0,
          rootCategories: 0,
          categoriesWithChildren: 0,
        },
      },
      { status: 500 },
    )
  }
}
