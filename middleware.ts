import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { neon } from "@neondatabase/serverless"

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Skip API routes, static files, and Next.js internals
  if (
    pathname.startsWith("/api/") ||
    pathname.startsWith("/_next/") ||
    pathname.startsWith("/static/") ||
    pathname.includes(".")
  ) {
    return NextResponse.next()
  }

  if (pathname === "/") {
    return NextResponse.next()
  }

  const skipRoutes = [
    "/checkout",
    "/bag",
    "/account",
    "/signin",
    "/all",
    "/all-iphone",
    "/search",
    "/domain-results",
    "/shop",
    "/store",
    "/compare",
    "/icloud",
    "/contact",
    "/locations",
  ]

  if (skipRoutes.some((route) => pathname.startsWith(route))) {
    return NextResponse.next()
  }

  if (!process.env.DATABASE_URL) {
    console.warn("[v0] DATABASE_URL not configured, skipping dynamic route mapping")
    return NextResponse.next()
  }

  try {
    // Check if we have a custom route mapping in the database
    const sql = neon(process.env.DATABASE_URL)
    const routes = await sql`
      SELECT page_key, url_slug 
      FROM page_routes 
      WHERE url_slug = ${pathname} AND is_active = true
      LIMIT 1
    `

    if (routes.length > 0) {
      const route = routes[0]
      const pageKey = route.page_key as string

      // Map page_key to actual file path
      // For example: 'icloud' -> '/icloud'
      const actualPath = `/${pageKey}`

      // If the pathname doesn't match the page_key, rewrite it
      if (pathname !== actualPath) {
        console.log(`[v0] Rewriting ${pathname} to ${actualPath}`)
        const url = request.nextUrl.clone()
        url.pathname = actualPath
        return NextResponse.rewrite(url)
      }
    }
  } catch (error) {
    console.error("[v0] Middleware error:", error)
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
}
