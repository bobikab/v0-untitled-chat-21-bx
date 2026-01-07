import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"
import crypto from "crypto"

const sql = neon(process.env.DATABASE_URL!)

export const dynamic = "force-dynamic"

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const code = searchParams.get("code")
  const error = searchParams.get("error")
  const state = searchParams.get("state")

  if (error) {
    return NextResponse.redirect(new URL("/checkout?error=oauth_error", request.url))
  }

  if (!code) {
    // Redirect to Google OAuth
    const googleClientId = process.env.GOOGLE_CLIENT_ID
    if (!googleClientId) {
      return NextResponse.json({ error: "Google OAuth not configured" }, { status: 500 })
    }

    const redirectUri = `${request.nextUrl.origin}/api/auth/google`
    const scope = "openid email profile"

    const googleAuthUrl =
      `https://accounts.google.com/o/oauth2/v2/auth?` +
      `client_id=${googleClientId}&` +
      `redirect_uri=${encodeURIComponent(redirectUri)}&` +
      `response_type=code&` +
      `scope=${encodeURIComponent(scope)}&` +
      `access_type=offline&` +
      `prompt=consent`

    return NextResponse.redirect(googleAuthUrl)
  }

  try {
    console.log("[v0] Google OAuth callback started")
    // Exchange code for tokens
    console.log("[v0] Exchanging code for access token")
    const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        client_id: process.env.GOOGLE_CLIENT_ID!,
        client_secret: process.env.GOOGLE_CLIENT_SECRET!,
        code,
        grant_type: "authorization_code",
        redirect_uri: `${request.nextUrl.origin}/api/auth/google`,
      }),
    })

    const tokens = await tokenResponse.json()

    if (!tokenResponse.ok) {
      console.error("[v0] Token exchange failed:", tokens)
      return NextResponse.redirect(new URL("/checkout?error=token_exchange_failed", request.url))
    }

    console.log("[v0] Access token received")
    // Get user info from Google
    console.log("[v0] Fetching user info from Google")
    const userResponse = await fetch("https://www.googleapis.com/oauth2/v2/userinfo", {
      headers: {
        Authorization: `Bearer ${tokens.access_token}`,
      },
    })

    const userInfo = await userResponse.json()

    if (!userResponse.ok) {
      console.error("[v0] Failed to get user info:", userInfo)
      return NextResponse.redirect(new URL("/checkout?error=user_info_failed", request.url))
    }

    console.log("[v0] User data received:", { email: userInfo.email, name: userInfo.name })

    const userEmail = userInfo.email

    console.log("[v0] Checking if user exists in database")
    const existingUsers = await sql`
      SELECT * FROM users WHERE email = ${userEmail}
    `

    let userId: number

    if (existingUsers.length === 0) {
      console.log("[v0] Creating new user")
      // Create new user with NULL password_hash for OAuth
      const newUser = await sql`
        INSERT INTO users (email, name, first_name, password_hash, created_at, updated_at, announcements, apps_and_media)
        VALUES (${userEmail}, ${userInfo.name}, ${userInfo.given_name || userInfo.name.split(" ")[0]}, NULL, NOW(), NOW(), true, true)
        RETURNING *
      `
      userId = newUser[0].id
      console.log("[v0] New user created with ID:", userId)
    } else {
      console.log("[v0] User exists, updating")
      // Update existing user
      await sql`
        UPDATE users 
        SET name = ${userInfo.name}, updated_at = NOW()
        WHERE email = ${userEmail}
      `
      userId = existingUsers[0].id
      console.log("[v0] User updated with ID:", userId)
    }

    console.log("[v0] Creating session token")
    const sessionToken = crypto.randomBytes(32).toString("hex")
    const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 days

    await sql`
      INSERT INTO sessions (user_id, session_token, expires_at, created_at)
      VALUES (${userId}, ${sessionToken}, ${expiresAt.toISOString()}, NOW())
    `
    console.log("[v0] Session created successfully")

    const redirectPath = state ? decodeURIComponent(state) : "/checkout?google_login=success"
    const response = NextResponse.redirect(new URL(redirectPath, request.url))
    response.cookies.set("session_token", sessionToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 30 * 24 * 60 * 60, // 30 days
      path: "/",
    })

    console.log("[v0] Google OAuth completed successfully")
    return response
  } catch (error) {
    console.error("[v0] Google OAuth error:", error)
    return NextResponse.redirect(new URL("/checkout?error=oauth_failed", request.url))
  }
}
