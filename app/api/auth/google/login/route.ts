import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const googleClientId = process.env.GOOGLE_CLIENT_ID
    if (!googleClientId) {
      return NextResponse.json({ error: "Google OAuth not configured" }, { status: 500 })
    }

    const redirectUri = `${request.nextUrl.origin}/api/auth/google`
    const scope = "openid email profile"

    const redirect = request.nextUrl.searchParams.get("redirect")
    const state = redirect ? encodeURIComponent(redirect) : ""

    const googleAuthUrl =
      `https://accounts.google.com/o/oauth2/v2/auth?` +
      `client_id=${googleClientId}&` +
      `redirect_uri=${encodeURIComponent(redirectUri)}&` +
      `response_type=code&` +
      `scope=${encodeURIComponent(scope)}&` +
      `access_type=offline&` +
      `prompt=consent` +
      (state ? `&state=${state}` : "")

    return NextResponse.json({ authUrl: googleAuthUrl })
  } catch (error) {
    console.error("Google OAuth initiation error:", error)
    return NextResponse.json({ error: "Failed to initiate Google OAuth" }, { status: 500 })
  }
}
