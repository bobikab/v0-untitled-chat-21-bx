import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function GET(request: NextRequest, { params }: { params: { productId: string } }) {
  try {
    const productId = params.productId
    const { searchParams } = new URL(request.url)
    const limit = Number.parseInt(searchParams.get("limit") || "3")
    const offset = Number.parseInt(searchParams.get("offset") || "0")

    // Get reviews
    const reviews = await sql`
      SELECT 
        id,
        user_name,
        rating,
        title,
        review_text,
        verified_purchase,
        top_reviewer,
        item_details,
        helpful_count,
        not_helpful_count,
        images,
        created_at
      FROM product_reviews
      WHERE product_id = ${productId}
      ORDER BY created_at DESC
      LIMIT ${limit}
      OFFSET ${offset}
    `

    // Get rating statistics
    const stats = await sql`
      SELECT 
        COUNT(*) as total_reviews,
        AVG(rating)::numeric(3,1) as average_rating,
        COUNT(CASE WHEN rating = 5 THEN 1 END) as five_star,
        COUNT(CASE WHEN rating = 4 THEN 1 END) as four_star,
        COUNT(CASE WHEN rating = 3 THEN 1 END) as three_star,
        COUNT(CASE WHEN rating = 2 THEN 1 END) as two_star,
        COUNT(CASE WHEN rating = 1 THEN 1 END) as one_star
      FROM product_reviews
      WHERE product_id = ${productId}
    `

    // Get customer images
    const imagesResult = await sql`
      SELECT images
      FROM product_reviews
      WHERE product_id = ${productId}
        AND images IS NOT NULL
        AND array_length(images, 1) > 0
      LIMIT 4
    `

    const customerImages = imagesResult.flatMap((r) => r.images || []).slice(0, 4)

    return NextResponse.json({
      reviews,
      stats: stats[0],
      customerImages,
      hasMore: reviews.length === limit,
    })
  } catch (error) {
    console.error("[v0] Error fetching reviews:", error)
    return NextResponse.json({ error: "Failed to fetch reviews" }, { status: 500 })
  }
}
