import { neon } from "@neondatabase/serverless"

export interface PageRoute {
  id: number
  page_key: string
  url_slug: string
  page_name: string
  page_category: string | null
  is_active: boolean
  created_at: Date
  updated_at: Date
}

/**
 * Get all page routes from the database
 */
export async function getAllRoutes(): Promise<PageRoute[]> {
  const sql = neon(process.env.DATABASE_URL!)
  const routes = await sql`
    SELECT * FROM page_routes 
    WHERE is_active = true 
    ORDER BY page_category, page_name
  `
  return routes as PageRoute[]
}

/**
 * Get a specific route by page key
 */
export async function getRoute(pageKey: string): Promise<PageRoute | null> {
  const sql = neon(process.env.DATABASE_URL!)
  const routes = await sql`
    SELECT * FROM page_routes 
    WHERE page_key = ${pageKey} AND is_active = true
    LIMIT 1
  `
  return (routes[0] as PageRoute) || null
}

/**
 * Get URL for a specific page key
 */
export async function getUrl(pageKey: string): Promise<string> {
  const route = await getRoute(pageKey)
  return route?.url_slug || "#"
}

/**
 * Get routes grouped by category
 */
export async function getRoutesByCategory(): Promise<Record<string, PageRoute[]>> {
  const routes = await getAllRoutes()
  const grouped: Record<string, PageRoute[]> = {}

  for (const route of routes) {
    const category = route.page_category || "other"
    if (!grouped[category]) {
      grouped[category] = []
    }
    grouped[category].push(route)
  }

  return grouped
}
