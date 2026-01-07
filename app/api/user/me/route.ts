import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function GET(request: NextRequest) {
  try {
    const sessionToken = request.cookies.get("session_token")?.value

    if (!sessionToken) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 })
    }

    const session = await sql`
      SELECT * FROM sessions 
      WHERE session_token = ${sessionToken} 
      AND expires_at > NOW()
      LIMIT 1
    `

    if (session.length === 0) {
      return NextResponse.json({ error: "Invalid or expired session" }, { status: 401 })
    }

    const user = await sql`
      SELECT id, email, name, first_name, last_name, created_at
      FROM users 
      WHERE id = ${session[0].user_id}
      LIMIT 1
    `

    if (user.length === 0) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    return NextResponse.json({
      id: user[0].id,
      email: user[0].email,
      name: user[0].name || `${user[0].first_name || ""} ${user[0].last_name || ""}`.trim(),
      firstName: user[0].first_name,
      lastName: user[0].last_name,
      createdAt: user[0].created_at,
    })
  } catch (error) {
    console.error("Error fetching user data:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
