import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const productId = searchParams.get("productId")
    const limit = Number.parseInt(searchParams.get("limit") || "12")

    if (!productId) {
      return NextResponse.json({ error: "Product ID is required" }, { status: 400 })
    }

    // Get the categories of the current product
    const categoryResult = await sql`
      SELECT DISTINCT c.id, c.name
      FROM product_categories pc
      JOIN categories c ON pc.category_id = c.id
      WHERE pc.product_id = ${productId}
      LIMIT 3
    `

    if (categoryResult.length === 0) {
      // If no categories found, return random products
      const randomProducts = await sql`
        SELECT 
          p.id,
          pt.name,
          p.price_with_vat as price,
          pi.url as image_url,
          p.product_code
        FROM products p
        LEFT JOIN product_translations pt ON p.id = pt.product_id AND pt.language_code = 'bg'
        LEFT JOIN (
          SELECT DISTINCT ON (product_id) product_id, url
          FROM product_images
          WHERE position = 1
          ORDER BY product_id, position
        ) pi ON p.id = pi.product_id
        WHERE p.id != ${productId} AND p.status = 1
        ORDER BY RANDOM()
        LIMIT ${limit}
      `

      return NextResponse.json({ products: randomProducts })
    }

    // Get products from the same categories
    const categoryIds = categoryResult.map((cat: any) => cat.id)

    const relatedProducts = await sql`
      SELECT DISTINCT
        p.id,
        pt.name,
        p.price_with_vat as price,
        pi.url as image_url,
        p.product_code,
        c.name as category_name
      FROM products p
      LEFT JOIN product_translations pt ON p.id = pt.product_id AND pt.language_code = 'bg'
      LEFT JOIN (
        SELECT DISTINCT ON (product_id) product_id, url
        FROM product_images
        WHERE position = 1
        ORDER BY product_id, position
      ) pi ON p.id = pi.product_id
      JOIN product_categories pc ON p.id = pc.product_id
      JOIN categories c ON pc.category_id = c.id
      WHERE pc.category_id = ANY(${categoryIds}::int[])
        AND p.id != ${productId}
        AND p.status = 1
        AND pt.name IS NOT NULL
        AND pi.url IS NOT NULL
      ORDER BY RANDOM()
      LIMIT ${limit}
    `

    // Add category information to each product
    const productsWithCategories = relatedProducts.map((product: any) => ({
      ...product,
      categories: [{ name: product.category_name }],
    }))

    return NextResponse.json({ products: productsWithCategories })
  } catch (error) {
    console.error("Error fetching related products:", error)
    return NextResponse.json({ error: "Failed to fetch related products" }, { status: 500 })
  }
}
