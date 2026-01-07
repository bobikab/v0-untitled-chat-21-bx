import { NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function GET() {
  try {
    const links = await sql`
      SELECT id, name, href, position
      FROM search_quick_links
      WHERE is_active = true
      ORDER BY position ASC
    `

    return NextResponse.json(links)
  } catch (error) {
    console.error("Error fetching search quick links:", error)
    return NextResponse.json({ error: "Failed to fetch search quick links" }, { status: 500 })
  }
}
