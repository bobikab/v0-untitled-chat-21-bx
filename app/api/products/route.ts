import { neon } from "@neondatabase/serverless"
import type { NextRequest } from "next/server"

const sql = neon(process.env.DATABASE_URL!)

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const random = searchParams.get("random") === "true"
    const page = Number.parseInt(searchParams.get("page") || "1")
    const limit = Number.parseInt(searchParams.get("limit") || "50")
    const categoryId = searchParams.get("categoryId")
    const allProducts = searchParams.get("allProducts") === "true"
    const offset = (page - 1) * limit

    console.log("Products API called with:", { page, limit, categoryId, offset, allProducts })

    let products = []
    let totalCount = 0

    if (random) {
      const limit = Number.parseInt(searchParams.get("limit") || "3") // Default to 3 for random

      const result = await sql`
        SELECT
          p.id,
          p.original_id,
          p.reference_number,
          p.product_code,
          p.price_with_vat as price,
          p.original_client_price,
          p.currency,
          p.manufacturer_id,
          p.status,
          pt.name as product_name,
          COALESCE(
            json_agg(
              json_build_object(
                'url', pi.url,
                'position', pi.position
              ) ORDER BY pi.position
            ) FILTER (WHERE pi.url IS NOT NULL),
            '[]'::json
          ) as images
        FROM products p
        LEFT JOIN product_images pi ON p.id = pi.product_id
        LEFT JOIN product_translations pt ON p.id = pt.product_id AND pt.language_code = 'bg'
        WHERE p.status IN (0, 1, 2)
        GROUP BY p.id, p.original_id, p.reference_number, p.product_code,
                 p.price_with_vat, p.original_client_price, p.currency,
                 p.manufacturer_id, p.status, pt.name
        ORDER BY RANDOM()
        LIMIT ${limit}
      `
      products = result
      totalCount = result.length // Total count is just the number of random products fetched
      console.log(`Found ${products.length} random products`)
    } else if (allProducts) {
      const result = await sql`
        SELECT
          p.id,
          p.original_id,
          p.reference_number,
          p.product_code,
          p.price_with_vat as price,
          p.original_client_price,
          p.currency,
          p.manufacturer_id,
          p.status,
          p.created_at,
          p.updated_at,
          pt.name as product_name,
          m.name as manufacturer_name,
          COALESCE(
            json_agg(
              json_build_object(
                'url', pi.url,
                'position', pi.position
              ) ORDER BY pi.position
            ) FILTER (WHERE pi.url IS NOT NULL),
            '[]'::json
          ) as images
        FROM products p
        LEFT JOIN product_images pi ON p.id = pi.product_id
        LEFT JOIN product_translations pt ON p.id = pt.product_id AND pt.language_code = 'bg'
        LEFT JOIN manufacturers m ON p.manufacturer_id = m.id
        WHERE p.status IN (0, 1, 2)
        GROUP BY p.id, p.original_id, p.reference_number, p.product_code,
                 p.price_with_vat, p.original_client_price, p.currency,
                 p.manufacturer_id, p.status, p.created_at, p.updated_at, pt.name, m.name
        ORDER BY p.id
        LIMIT ${limit} OFFSET ${offset}
      `

      const countResult = await sql`
        SELECT COUNT(DISTINCT p.id)::int as count
        FROM products p
        WHERE p.status IN (0, 1, 2)
      `

      products = result
      totalCount = countResult[0]?.count || 0

      console.log(`Found ${products.length} products (all products mode), total: ${totalCount}`)
    } else {
      if (!categoryId) {
        return Response.json({
          error: "Category ID is required unless 'random' or 'allProducts' is true",
          products: [],
          pagination: { page: 1, limit: 50, total: 0, totalPages: 0 },
        })
      }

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

      const allCategoryIds = await getAllSubcategoryIds(Number.parseInt(categoryId))

      const result = await sql`
        SELECT
          p.id,
          p.original_id,
          p.reference_number,
          p.product_code,
          p.price_with_vat as price,
          p.original_client_price,
          p.currency,
          p.manufacturer_id,
          p.status,
          p.created_at,
          p.updated_at,
          pt.name as product_name,
          COALESCE(
            json_agg(
              json_build_object(
                'url', pi.url,
                'position', pi.position
              ) ORDER BY pi.position
            ) FILTER (WHERE pi.url IS NOT NULL),
            '[]'::json
          ) as images
        FROM products p
        INNER JOIN product_categories_link pcl ON p.id = pcl.product_id
        LEFT JOIN product_images pi ON p.id = pi.product_id
        LEFT JOIN product_translations pt ON p.id = pt.product_id AND pt.language_code = 'bg'
        WHERE pcl.category_id = ANY(${allCategoryIds})
          AND p.status IN (0, 1, 2)
        GROUP BY p.id, p.original_id, p.reference_number, p.product_code,
                 p.price_with_vat, p.original_client_price, p.currency,
                 p.manufacturer_id, p.status, p.created_at, p.updated_at, pt.name
        ORDER BY p.id
        LIMIT ${limit} OFFSET ${offset}
      `

      const countResult = await sql`
        SELECT COUNT(DISTINCT p.id)::int as count
        FROM products p
        INNER JOIN product_categories_link pcl ON p.id = pcl.product_id
        WHERE pcl.category_id = ANY(${allCategoryIds})
          AND p.status IN (0, 1, 2)
      `

      products = result
      totalCount = countResult[0]?.count || 0

      console.log(`Found ${products.length} products, total: ${totalCount}`)
    }

    const productIds = products.map((p: any) => p.id)

    let productParameters = []
    if (productIds.length > 0) {
      productParameters = await sql`
        SELECT
          ppl.product_id,
          ppl.parameter_id,
          ppl.option_id,
          par.id as param_id,
          part.name as parameter_name,
          po.id as opt_id,
          pot.value as option_value
        FROM product_parameters_link ppl
        INNER JOIN parameters par ON ppl.parameter_id = par.id
        INNER JOIN parameter_translations part ON par.id = part.parameter_id AND part.language_code = 'bg'
        INNER JOIN parameter_options po ON ppl.option_id = po.id
        INNER JOIN parameter_option_translations pot ON po.id = pot.option_id AND pot.language_code = 'bg'
        WHERE ppl.product_id = ANY(${productIds})
      `
    }

    const parametersByProduct = new Map()
    productParameters.forEach((param: any) => {
      if (!parametersByProduct.has(param.product_id)) {
        parametersByProduct.set(param.product_id, [])
      }
      parametersByProduct.get(param.product_id).push({
        parameter_id: param.parameter_id,
        option_id: param.option_id,
        parameter_name: param.parameter_name,
        option_value: param.option_value,
      })
    })

    const transformedProducts = products.map((product: any) => {
      let name = ""
      if (product.product_name && product.product_name.trim()) {
        name = product.product_name.trim()
      } else if (product.product_code && product.product_code.trim()) {
        name = product.product_code
          .replace(/[-_]/g, " ")
          .replace(/\b\w/g, (l: string) => l.toUpperCase())
          .trim()
      } else if (product.reference_number) {
        name = product.reference_number
          .replace(/[-_]/g, " ")
          .replace(/\b\w/g, (l: string) => l.toUpperCase())
          .trim()
      } else {
        name = `Product ${product.id}`
      }

      const imageUrls =
        Array.isArray(product.images) && product.images.length > 0
          ? product.images.map((img: any) => img.url).filter((url: string) => url && url.trim())
          : ["/placeholder.svg?height=460&width=460"]

      return {
        id: product.id,
        original_id: product.original_id?.toString() || "",
        reference_number: product.reference_number || "",
        product_code: product.product_code || "",
        price: Number.parseFloat(product.price || "0"),
        original_client_price: Number.parseFloat(product.original_client_price || "0"),
        currency: product.currency || "BGN",
        manufacturer_id: product.manufacturer_id || 0,
        manufacturer_name: product.manufacturer_name || "",
        status: product.status || 0,
        image_url: imageUrls[0], // First image as primary
        image_urls: imageUrls, // All images for navigation
        alt_text: name,
        is_primary: true,
        name: name,
        parameters: parametersByProduct.get(product.id) || [],
      }
    })

    const totalPages = Math.ceil(totalCount / (random ? limit : limit))

    console.log("Returning products response:", {
      productCount: transformedProducts.length,
      pagination: {
        page: random ? 1 : page,
        limit: random ? limit : limit,
        total: totalCount,
        totalPages: random ? 1 : totalPages,
      },
      sampleProduct: transformedProducts[0]
        ? {
            id: transformedProducts[0].id,
            name: transformedProducts[0].name,
            imageCount: transformedProducts[0].image_urls.length,
            parameterCount: transformedProducts[0].parameters?.length || 0,
          }
        : null,
    })

    return Response.json({
      products: transformedProducts,
      pagination: {
        page: random ? 1 : page,
        limit: random ? limit : limit,
        total: totalCount,
        totalPages: random ? 1 : totalPages,
      },
    })
  } catch (error) {
    console.error("Error fetching products:", error)
    return Response.json(
      {
        error: "Failed to fetch products",
        details: error instanceof Error ? error.message : String(error),
        products: [],
        pagination: { page: 1, limit: 50, total: 0, totalPages: 0 },
      },
      { status: 500 },
    )
  }
}
