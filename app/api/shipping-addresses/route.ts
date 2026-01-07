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

    // Fetch all shipping addresses for the user
    const addresses = await sql`
      SELECT * FROM shipping_addresses 
      WHERE user_id = ${userId}
      ORDER BY is_default DESC, created_at DESC
    `

    return NextResponse.json({ addresses })
  } catch (error) {
    console.error("Error fetching shipping addresses:", error)
    return NextResponse.json({ error: "Failed to fetch addresses" }, { status: 500 })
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
    const { name, address_line1, address_line2, city, state, postal_code, country, phone, is_default } = body

    // If this is set as default, unset all other defaults
    if (is_default) {
      await sql`
        UPDATE shipping_addresses SET is_default = false WHERE user_id = ${userId}
      `
    }

    // Insert new address
    const result = await sql`
      INSERT INTO shipping_addresses (
        user_id, name, address_line1, address_line2, city, state, postal_code, country, phone, is_default
      ) VALUES (
        ${userId}, ${name}, ${address_line1}, ${address_line2 || null}, ${city}, ${state || null}, 
        ${postal_code}, ${country}, ${phone}, ${is_default || false}
      )
      RETURNING *
    `

    return NextResponse.json({ address: result[0] }, { status: 201 })
  } catch (error) {
    console.error("Error creating shipping address:", error)
    return NextResponse.json({ error: "Failed to create address" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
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
    const { id, name, address_line1, address_line2, city, state, postal_code, country, phone, is_default } = body

    // If this is set as default, unset all other defaults
    if (is_default) {
      await sql`
        UPDATE shipping_addresses SET is_default = false WHERE user_id = ${userId}
      `
    }

    // Update address
    const result = await sql`
      UPDATE shipping_addresses SET
        name = ${name},
        address_line1 = ${address_line1},
        address_line2 = ${address_line2 || null},
        city = ${city},
        state = ${state || null},
        postal_code = ${postal_code},
        country = ${country},
        phone = ${phone},
        is_default = ${is_default || false},
        updated_at = NOW()
      WHERE id = ${id} AND user_id = ${userId}
      RETURNING *
    `

    if (result.length === 0) {
      return NextResponse.json({ error: "Address not found" }, { status: 404 })
    }

    return NextResponse.json({ address: result[0] })
  } catch (error) {
    console.error("Error updating shipping address:", error)
    return NextResponse.json({ error: "Failed to update address" }, { status: 500 })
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
      return NextResponse.json({ error: "Address ID required" }, { status: 400 })
    }

    // Delete address
    const result = await sql`
      DELETE FROM shipping_addresses WHERE id = ${id} AND user_id = ${userId}
      RETURNING *
    `

    if (result.length === 0) {
      return NextResponse.json({ error: "Address not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error deleting shipping address:", error)
    return NextResponse.json({ error: "Failed to delete address" }, { status: 500 })
  }
}
