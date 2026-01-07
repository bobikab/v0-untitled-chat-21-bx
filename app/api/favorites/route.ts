import { neon } from "@neondatabase/serverless"
import { type NextRequest, NextResponse } from "next/server"

const sql = neon(process.env.DATABASE_URL!)

// GET - Fetch user's saved/favorite products
export async function GET(request: NextRequest) {
  try {
    const sessionToken = request.cookies.get("session_token")?.value

    if (!sessionToken) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 })
    }

    // Get user from session
    const sessions = await sql`
      SELECT user_id FROM sessions 
      WHERE session_token = ${sessionToken}
      AND expires_at > NOW()
      LIMIT 1
    `

    if (sessions.length === 0) {
      return NextResponse.json({ error: "Invalid or expired session" }, { status: 401 })
    }

    const userId = sessions[0].user_id

    // Get user's favorite products with full details
    const favorites = await sql`
      SELECT
        f.id as favorite_id,
        f.created_at as saved_at,
        p.id as product_id,
        p.product_code,
        p.price_with_vat,
        p.original_client_price,
        p.currency,
        pt.name as product_name,
        (
          SELECT pi.url 
          FROM product_images pi 
          WHERE pi.product_id = p.id 
          ORDER BY pi.position 
          LIMIT 1
        ) as image_url
      FROM favorites f
      INNER JOIN products p ON f.item_id::int = p.id
      LEFT JOIN product_translations pt ON p.id = pt.product_id AND pt.language_code = 'bg'
      WHERE f.user_id = ${userId}
      ORDER BY f.created_at DESC
    `

    // Transform favorites to match expected format
    const transformedFavorites = favorites.map((fav: any) => {
      const originalPrice = Number.parseFloat(fav.original_client_price || "0")
      const finalPrice = originalPrice * 1.2

      return {
        favorite_id: fav.favorite_id,
        product_id: fav.product_id,
        name: fav.product_name || fav.product_code || `Product ${fav.product_id}`,
        price: finalPrice.toFixed(2),
        currency: fav.currency,
        image_url: fav.image_url || "/placeholder.svg?height=300&width=300",
        saved_at: fav.saved_at,
      }
    })

    return NextResponse.json({
      favorites: transformedFavorites,
      total: transformedFavorites.length,
    })
  } catch (error) {
    console.error("[v0] Error fetching favorites:", error)
    return NextResponse.json(
      {
        error: "Failed to fetch favorites",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 },
    )
  }
}

// POST - Add product to favorites (toggle)
export async function POST(request: NextRequest) {
  try {
    const sessionToken = request.cookies.get("session_token")?.value

    if (!sessionToken) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 })
    }

    const { product_id } = await request.json()

    if (!product_id) {
      return NextResponse.json({ error: "Product ID is required" }, { status: 400 })
    }

    // Get user from session
    const sessions = await sql`
      SELECT user_id FROM sessions 
      WHERE session_token = ${sessionToken}
      AND expires_at > NOW()
      LIMIT 1
    `

    if (sessions.length === 0) {
      return NextResponse.json({ error: "Invalid or expired session" }, { status: 401 })
    }

    const userId = sessions[0].user_id

    // Check if already favorited
    const existing = await sql`
      SELECT id FROM favorites 
      WHERE user_id = ${userId} 
      AND item_id = ${product_id.toString()}
    `

    if (existing.length > 0) {
      // Remove from favorites (toggle off)
      await sql`
        DELETE FROM favorites 
        WHERE user_id = ${userId} 
        AND item_id = ${product_id.toString()}
      `

      return NextResponse.json({
        success: true,
        action: "removed",
        message: "Product removed from favorites",
      })
    } else {
      // Add to favorites
      await sql`
        INSERT INTO favorites (user_id, item_id)
        VALUES (${userId}, ${product_id.toString()})
      `

      return NextResponse.json({
        success: true,
        action: "added",
        message: "Product added to favorites",
      })
    }
  } catch (error) {
    console.error("[v0] Error toggling favorite:", error)
    return NextResponse.json(
      {
        error: "Failed to toggle favorite",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 },
    )
  }
}
