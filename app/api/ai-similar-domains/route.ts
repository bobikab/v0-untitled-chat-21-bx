import { openai } from "@ai-sdk/openai"
import { generateText } from "ai"
import { NextResponse } from "next/server"

export async function POST(req: Request) {
  try {
    const { domain } = await req.json()

    if (!domain || domain.trim() === "") {
      return NextResponse.json({ error: "Domain is required" }, { status: 400 })
    }

    // Check if OpenAI API key is available
    if (!process.env.OPENAI_API_KEY) {
      console.error("OpenAI API key is missing")
      return NextResponse.json(
        { error: "AI service is currently unavailable. Please try again later." },
        { status: 503 },
      )
    }

    // Extract domain name without TLD for better suggestions
    const domainParts = domain.split(".")
    const domainName = domainParts.length > 1 ? domainParts.slice(0, -1).join(".") : domain
    const tld = domainParts.length > 1 ? domainParts[domainParts.length - 1] : "com"

    const prompt = `
      You are a domain name suggestion expert. Based on the following domain name, 
      suggest 8 alternative domain names that are similar in meaning, style, or purpose.
      
      Original domain: "${domain}"
      Domain name without TLD: "${domainName}"
      
      Rules for domain suggestions:
      - Keep names short and memorable (ideally under 15 characters)
      - Avoid hyphens and numbers unless they make sense for the brand
      - Include a mix of .com domains and other TLDs (.io, .co, .app, etc.)
      - Be creative but maintain similarity to the original domain concept
      - Each domain should be unique and distinct
      - Focus on names that would be likely available (not common words or phrases)
      - Ensure the domain name follows valid domain name format (letters, numbers, hyphens only)
      
      Format your response as a JSON array of objects with 'domain' and 'reason' properties.
      Example: [{"domain": "example.com", "reason": "Similar to the original but with a slight variation"}]
    `

    try {
      const { text } = await generateText({
        model: openai("gpt-4o"),
        prompt: prompt,
      })

      // Parse the response as JSON
      let suggestions
      try {
        suggestions = JSON.parse(text)
      } catch (error) {
        // If parsing fails, extract JSON from the text
        const jsonMatch = text.match(/\[[\s\S]*\]/)
        if (jsonMatch) {
          suggestions = JSON.parse(jsonMatch[0])
        } else {
          throw new Error("Failed to parse AI response")
        }
      }

      // Retry function for API calls with a maximum of 10 attempts
      const fetchWithRetry = async (url: string, options: RequestInit) => {
        const MAX_RETRIES = 10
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

      // Check availability for each suggested domain
      const checkAvailabilityPromises = suggestions.map(async (suggestion: { domain: string; reason: string }) => {
        try {
          // Clean up the domain to ensure it's valid
          const cleanDomain = suggestion.domain.trim().toLowerCase()

          // Check domain availability with GoDaddy API
          const availabilityData = await fetchWithRetry(
            `https://api.godaddy.com/v1/domains/available?domain=${cleanDomain}`,
            {
              method: "GET",
              headers: {
                Authorization: "sso-key gHKbBdhmpwee_HbsJdki1zzy2nivud46FNE:Y8Us8t4BBJ5LwaG6vhwngP",
                Accept: "application/json",
              },
              cache: "no-store",
            },
          )

          return {
            domain: cleanDomain,
            reason: suggestion.reason,
            available: availabilityData.available,
            price: availabilityData.price,
            currency: availabilityData.currency || "$",
          }
        } catch (error) {
          console.error(`Error checking availability for ${suggestion.domain}:`, error)
          // Return the suggestion with default values if API check fails
          return {
            domain: suggestion.domain,
            reason: suggestion.reason,
            available: false,
            price: undefined,
            currency: "$",
            error: "Could not check availability",
          }
        }
      })

      // Wait for all availability checks to complete
      const suggestionsWithAvailability = await Promise.all(checkAvailabilityPromises)

      // Sort suggestions to show available domains first
      const sortedSuggestions = suggestionsWithAvailability.sort((a, b) => {
        if (a.available && !b.available) return -1
        if (!a.available && b.available) return 1
        return 0
      })

      return NextResponse.json({ suggestions: sortedSuggestions })
    } catch (aiError) {
      console.error("AI generation error:", aiError)
      return NextResponse.json(
        { error: "Failed to generate similar domain suggestions. The AI service may be experiencing issues." },
        { status: 500 },
      )
    }
  } catch (error) {
    console.error("Error generating similar domain suggestions:", error)
    return NextResponse.json({ error: "Failed to process your request" }, { status: 500 })
  }
}
