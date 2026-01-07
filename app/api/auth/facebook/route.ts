import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"
import crypto from "crypto"

const sql = neon(process.env.DATABASE_URL!)

export const dynamic = "force-dynamic"

export async function GET(request: NextRequest) {
  try {
    console.log("[v0] Facebook OAuth callback started")
    const { searchParams } = new URL(request.url)
    const code = searchParams.get("code")
    const error = searchParams.get("error")

    if (error) {
      console.error("[v0] Facebook OAuth error:", error)
      return NextResponse.redirect(new URL("/checkout?error=oauth_error", request.url))
    }

    if (!code) {
      console.error("[v0] No code provided in callback")
      return NextResponse.redirect(new URL("/checkout?error=oauth_error", request.url))
    }

    console.log("[v0] Exchanging code for access token")
    // Exchange code for access token
    const tokenResponse = await fetch("https://graph.facebook.com/v18.0/oauth/access_token", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        client_id: process.env.FACEBOOK_APP_ID!,
        client_secret: process.env.FACEBOOK_APP_SECRET!,
        redirect_uri: `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/api/auth/facebook`,
        code,
      }),
    })

    if (!tokenResponse.ok) {
      const errorText = await tokenResponse.text()
      console.error("[v0] Token exchange failed:", errorText)
      return NextResponse.redirect(new URL("/checkout?error=token_exchange_failed", request.url))
    }

    const tokenData = await tokenResponse.json()
    const accessToken = tokenData.access_token
    console.log("[v0] Access token received")

    // Get user info from Facebook
    console.log("[v0] Fetching user info from Facebook")
    const userResponse = await fetch(
      `https://graph.facebook.com/me?fields=id,name,email,picture&access_token=${accessToken}`,
    )

    if (!userResponse.ok) {
      const errorText = await userResponse.text()
      console.error("[v0] User info fetch failed:", errorText)
      return NextResponse.redirect(new URL("/checkout?error=user_info_failed", request.url))
    }

    const userData = await userResponse.json()
    console.log("[v0] User data received:", { email: userData.email, name: userData.name })

    // Facebook doesn't always provide email, even when requested
    // This can happen if user hasn't verified email or declined to share it
    let userEmail = userData.email

    if (!userEmail) {
      console.log("[v0] Email not provided by Facebook, using fallback")
      // Use Facebook ID as fallback to create a unique placeholder email
      userEmail = `facebook_${userData.id}@placeholder.local`
    }

    // Check if user exists in database
    console.log("[v0] Checking if user exists in database")
    const existingUsers = await sql`
      SELECT * FROM users WHERE email = ${userEmail}
    `

    let userId: number

    if (existingUsers.length === 0) {
      console.log("[v0] Creating new user")
      const newUser = await sql`
        INSERT INTO users (email, name, first_name, password_hash, created_at, updated_at, announcements, apps_and_media)
        VALUES (${userEmail}, ${userData.name}, ${userData.name.split(" ")[0]}, NULL, NOW(), NOW(), true, true)
        RETURNING *
      `
      userId = newUser[0].id
      console.log("[v0] New user created with ID:", userId)
    } else {
      console.log("[v0] User exists, updating")
      // Update existing user
      await sql`
        UPDATE users 
        SET name = ${userData.name}, updated_at = NOW()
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

    const response = NextResponse.redirect(new URL("/checkout?facebook_login=success", request.url))
    response.cookies.set("session_token", sessionToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 30 * 24 * 60 * 60, // 30 days
      path: "/",
    })

    console.log("[v0] Facebook OAuth completed successfully")
    return response
  } catch (error) {
    console.error("[v0] Facebook OAuth callback error:", error)
    return NextResponse.redirect(new URL("/checkout?error=oauth_failed", request.url))
  }
}
