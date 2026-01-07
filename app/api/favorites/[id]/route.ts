import { neon } from "@neondatabase/serverless"
import { type NextRequest, NextResponse } from "next/server"

const sql = neon(process.env.DATABASE_URL!)

// DELETE - Remove specific product from favorites
export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const sessionToken = request.cookies.get("session_token")?.value

    if (!sessionToken) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 })
    }

    const productId = params.id

    if (!productId) {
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

    // Remove from favorites
    await sql`
      DELETE FROM favorites 
      WHERE user_id = ${userId} 
      AND item_id = ${productId}
    `

    return NextResponse.json({
      success: true,
      message: "Product removed from favorites",
    })
  } catch (error) {
    console.error("[v0] Error removing favorite:", error)
    return NextResponse.json(
      {
        error: "Failed to remove favorite",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 },
    )
  }
}
