import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get("q")?.trim() || ""

    console.log("[v0] Search products query:", query)

    if (!query) {
      return NextResponse.json({ products: [] })
    }

    const searchTerm = query.toLowerCase()

    const products = await sql`
      SELECT DISTINCT 
        p.id,
        p.product_code,
        p.reference_number,
        COALESCE(pt.name, p.product_code) as name,
        p.price_with_vat as price,
        p.original_client_price,
        p.currency,
        COALESCE(
          (SELECT url FROM product_images WHERE product_id = p.id ORDER BY position LIMIT 1),
          '/placeholder.svg?height=100&width=100'
        ) as image_url,
        c.id as category_id,
        c.name as category_name,
        CASE 
          WHEN LOWER(COALESCE(pt.name, p.product_code)) LIKE ${searchTerm + "%"} THEN 1
          WHEN LOWER(COALESCE(pt.name, p.product_code)) LIKE ${"%" + searchTerm + "%"} THEN 2
          WHEN LOWER(p.product_code) LIKE ${"%" + searchTerm + "%"} THEN 3
          WHEN LOWER(p.reference_number) LIKE ${"%" + searchTerm + "%"} THEN 4
          ELSE 5
        END as priority
      FROM products p
      LEFT JOIN product_translations pt ON p.id = pt.product_id AND pt.language_code = 'bg'
      LEFT JOIN product_categories_link pcl ON p.id = pcl.product_id
      LEFT JOIN categories c ON pcl.category_id = c.id
      WHERE 
        (LOWER(COALESCE(pt.name, p.product_code)) ILIKE ${"%" + searchTerm + "%"}
        OR LOWER(p.product_code) ILIKE ${"%" + searchTerm + "%"}
        OR LOWER(p.reference_number) ILIKE ${"%" + searchTerm + "%"})
        AND p.status IN (0, 1, 2)
      ORDER BY priority, name
      LIMIT 20
    `

    console.log("[v0] Search products found:", products.length)

    const transformedProducts = products.map((product) => ({
      ...product,
      image_urls: [product.image_url], // Convert single image_url to array format
    }))

    return NextResponse.json({ products: transformedProducts })
  } catch (error) {
    console.error("Search products error:", error)
    return NextResponse.json({ products: [] })
  }
}
