import { NextResponse } from "next/server"

export async function POST() {
  try {
    const facebookAppId = process.env.FACEBOOK_APP_ID
    const redirectUri = `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/api/auth/facebook`

    if (!facebookAppId) {
      return NextResponse.json({ error: "Facebook App ID not configured" }, { status: 500 })
    }

    const scope = "email,public_profile"
    const authUrl = `https://www.facebook.com/v18.0/dialog/oauth?client_id=${facebookAppId}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=${scope}&response_type=code&state=facebook_oauth`

    return NextResponse.json({ authUrl })
  } catch (error) {
    console.error("Facebook login initiation error:", error)
    return NextResponse.json({ error: "Failed to initiate Facebook login" }, { status: 500 })
  }
}
