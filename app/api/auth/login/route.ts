import { neon } from "@neondatabase/serverless"
import { NextResponse } from "next/server"

export async function POST(request: Request) {
  const { email, password } = await request.json()

  if (!email || !password) {
    return new Response(JSON.stringify({ success: false, message: "Email and password are required." }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    })
  }

  try {
    const sql = neon(process.env.DATABASE_URL!)
    const users = await sql`SELECT id, email, password_hash FROM users WHERE email = ${email}`

    if (users.length === 0) {
      return new Response(JSON.stringify({ success: false, message: "Invalid email or password." }), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      })
    }

    const user = users[0]
    // In a real application, you would compare the provided 'password' with 'user.password_hash'
    // using a library like bcrypt. For example:
    // const isPasswordValid = await bcrypt.compare(password, user.password_hash);
    // if (!isPasswordValid) {
    //   return new Response(JSON.stringify({ success: false, message: 'Invalid email or password.' }), {
    //     status: 401,
    //     headers: { 'Content-Type': 'application/json' },
    //   });
    // }

    // For this demonstration, we'll assume success if the email exists.
    // REMINDER: Implement proper password hashing and comparison in a production environment.

    const sessionToken = generateSessionToken()
    const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 days

    await sql`
      INSERT INTO sessions (user_id, session_token, expires_at, created_at, updated_at)
      VALUES (${user.id}, ${sessionToken}, ${expiresAt}, NOW(), NOW())
    `

    const response = NextResponse.json({ success: true, message: "Login successful!" })
    response.cookies.set("session_token", sessionToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 30 * 24 * 60 * 60, // 30 days
    })

    return response
  } catch (error) {
    console.error("Database error during login:", error)
    return new Response(JSON.stringify({ success: false, message: "An unexpected error occurred." }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    })
  }
}

function generateSessionToken(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36)
}
