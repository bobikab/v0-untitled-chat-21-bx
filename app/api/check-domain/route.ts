import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const domain = searchParams.get("domain")
  const page = Number.parseInt(searchParams.get("page") || "1")
  const limit = Number.parseInt(searchParams.get("limit") || "10")

  if (!domain) {
    return NextResponse.json({ error: "Domain parameter is required" }, { status: 400 })
  }

  console.log(`Checking domain availability for: ${domain}`)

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
          // Wait before next retry
          await new Promise((resolve) => setTimeout(resolve, 1000))
        }
      } catch (error) {
        console.log(`Attempt ${attempt}/${MAX_RETRIES}: Error fetching ${url}. Retrying...`)
        // Wait before next retry
        await new Promise((resolve) => setTimeout(resolve, 1000))
      }
    }

    if (!success) {
      throw new Error(`Failed to fetch ${url} after ${MAX_RETRIES} attempts`)
    }

    return data
  }

  try {
    // First, fetch all available TLDs from GoDaddy API with retry
    const tldsData = await fetchWithRetry("https://api.godaddy.com/v1/domains/tlds", {
      method: "GET",
      headers: {
        Authorization: "sso-key gHKbBdhmpwee_HbsJdki1zzy2nivud46FNE:Y8Us8t4BBJ5LwaG6vhwngP",
        Accept: "application/json",
      },
      cache: "no-store",
    })

    console.log(`Fetched ${tldsData.length} TLDs from GoDaddy API`)

    // Extract just the TLD names
    const availableTlds = tldsData.map((tld: { name: string }) => tld.name.toLowerCase())

    // Clean up the domain input - remove invalid characters and handle multiple dots
    let cleanedDomain = domain.trim().replace(/[^a-zA-Z0-9.]/g, "")
    // Replace multiple consecutive dots with a single dot
    cleanedDomain = cleanedDomain.replace(/\.{2,}/g, ".")
    // Remove trailing dots
    cleanedDomain = cleanedDomain.replace(/\.+$/, "")

    let domainName = cleanedDomain
    let tld = "com" // Default TLD if none is specified

    // Check if the input has any valid TLD
    let hasTld = false

    // First, check if there's a dot in the domain
    if (cleanedDomain.includes(".")) {
      // Split by dots to get all parts
      const parts = cleanedDomain.split(".")
      // Remove empty parts (which might occur from consecutive dots)
      const filteredParts = parts.filter((part) => part.length > 0)

      if (filteredParts.length > 1) {
        const potentialTld = filteredParts[filteredParts.length - 1]

        // If the last part is a valid TLD, use it
        if (availableTlds.includes(potentialTld.toLowerCase())) {
          tld = potentialTld.toLowerCase()
          // Join all parts except the last one (the TLD)
          domainName = filteredParts.slice(0, filteredParts.length - 1).join("")
          hasTld = true
        } else {
          // If not a valid TLD, treat everything as the domain name
          domainName = filteredParts.join("")
        }
      } else {
        // If there's only one part after splitting, it's the domain name
        domainName = filteredParts[0]
      }
    } else {
      // No dots, treat the whole input as domain name
      domainName = cleanedDomain
    }

    // If no valid TLD was found, use the default (.com)
    if (!hasTld) {
      cleanedDomain = `${domainName}.${tld}`
    } else {
      cleanedDomain = `${domainName}.${tld}`
    }

    console.log(`Cleaned domain: ${cleanedDomain}`)

    // Check availability of the main domain with retry
    const mainDomainData = await fetchWithRetry(
      `https://api.godaddy.com/v1/domains/available?domain=${cleanedDomain}`,
      {
        method: "GET",
        headers: {
          Authorization: "sso-key gHKbBdhmpwee_HbsJdki1zzy2nivud46FNE:Y8Us8t4BBJ5LwaG6vhwngP",
          Accept: "application/json",
        },
        cache: "no-store",
      },
    )

    console.log("GoDaddy API response for main domain:", mainDomainData)

    // Calculate pagination for TLDs
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedTlds = availableTlds
      .filter((altTld) => altTld !== tld) // Skip the current TLD
      .slice(startIndex, endIndex)

    // For real data, we should use the bulk availability check
    // But GoDaddy's API has rate limits, so we'll check them one by one
    const alternativesPromises = paginatedTlds.map(async (altTld) => {
      const altDomain = `${domainName}.${altTld}`

      // Check alternative domain with retry
      const altData = await fetchWithRetry(`https://api.godaddy.com/v1/domains/available?domain=${altDomain}`, {
        method: "GET",
        headers: {
          Authorization: "sso-key gHKbBdhmpwee_HbsJdki1zzy2nivud46FNE:Y8Us8t4BBJ5LwaG6vhwngP",
          Accept: "application/json",
        },
        cache: "no-store",
      })

      // Return the actual data from the API without any modifications
      return {
        domain: altDomain,
        available: altData.available,
        price: altData.price,
        currency: altData.currency || "$",
      }
    })

    // Wait for all alternative domain checks to complete
    const alternatives = await Promise.all(alternativesPromises)

    // Select 4 random TLDs for the bundle (different from the main TLD)
    const bundleTlds = availableTlds
      .filter((bundleTld) => bundleTld !== tld)
      .sort(() => 0.5 - Math.random())
      .slice(0, 4)

    // Check prices for bundle domains
    const bundlePricePromises = bundleTlds.map(async (bundleTld) => {
      const bundleDomain = `${domainName}.${bundleTld}`
      try {
        const bundleData = await fetchWithRetry(`https://api.godaddy.com/v1/domains/available?domain=${bundleDomain}`, {
          method: "GET",
          headers: {
            Authorization: "sso-key gHKbBdhmpwee_HbsJdki1zzy2nivud46FNE:Y8Us8t4BBJ5LwaG6vhwngP",
            Accept: "application/json",
          },
          cache: "no-store",
        })
        return bundleData.price || 0
      } catch {
        return 0
      }
    })

    const bundlePrices = await Promise.all(bundlePricePromises)

    // Calculate total price (main domain + bundle domains)
    const bundleOriginalPrice = (mainDomainData.price || 0) + bundlePrices.reduce((sum, price) => sum + price, 0)

    // Calculate discounted price (20% off for bundle)
    const bundleDiscountedPrice = Math.round(bundleOriginalPrice * 0.8)
    const savePercentage = Math.round(((bundleOriginalPrice - bundleDiscountedPrice) / bundleOriginalPrice) * 100)

    // Return both the main domain result and alternatives
    return NextResponse.json({
      main: {
        domain: cleanedDomain,
        available: mainDomainData.available,
        price: mainDomainData.price,
        currency: mainDomainData.currency || "$",
        definitive: mainDomainData.definitive || true,
      },
      alternatives,
      bundle: {
        tlds: bundleTlds,
        price: bundleDiscountedPrice,
        originalPrice: bundleOriginalPrice,
        savePercentage: savePercentage,
      },
      pagination: {
        currentPage: page,
        totalPages: Math.ceil((availableTlds.length - 1) / limit),
        totalTlds: availableTlds.length - 1,
        hasMore: endIndex < availableTlds.length - 1,
      },
    })
  } catch (error) {
    // If we've exhausted all retries and still failed, throw the error
    // This will cause the request to fail rather than returning mock data
    throw error
  }
}
