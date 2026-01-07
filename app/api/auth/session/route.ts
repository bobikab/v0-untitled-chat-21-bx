import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export const dynamic = "force-dynamic"

export async function GET(request: NextRequest) {
  try {
    const sessionToken = request.cookies.get("session_token")?.value

    if (!sessionToken) {
      return NextResponse.json({ authenticated: false }, { status: 200 })
    }

    // Check if session exists and is valid
    const sessions = await sql`
      SELECT s.*, u.id as user_id, u.email, u.name, u.first_name
      FROM sessions s
      JOIN users u ON s.user_id = u.id
      WHERE s.session_token = ${sessionToken}
      AND s.expires_at > NOW()
    `

    if (sessions.length === 0) {
      return NextResponse.json({ authenticated: false }, { status: 200 })
    }

    const session = sessions[0]

    return NextResponse.json(
      {
        authenticated: true,
        user: {
          id: session.user_id,
          email: session.email,
          name: session.name,
          firstName: session.first_name,
        },
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("[v0] Session check error:", error)
    return NextResponse.json({ authenticated: false }, { status: 200 })
  }
}
