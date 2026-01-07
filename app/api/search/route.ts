import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

/* -------------------------------------------------------------
   Static pages that should appear in search results
-------------------------------------------------------------- */
const staticPages = [
  {
    id: "page-shop",
    name: "Shop",
    description: "Explore all products available in our store.",
    href: "/shop",
    category: "Page",
    image_url: "/placeholder.svg?height=128&width=128&text=Shop",
    actions: [{ label: "Go to page", href: "/shop", type: "primary" as const }],
  },
  {
    id: "page-mac-help-me-choose",
    name: "Mac - Help Me Choose",
    description: "Find the perfect Mac for your needs with our guided selection.",
    href: "/mac/help-me-choose",
    category: "Page",
    image_url: "/placeholder.svg?height=128&width=128&text=Mac Help",
    actions: [{ label: "Go to page", href: "/mac/help-me-choose", type: "primary" as const }],
  },
  {
    id: "page-icloud",
    name: "iCloud",
    description: "Learn about iCloud storage, features, and pricing plans.",
    href: "/icloud",
    category: "Page",
    image_url: "/placeholder.svg?height=128&width=128&text=iCloud",
    actions: [{ label: "Go to page", href: "/icloud", type: "primary" as const }],
  },
  {
    id: "page-compare",
    name: "Compare Models",
    description: "Compare different product models side-by-side to make an informed decision.",
    href: "/compare",
    category: "Page",
    image_url: "/placeholder.svg?height=128&width=128&text=Compare",
    actions: [{ label: "Go to page", href: "/compare", type: "primary" as const }],
  },
  {
    id: "page-configure",
    name: "Configure Your Device",
    description: "Customize your new device with various options and accessories.",
    href: "/configure",
    category: "Page",
    image_url: "/placeholder.svg?height=128&width=128&text=Configure",
    actions: [{ label: "Go to page", href: "/configure", type: "primary" as const }],
  },
  {
    id: "page-ipad-air",
    name: "iPad Air",
    description: "Discover the new iPad Air with powerful features and stunning design.",
    href: "/ipad-air",
    category: "Page",
    image_url: "/placeholder.svg?height=128&width=128&text=iPad Air",
    actions: [{ label: "Go to page", href: "/ipad-air", type: "primary" as const }],
  },
  {
    id: "page-services",
    name: "Services",
    description: "Explore all our digital services, including Apple TV+, Apple Music, and more.",
    href: "/services",
    category: "Page",
    image_url: "/placeholder.svg?height=128&width=128&text=Services",
    actions: [{ label: "Go to page", href: "/services", type: "primary" as const }],
  },
  {
    id: "page-bag",
    name: "Shopping Bag",
    description: "View items in your shopping bag and proceed to checkout.",
    href: "/bag",
    category: "Page",
    image_url: "/placeholder.svg?height=128&width=128&text=Bag",
    actions: [{ label: "Go to page", href: "/bag", type: "primary" as const }],
  },
  {
    id: "page-checkout",
    name: "Checkout",
    description: "Complete your purchase securely.",
    href: "/checkout",
    category: "Page",
    image_url: "/placeholder.svg?height=128&width=128&text=Checkout",
    actions: [{ label: "Go to page", href: "/checkout", type: "primary" as const }],
  },
  {
    id: "page-signin",
    name: "Sign In",
    description: "Access your account or create a new one.",
    href: "/signin",
    category: "Page",
    image_url: "/placeholder.svg?height=128&width=128&text=Sign In",
    actions: [{ label: "Go to page", href: "/signin", type: "primary" as const }],
  },
  {
    id: "page-account",
    name: "My Account",
    description: "Manage your profile, orders, and settings.",
    href: "/account",
    category: "Page",
    image_url: "/placeholder.svg?height=128&width=128&text=Account",
    actions: [{ label: "Go to page", href: "/account", type: "primary" as const }],
  },
  {
    id: "page-help-me-choose",
    name: "Help Me Choose",
    description: "Get assistance in choosing the right product for you.",
    href: "/help-me-choose",
    category: "Page",
    image_url: "/placeholder.svg?height=128&width=128&text=Help",
    actions: [{ label: "Go to page", href: "/help-me-choose", type: "primary" as const }],
  },
  {
    id: "page-store",
    name: "Store",
    description: "Find a physical Apple Store near you or browse online.",
    href: "/store",
    category: "Page",
    image_url: "/placeholder.svg?height=128&width=128&text=Store",
    actions: [{ label: "Go to page", href: "/store", type: "primary" as const }],
  },
  {
    id: "page-iphone-16-pro",
    name: "iPhone 16 Pro",
    description: "Discover the new iPhone 16 Pro and iPhone 16 Pro Max.",
    href: "/product/iphone-16-pro",
    category: "Product Page",
    image_url: "/placeholder.svg?height=128&width=128&text=iPhone 16 Pro",
    actions: [{ label: "Learn more", href: "/product/iphone-16-pro", type: "primary" as const }],
  },
  {
    id: "page-iphone-16",
    name: "iPhone 16",
    description: "Discover the new iPhone 16 and iPhone 16 Plus.",
    href: "/product/iphone-16",
    category: "Product Page",
    image_url: "/placeholder.svg?height=128&width=128&text=iPhone 16",
    actions: [{ label: "Learn more", href: "/product/iphone-16", type: "primary" as const }],
  },
  {
    id: "page-all",
    name: "All Products",
    description: "Browse all products available.",
    href: "/all",
    category: "Page",
    image_url: "/placeholder.svg?height=128&width=128&text=All Products",
    actions: [{ label: "Go to page", href: "/all", type: "primary" as const }],
  },
  {
    id: "page-all-iphone",
    name: "All iPhone Models",
    description: "View all iPhone models available.",
    href: "/all-iphone",
    category: "Page",
    image_url: "/placeholder.svg?height=128&width=128&text=All iPhones",
    actions: [{ label: "Go to page", href: "/all-iphone", type: "primary" as const }],
  },
  {
    id: "page-bulgare-store",
    name: "Bulgare Store",
    description: "Explore products from the Bulgare Store.",
    href: "/bulgare-store",
    category: "Page",
    image_url: "/placeholder.svg?height=128&width=128&text=Bulgare Store",
    actions: [{ label: "Go to page", href: "/bulgare-store", type: "primary" as const }],
  },
  {
    id: "page-choose-country",
    name: "Choose Country",
    description: "Select your country or region.",
    href: "/choose-country",
    category: "Page",
    image_url: "/placeholder.svg?height=128&width=128&text=Country",
    actions: [{ label: "Go to page", href: "/choose-country", type: "primary" as const }],
  },
  {
    id: "page-category-links",
    name: "Category Links",
    description: "View all product categories.",
    href: "/category-links",
    category: "Page",
    image_url: "/placeholder.svg?height=128&width=128&text=Categories",
    actions: [{ label: "Go to page", href: "/category-links", type: "primary" as const }],
  },
  {
    id: "page-categories-links",
    name: "Categories Links",
    description: "View all product categories.",
    href: "/categories-links",
    category: "Page",
    image_url: "/placeholder.svg?height=128&width=128&text=Categories",
    actions: [{ label: "Go to page", href: "/categories-links", type: "primary" as const }],
  },
]

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get("q")?.trim()

    if (!query) {
      return NextResponse.json({ error: "Search query is required" }, { status: 400 })
    }

    const searchTerm = query.toLowerCase()
    const allResults: any[] = []

    /* ──────────────────────────────────────────────
       PRODUCT SEARCH
       ─ Joins product_translations and product_images for name, description, and image
       ─ Removed price and original_client_price from SELECT
    ────────────────────────────────────────────── */
    const products = await sql`
      SELECT
        p.id,
        p.product_code,
        p.currency,
        p.manufacturer_id,
        pt.name AS product_name,
        pt.description AS product_description,
        m.name AS manufacturer_name,
        (SELECT pi.url FROM product_images pi WHERE pi.product_id = p.id ORDER BY pi.position LIMIT 1) AS image_url
      FROM products p
      LEFT JOIN product_translations pt ON p.id = pt.product_id AND pt.language_code = 'bg'
      LEFT JOIN manufacturers m ON p.manufacturer_id = m.id
      WHERE
        LOWER(COALESCE(pt.name, p.product_code)) ILIKE ${"%" + searchTerm + "%"} OR
        LOWER(COALESCE(pt.description, '')) ILIKE ${"%" + searchTerm + "%"} OR
        LOWER(m.name) ILIKE ${"%" + searchTerm + "%"} OR
        LOWER(p.product_code) ILIKE ${"%" + searchTerm + "%"}
      ORDER BY
        CASE
          WHEN LOWER(COALESCE(pt.name, p.product_code)) LIKE ${searchTerm + "%"} THEN 1
          WHEN LOWER(COALESCE(pt.name, p.product_code)) LIKE ${"%" + searchTerm + "%"} THEN 2
          ELSE 3
        END,
        COALESCE(pt.name, p.product_code)
      LIMIT 50
    `

    /* ──────────────────────────────────────────────
       CATEGORY SEARCH
       ─ Removed 'description' column reference from SELECT and WHERE
    ────────────────────────────────────────────── */
    const categories = await sql`
      SELECT id, name
      FROM categories
      WHERE LOWER(name) LIKE ${"%" + searchTerm + "%"}
      ORDER BY
        CASE WHEN LOWER(name) LIKE ${searchTerm + "%"} THEN 1 ELSE 2 END,
        name
      LIMIT 10
    `

    /* ──────────────────────────────────────────────
       STATIC PAGES
    ────────────────────────────────────────────── */
    const filteredPages = staticPages.filter(
      (page) => page.name.toLowerCase().includes(searchTerm) || page.description.toLowerCase().includes(searchTerm),
    )

    /* ──────────────────────────────────────────────
       FORMAT CATEGORY RESULTS
    ────────────────────────────────────────────── */
    for (const cat of categories) {
      allResults.push({
        id: `category-${cat.id}`,
        name: cat.name,
        // Provide a default description since 'description' column is removed from query
        description: `Browse all ${cat.name} products`,
        category: "Category",
        href: `/${cat.name.toLowerCase().replace(/\s+/g, "-")}`,
        image_url: `/placeholder.svg?height=128&width=128&text=${encodeURIComponent(cat.name)}`,
        actions: [
          { label: "Explore", href: `/${cat.name.toLowerCase().replace(/\s+/g, "-")}`, type: "primary" },
          { label: "Shop", href: `/${cat.name.toLowerCase().replace(/\s+/g, "-")}`, type: "secondary" },
        ],
      })
    }

    /* ──────────────────────────────────────────────
       FORMAT PRODUCT RESULTS (each product is separate)
    ────────────────────────────────────────────── */
    for (const p of products) {
      // Use the 'product_name' and 'product_description' from the query
      const productName = (p.product_name ?? p.product_code ?? `Product ${p.id}`) as string
      const productDescription = (p.product_description ??
        `${p.manufacturer_name ? p.manufacturer_name + " • " : ""}${p.product_code ?? ""}`) as string

      const firstImg = p.image_url || `/placeholder.svg?height=128&width=128&text=${encodeURIComponent(productName)}`

      allResults.push({
        id: `product-${p.id}`,
        name: productName,
        description: productDescription,
        category: "Product",
        href: `/product/${p.id}`,
        image_url: firstImg,
        // Removed price and currency from here as they are no longer selected in the query
        actions: [
          { label: "Learn more", href: `/product/${p.id}`, type: "primary" },
          { label: "Buy", href: `/product/${p.id}`, type: "secondary" },
        ],
      })
    }

    /* ──────────────────────────────────────────────
       ADD STATIC PAGES
    ────────────────────────────────────────────── */
    allResults.push(...filteredPages)

    /* ──────────────────────────────────────────────
       SIMPLE RELEVANCE SORT
    ────────────────────────────────────────────── */
    allResults.sort((a, b) => {
      const search = searchTerm
      const aName = a.name.toLowerCase()
      const bName = b.name.toLowerCase()

      if (aName === search && bName !== search) return -1
      if (bName === search && aName !== search) return 1

      if (aName.startsWith(search) && !bName.startsWith(search)) return -1
      if (bName.startsWith(search) && !aName.startsWith(search)) return 1

      return aName.localeCompare(bName)
    })

    return NextResponse.json({ results: allResults, total: allResults.length, query })
  } catch (err) {
    console.error("Search error:", err)
    return NextResponse.json({ error: "Failed to perform search" }, { status: 500 })
  }
}
