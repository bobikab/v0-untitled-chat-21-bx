import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"
import jwt from "jsonwebtoken"

const sql = neon(process.env.DATABASE_URL!)

export const dynamic = "force-dynamic"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const code = searchParams.get("code")
    const state = searchParams.get("state")

    if (!code) {
      return NextResponse.redirect(new URL("/checkout?error=oauth_error", request.url))
    }

    // Exchange authorization code for tokens
    const tokenResponse = await fetch("https://appleid.apple.com/auth/token", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        client_id: process.env.APPLE_CLIENT_ID!,
        client_secret: await generateAppleClientSecret(),
        code,
        grant_type: "authorization_code",
        redirect_uri: `${process.env.NEXT_PUBLIC_BASE_URL}/api/auth/apple`,
      }),
    })

    if (!tokenResponse.ok) {
      console.error("Apple token exchange failed:", await tokenResponse.text())
      return NextResponse.redirect(new URL("/checkout?error=token_exchange_failed", request.url))
    }

    const tokenData = await tokenResponse.json()
    const { id_token } = tokenData

    if (!id_token) {
      return NextResponse.redirect(new URL("/checkout?error=no_id_token", request.url))
    }

    // Decode the ID token to get user information
    const decodedToken = jwt.decode(id_token) as any

    if (!decodedToken || !decodedToken.sub) {
      return NextResponse.redirect(new URL("/checkout?error=invalid_token", request.url))
    }

    const appleId = decodedToken.sub
    const email = decodedToken.email
    const name = decodedToken.name || "Apple User"

    // Check if user exists
    const existingUser = await sql`
      SELECT * FROM users WHERE email = ${email} OR reset_token = ${appleId}
    `

    let user
    if (existingUser.length > 0) {
      // Update existing user
      user = await sql`
        UPDATE users 
        SET 
          reset_token = ${appleId},
          updated_at = NOW()
        WHERE id = ${existingUser[0].id}
        RETURNING *
      `
    } else {
      // Create new user
      user = await sql`
        INSERT INTO users (
          email, 
          name, 
          reset_token,
          created_at, 
          updated_at
        ) VALUES (
          ${email}, 
          ${name}, 
          ${appleId},
          NOW(), 
          NOW()
        ) RETURNING *
      `
    }

    // Create session
    const sessionToken = generateSessionToken()
    const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 days

    await sql`
      INSERT INTO sessions (user_id, session_token, expires_at, created_at, updated_at)
      VALUES (${user[0].id}, ${sessionToken}, ${expiresAt}, NOW(), NOW())
    `

    // Set session cookie and redirect
    const response = NextResponse.redirect(new URL("/checkout?apple_login=success", request.url))
    response.cookies.set("session_token", sessionToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 30 * 24 * 60 * 60, // 30 days
    })

    return response
  } catch (error) {
    console.error("Apple OAuth error:", error)
    return NextResponse.redirect(new URL("/checkout?error=oauth_failed", request.url))
  }
}

async function generateAppleClientSecret() {
  const now = Math.floor(Date.now() / 1000)
  const payload = {
    iss: process.env.APPLE_TEAM_ID,
    iat: now,
    exp: now + 3600, // 1 hour
    aud: "https://appleid.apple.com",
    sub: process.env.APPLE_CLIENT_ID,
  }

  // Note: In production, you would use your Apple private key here
  // For now, we'll use a placeholder - you need to implement proper JWT signing
  return jwt.sign(payload, process.env.APPLE_PRIVATE_KEY?.replace(/\\n/g, "\n") || "placeholder", {
    algorithm: "ES256",
    header: {
      kid: process.env.APPLE_KEY_ID,
    },
  })
}

function generateSessionToken(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36)
}
