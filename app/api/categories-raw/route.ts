import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function GET() {
  try {
    console.log("=== Raw Categories Data ===")

    const categories = await sql`
      SELECT 
        c.*,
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
      ORDER BY c.id
    `

    console.log(`Found ${categories.length} categories:`)
    console.log(JSON.stringify(categories, null, 2))

    return Response.json({
      success: true,
      count: categories.length,
      categories: categories,
    })
  } catch (error) {
    console.error("Error fetching raw categories:", error)
    return Response.json(
      {
        error: "Failed to fetch raw categories",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 },
    )
  }
}
