import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function GET(request: NextRequest) {
  try {
    const sessionResponse = await fetch(`${request.nextUrl.origin}/api/auth/session`, {
      headers: request.headers,
    })

    if (!sessionResponse.ok) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const session = await sessionResponse.json()
    const userId = session.user?.id

    if (!userId) {
      return NextResponse.json({ error: "User not found" }, { status: 401 })
    }

    // Fetch all domain orders for the user
    const domains = await sql`
      SELECT 
        id,
        order_number,
        domain_name,
        price,
        registration_years,
        status,
        payment_method,
        auto_renew,
        expires_at,
        created_at
      FROM domain_orders
      WHERE user_id = ${userId}
      ORDER BY created_at DESC
    `

    return NextResponse.json({ domains })
  } catch (error) {
    console.error("[v0] Error fetching user domains:", error)
    return NextResponse.json({ error: "Failed to fetch domains" }, { status: 500 })
  }
}
