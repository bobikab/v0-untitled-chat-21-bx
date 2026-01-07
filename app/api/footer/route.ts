import { neon } from "@neondatabase/serverless"

interface FooterLinkRow {
  id: number
  section_title: string
  link_name: string
  link_href: string
  section_position: number
  link_position: number
}

interface FooterBottomContentRow {
  id: number
  content_type: string
  text_content: string | null
  link_href: string | null
  link_text: string | null
  position: number
}

interface FooterSectionData {
  id: number
  title: string
  links: {
    id: number
    text: string
    href: string
    order_index: number
  }[]
  order_index: number
}

interface FooterBottomContent {
  shopText: string[]
  shopLinks: { text: string; href: string }[]
  copyright: string
  legalLinks: { text: string; href: string }[]
  country: string
}

function structureFooterData(links: FooterLinkRow[]): FooterSectionData[] {
  const sectionsMap = new Map<string, FooterSectionData>()

  for (const link of links) {
    if (!sectionsMap.has(link.section_title)) {
      sectionsMap.set(link.section_title, {
        id: link.section_position,
        title: link.section_title,
        links: [],
        order_index: link.section_position,
      })
    }

    const section = sectionsMap.get(link.section_title)!
    section.links.push({
      id: link.id,
      text: link.link_name,
      href: link.link_href,
      order_index: link.link_position,
    })
  }

  const sections = Array.from(sectionsMap.values())
  sections.forEach((section) => {
    section.links.sort((a, b) => a.order_index - b.order_index)
  })
  sections.sort((a, b) => a.order_index - b.order_index)

  return sections
}

function structureBottomContent(rows: FooterBottomContentRow[]): FooterBottomContent {
  const shopText: string[] = []
  const shopLinks: { text: string; href: string }[] = []
  let copyright = ""
  const legalLinks: { text: string; href: string }[] = []
  let country = ""

  for (const row of rows) {
    switch (row.content_type) {
      case "shop_text":
        if (row.text_content) shopText.push(row.text_content)
        break
      case "shop_link":
        if (row.link_text && row.link_href) {
          shopLinks.push({ text: row.link_text, href: row.link_href })
        }
        break
      case "copyright":
        if (row.text_content) copyright = row.text_content
        break
      case "legal_link":
        if (row.link_text && row.link_href) {
          legalLinks.push({ text: row.link_text, href: row.link_href })
        }
        break
      case "country":
        if (row.text_content) country = row.text_content
        break
    }
  }

  return { shopText, shopLinks, copyright, legalLinks, country }
}

export async function GET() {
  const connectionString = process.env.DATABASE_URL || process.env.POSTGRES_URL || process.env.POSTGRES_PRISMA_URL

  console.log("[v0] Footer API - Connection string available:", !!connectionString)

  if (!connectionString) {
    console.error("[v0] Footer API - No database connection string found")
    return Response.json({ error: "No database connection" }, { status: 500 })
  }

  try {
    const sql = neon(connectionString)

    console.log("[v0] Footer API - Fetching footer data from database...")

    const [links, bottomContentRows] = await Promise.all([
      sql<FooterLinkRow[]>`
        SELECT 
          id,
          section_title,
          link_name,
          link_href,
          section_position,
          link_position
        FROM footer_links
        ORDER BY section_position, link_position
      `,
      sql<FooterBottomContentRow[]>`
        SELECT 
          id,
          content_type,
          text_content,
          link_href,
          link_text,
          position
        FROM footer_bottom_content
        ORDER BY position
      `,
    ])

    console.log("[v0] Footer API - Fetched links:", links.length)
    console.log("[v0] Footer API - Fetched bottom content rows:", bottomContentRows.length)

    const footerSections = structureFooterData(links)
    const bottomContent = structureBottomContent(bottomContentRows)

    console.log("[v0] Footer API - Structured sections:", footerSections.length)
    console.log(
      "[v0] Footer API - Section titles:",
      footerSections.map((s) => s.title),
    )

    return Response.json({ sections: footerSections, bottomContent })
  } catch (err) {
    console.error("[v0] Footer API query failed:", err)
    return Response.json({ error: "Failed to fetch footer data" }, { status: 500 })
  }
}
