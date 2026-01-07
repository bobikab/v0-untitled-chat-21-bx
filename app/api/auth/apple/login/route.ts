import { NextResponse } from "next/server"

export async function POST() {
  try {
    const clientId = process.env.APPLE_CLIENT_ID
    const redirectUri = `${process.env.NEXT_PUBLIC_BASE_URL}/api/auth/apple`

    if (!clientId) {
      return NextResponse.json({ error: "Apple Client ID not configured" }, { status: 500 })
    }

    // Generate state parameter for security
    const state = Math.random().toString(36).substring(2, 15)

    const params = new URLSearchParams({
      client_id: clientId,
      redirect_uri: redirectUri,
      response_type: "code",
      scope: "name email",
      response_mode: "form_post",
      state: state,
    })

    const authUrl = `https://appleid.apple.com/auth/authorize?${params.toString()}`

    return NextResponse.json({ authUrl })
  } catch (error) {
    console.error("Apple login initialization error:", error)
    return NextResponse.json({ error: "Failed to initialize Apple login" }, { status: 500 })
  }
}
