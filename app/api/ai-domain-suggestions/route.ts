import { openai } from "@ai-sdk/openai"
import { generateText } from "ai"
import { NextResponse } from "next/server"

export async function POST(req: Request) {
  try {
    const { description } = await req.json()

    if (!description || description.trim() === "") {
      return NextResponse.json({ error: "Business description is required" }, { status: 400 })
    }

    // Check if OpenAI API key is available
    if (!process.env.OPENAI_API_KEY) {
      console.error("OpenAI API key is missing")
      return NextResponse.json(
        { error: "AI service is currently unavailable. Please try again later." },
        { status: 503 },
      )
    }

    const prompt = `
      You are a domain name suggestion expert. Based on the following business description, 
      suggest 10 creative, memorable, and available domain names. 
      
      Business description: "${description}"
      
      Rules for domain suggestions:
      - Keep names short and memorable (ideally under 15 characters)
      - Avoid hyphens and numbers unless they make sense for the brand
      - Include a mix of .com domains and other TLDs (.io, .co, .app, etc.)
      - Be creative but relevant to the business
      - Each domain should be unique and distinct
      
      Format your response as a JSON array of objects with 'domain' and 'reason' properties.
      Example: [{"domain": "example.com", "reason": "Short, memorable, and directly relates to your business"}]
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

      return NextResponse.json({ suggestions })
    } catch (aiError) {
      console.error("AI generation error:", aiError)
      return NextResponse.json(
        { error: "Failed to generate domain suggestions. The AI service may be experiencing issues." },
        { status: 500 },
      )
    }
  } catch (error) {
    console.error("Error generating domain suggestions:", error)
    return NextResponse.json({ error: "Failed to process your request" }, { status: 500 })
  }
}
