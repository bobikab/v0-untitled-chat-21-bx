import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function GET(request: NextRequest) {
  try {
    // Get user from session cookie
    const sessionToken = request.cookies.get("session_token")?.value

    if (!sessionToken) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Get user ID from session
    const sessionResult = await sql`
      SELECT user_id FROM sessions WHERE session_token = ${sessionToken} AND expires_at > NOW()
    `

    if (sessionResult.length === 0) {
      return NextResponse.json({ error: "Invalid session" }, { status: 401 })
    }

    const userId = sessionResult[0].user_id

    // Fetch all payment methods for the user
    const paymentMethods = await sql`
      SELECT * FROM payment_methods 
      WHERE user_id = ${userId}
      ORDER BY is_default DESC, created_at DESC
    `

    return NextResponse.json({ paymentMethods })
  } catch (error) {
    console.error("Error fetching payment methods:", error)
    return NextResponse.json({ error: "Failed to fetch payment methods" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    // Get user from session cookie
    const sessionToken = request.cookies.get("session_token")?.value

    if (!sessionToken) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Get user ID from session
    const sessionResult = await sql`
      SELECT user_id FROM sessions WHERE session_token = ${sessionToken} AND expires_at > NOW()
    `

    if (sessionResult.length === 0) {
      return NextResponse.json({ error: "Invalid session" }, { status: 401 })
    }

    const userId = sessionResult[0].user_id

    const body = await request.json()
    const { card_type, last_four, expiry_month, expiry_year, name_on_card, billing_address_id, is_default } = body

    // If this is set as default, unset all other defaults
    if (is_default) {
      await sql`
        UPDATE payment_methods SET is_default = false WHERE user_id = ${userId}
      `
    }

    // Insert new payment method
    const result = await sql`
      INSERT INTO payment_methods (
        user_id, card_type, last_four, expiry_month, expiry_year, name_on_card, billing_address_id, is_default
      ) VALUES (
        ${userId}, ${card_type}, ${last_four}, ${expiry_month}, ${expiry_year}, 
        ${name_on_card}, ${billing_address_id || null}, ${is_default || false}
      )
      RETURNING *
    `

    return NextResponse.json({ paymentMethod: result[0] }, { status: 201 })
  } catch (error) {
    console.error("Error creating payment method:", error)
    return NextResponse.json({ error: "Failed to create payment method" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    // Get user from session cookie
    const sessionToken = request.cookies.get("session_token")?.value

    if (!sessionToken) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Get user ID from session
    const sessionResult = await sql`
      SELECT user_id FROM sessions WHERE session_token = ${sessionToken} AND expires_at > NOW()
    `

    if (sessionResult.length === 0) {
      return NextResponse.json({ error: "Invalid session" }, { status: 401 })
    }

    const userId = sessionResult[0].user_id

    const { searchParams } = new URL(request.url)
    const id = searchParams.get("id")

    if (!id) {
      return NextResponse.json({ error: "Payment method ID required" }, { status: 400 })
    }

    // Delete payment method
    const result = await sql`
      DELETE FROM payment_methods WHERE id = ${id} AND user_id = ${userId}
      RETURNING *
    `

    if (result.length === 0) {
      return NextResponse.json({ error: "Payment method not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error deleting payment method:", error)
    return NextResponse.json({ error: "Failed to delete payment method" }, { status: 500 })
  }
}
