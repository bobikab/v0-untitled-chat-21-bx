import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const domain = searchParams.get("domain")

  if (!domain) {
    return NextResponse.json({ error: "Domain parameter is required" }, { status: 400 })
  }

  console.log(`Fetching domain suggestions for: ${domain}`)

  // Retry function for API calls with a maximum of 50 attempts
  const fetchWithRetry = async (url: string, options: RequestInit) => {
    const MAX_RETRIES = 50
    let attempt = 0
    let success = false
    let data = null

    while (!success && attempt < MAX_RETRIES) {
      attempt++
      console.log(`API attempt ${attempt}/${MAX_RETRIES} for ${url}`)

      try {
        const response = await fetch(url, options)

        if (response.ok) {
          data = await response.json()
          success = true
          console.log(`API succeeded on attempt ${attempt} for ${url}`)
        } else {
          console.log(`Attempt ${attempt}/${MAX_RETRIES}: API error: ${response.status} for ${url}. Retrying...`)
          await new Promise((resolve) => setTimeout(resolve, 1000))
        }
      } catch (error) {
        console.log(`Attempt ${attempt}/${MAX_RETRIES}: Error fetching ${url}. Retrying...`)
        await new Promise((resolve) => setTimeout(resolve, 1000))
      }
    }

    if (!success) {
      throw new Error(`Failed to fetch ${url} after ${MAX_RETRIES} attempts`)
    }

    return data
  }

  try {
    // Extract domain name without TLD
    const domainParts = domain.split(".")
    const domainName = domainParts.length > 1 ? domainParts.slice(0, -1).join("") : domain

    // Fetch all available TLDs from GoDaddy API
    const tldsData = await fetchWithRetry("https://api.godaddy.com/v1/domains/tlds", {
      method: "GET",
      headers: {
        Authorization: "sso-key gHKbBdhmpwee_HbsJdki1zzy2nivud46FNE:Y8Us8t4BBJ5LwaG6vhwngP",
        Accept: "application/json",
      },
      cache: "no-store",
    })

    // Use a larger pool of TLDs to ensure we get 4 available domains
    const targetTlds = [
      "info",
      "online",
      "life",
      "wtf",
      "store",
      "tech",
      "site",
      "website",
      "space",
      "fun",
      "club",
      "xyz",
      "shop",
      "digital",
    ]

    // Check availability and prices for each TLD
    const suggestionsPromises = targetTlds.map(async (tld) => {
      const altDomain = `${domainName}.${tld}`

      try {
        const altData = await fetchWithRetry(`https://api.godaddy.com/v1/domains/available?domain=${altDomain}`, {
          method: "GET",
          headers: {
            Authorization: "sso-key gHKbBdhmpwee_HbsJdki1zzy2nivud46FNE:Y8Us8t4BBJ5LwaG6vhwngP",
            Accept: "application/json",
          },
          cache: "no-store",
        })

        // Only include if domain is available and has a valid price
        if (!altData.available || !altData.price || typeof altData.price !== "number") {
          console.log(`Skipping ${altDomain}: available=${altData.available}, price=${altData.price}`)
          return null
        }

        // Convert price from millionths to dollars, then to BGN (1 USD ≈ 1.8 BGN)
        const priceInDollars = altData.price / 1000000
        const priceInBGN = priceInDollars * 1.8

        // Validate that the final price is a valid number
        if (isNaN(priceInBGN)) {
          console.log(`Skipping ${altDomain}: invalid price calculation`)
          return null
        }

        return {
          ext: `.${tld}`,
          domain: altDomain,
          price: priceInBGN.toFixed(2),
          available: true,
          currency: "лв.",
        }
      } catch (error) {
        console.error(`Error checking ${altDomain}:`, error)
        return null
      }
    })

    const allSuggestions = (await Promise.all(suggestionsPromises)).filter((s) => s !== null)

    // Return only the first 4 available domains with valid prices
    const suggestions = allSuggestions.slice(0, 4)

    return NextResponse.json({ suggestions })
  } catch (error) {
    console.error("Error fetching domain suggestions:", error)
    return NextResponse.json({ error: "Failed to fetch domain suggestions" }, { status: 500 })
  }
}
