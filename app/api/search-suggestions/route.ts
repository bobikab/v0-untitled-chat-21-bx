import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

// Static pages that should appear in search suggestions
const staticPages = [
  // Main Pages
  "Home",
  "Shop",
  "Store",
  "All Products",
  "All iPhone Models",

  // Product Categories
  "iPhone 16 Pro",
  "iPhone 16",
  "iPad Air",
  "Mac - Help Me Choose",
  "Compare Models",
  "Configure Your Device",

  // Shopping & E-commerce
  "Shopping Bag",
  "Checkout",
  "Buy Products",
  "Payment Success",
  "Software Cart",
  "Financing Options",
  "Get Cash",

  // Business Solutions
  "Business Solutions",
  "Small Business",
  "Enterprise Solutions",
  "Industry Solutions",

  // Services
  "Services",
  "iCloud",
  "Subscriptions",
  "Shipping Help",
  "Contact Us",
  "Contact Retail",

  // Account & User
  "My Account",
  "Sign In",
  "Choose Country",

  // Content & Information
  "Accessibility",
  "Newsroom",
  "Privacy Policy",
  "Compliance",
  "Diversity",
  "Environment",
  "Legal Information",
  "Terms of Use",
  "Success Stories",
  "Store Locations",
  "Site Map",

  // Special Features
  "Bulgare Store",
  "Bulgare Events",
  "Bulgare Gift Cards",
  "Grocery and Beverage",
  "Category Links",
  "Domain Results",
]

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get("q")?.trim() || ""

    if (!query) {
      // Return popular suggestions when no query
      return NextResponse.json({
        suggestions: [
          "iPhone 16 Pro",
          "iPhone 16",
          "iPad Air",
          "Mac",
          "Services",
          "Business Solutions",
          "iCloud",
          "Shopping Bag",
          "Store Locations",
          "Contact Us",
        ],
      })
    }

    const searchTerm = query.toLowerCase()
    const suggestions: string[] = []

    // Get product suggestions
    const products = await sql`
      SELECT DISTINCT 
        COALESCE(pt.name, p.product_code) as name,
        CASE 
          WHEN LOWER(COALESCE(pt.name, p.product_code)) LIKE ${searchTerm + "%"} THEN 1
          ELSE 2
        END as priority
      FROM products p
      LEFT JOIN product_translations pt ON p.id = pt.product_id AND pt.language_code = 'bg'
      WHERE LOWER(COALESCE(pt.name, p.product_code)) ILIKE ${"%" + searchTerm + "%"}
      ORDER BY priority, name
      LIMIT 5
    `

    // Get category suggestions
    const categories = await sql`
      SELECT 
        name,
        CASE 
          WHEN LOWER(name) LIKE ${searchTerm + "%"} THEN 1
          ELSE 2
        END as priority
      FROM categories
      WHERE LOWER(name) ILIKE ${"%" + searchTerm + "%"}
      ORDER BY priority, name
      LIMIT 3
    `

    // Add product suggestions
    products.forEach((product: any) => {
      if (product.name && suggestions.length < 8) {
        suggestions.push(product.name)
      }
    })

    // Add category suggestions
    categories.forEach((category: any) => {
      if (category.name && suggestions.length < 8) {
        suggestions.push(category.name)
      }
    })

    // Add matching static pages
    const matchingPages = staticPages.filter(
      (page) => page.toLowerCase().includes(searchTerm) && suggestions.length < 10,
    )

    matchingPages.forEach((page) => {
      if (suggestions.length < 10) {
        suggestions.push(page)
      }
    })

    // Remove duplicates and limit to 10
    const uniqueSuggestions = [...new Set(suggestions)].slice(0, 10)

    return NextResponse.json({ suggestions: uniqueSuggestions })
  } catch (error) {
    console.error("Search suggestions error:", error)
    return NextResponse.json({ suggestions: [] })
  }
}
