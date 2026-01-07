import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  // Retry function with a maximum of 50 attempts
  const fetchWithRetry = async () => {
    const MAX_RETRIES = 50
    let attempt = 0
    let success = false
    let data = null

    while (!success && attempt < MAX_RETRIES) {
      attempt++
      console.log(`TLDs API attempt ${attempt}/${MAX_RETRIES}`)

      try {
        // Fetch all available TLDs from GoDaddy API
        const response = await fetch("https://api.godaddy.com/v1/domains/tlds", {
          method: "GET",
          headers: {
            Authorization: "sso-key gHKbBdhmpwee_HbsJdki1zzy2nivud46FNE:Y8Us8t4BBJ5LwaG6vhwngP",
            Accept: "application/json",
          },
          cache: "no-store",
        })

        if (response.ok) {
          data = await response.json()
          success = true
          console.log(`TLDs API succeeded on attempt ${attempt}`)
        } else {
          console.log(`Attempt ${attempt}/${MAX_RETRIES}: GoDaddy TLDs API error: ${response.status}. Retrying...`)
          // Wait before next retry
          await new Promise((resolve) => setTimeout(resolve, 1000))
        }
      } catch (error) {
        console.log(`Attempt ${attempt}/${MAX_RETRIES}: Error fetching TLDs. Retrying...`)
        // Wait before next retry
        await new Promise((resolve) => setTimeout(resolve, 1000))
      }
    }

    if (!success) {
      throw new Error(`Failed to fetch TLDs after ${MAX_RETRIES} attempts`)
    }

    return data
  }

  try {
    // Execute the retry function
    const tldsData = await fetchWithRetry()

    // Return all TLDs directly from the API
    return NextResponse.json(tldsData)
  } catch (error) {
    console.error("Error fetching TLDs after maximum retries:", error)
    return NextResponse.json([], { status: 200 }) // Return empty array instead of error
  }
}
