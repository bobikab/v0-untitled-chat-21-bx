import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function POST(request: NextRequest) {
  try {
    console.log("[v0] Creating domain order - starting")

    // Check authentication
    const sessionResponse = await fetch(`${request.nextUrl.origin}/api/auth/session`, {
      headers: request.headers,
    })

    console.log("[v0] Session response status:", sessionResponse.status)

    if (!sessionResponse.ok) {
      console.log("[v0] Session check failed - unauthorized")
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const sessionData = await sessionResponse.json()
    const userId = sessionData.user?.id

    console.log("[v0] User ID from session:", userId)

    if (!userId) {
      console.log("[v0] No user ID found in session")
      return NextResponse.json({ error: "User not found" }, { status: 401 })
    }

    const body = await request.json()
    const { items, totalPrice, paymentMethod, billingAddress } = body

    console.log("[v0] Order details:", { itemCount: items.length, totalPrice, paymentMethod })

    // Generate order number
    const orderNumber = `DOM-${Date.now()}-${Math.random().toString(36).substring(2, 9).toUpperCase()}`

    console.log("[v0] Generated order number:", orderNumber)

    for (const item of items) {
      const registrationYears = item.duration ? Number.parseInt(item.duration) : 1
      const expiresAt = new Date()
      expiresAt.setFullYear(expiresAt.getFullYear() + registrationYears)

      console.log("[v0] Inserting domain order:", { domain: item.name, price: item.price, years: registrationYears })

      await sql`
        INSERT INTO domain_orders (
          user_id,
          order_number,
          domain_name,
          price,
          registration_years,
          status,
          payment_method,
          auto_renew,
          expires_at,
          created_at,
          updated_at
        )
        VALUES (
          ${userId},
          ${orderNumber},
          ${item.name},
          ${item.price},
          ${registrationYears},
          'active',
          ${paymentMethod || "card"},
          true,
          ${expiresAt.toISOString()},
          NOW(),
          NOW()
        )
      `
    }

    console.log("[v0] Domain order created successfully")

    return NextResponse.json({
      success: true,
      orderNumber: orderNumber,
    })
  } catch (error) {
    console.error("[v0] Error creating domain order:", error)
    const errorMessage = error instanceof Error ? error.message : "Unknown error"
    console.error("[v0] Error details:", errorMessage)
    return NextResponse.json(
      {
        error: "Failed to create order",
        details: errorMessage,
      },
      { status: 500 },
    )
  }
}
