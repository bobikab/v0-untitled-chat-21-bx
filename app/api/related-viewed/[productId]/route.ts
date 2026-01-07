import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function GET(request: NextRequest, { params }: { params: { productId: string } }) {
  try {
    const productId = params.productId
    console.log("[v0] Related viewed API - productId:", productId)

    // Get the categories of the current product
    const categoryResult = await sql`
      SELECT DISTINCT c.id, c.name
      FROM product_categories pc
      JOIN categories c ON pc.category_id = c.id
      WHERE pc.product_id = ${productId}
      LIMIT 3
    `

    console.log("[v0] Related viewed API - categories found:", categoryResult.length)

    if (categoryResult.length === 0) {
      // If no categories found, return random products
      const randomProducts = await sql`
        SELECT 
          p.id,
          pt.name,
          p.price_with_vat as price,
          pi.url as image_url,
          p.product_code
        FROM products p
        LEFT JOIN product_translations pt ON p.id = pt.product_id AND pt.language_code = 'bg'
        LEFT JOIN (
          SELECT DISTINCT ON (product_id) product_id, url
          FROM product_images
          WHERE position = 1
          ORDER BY product_id, position
        ) pi ON p.id = pi.product_id
        WHERE p.id != ${productId} AND p.status = 1
        ORDER BY RANDOM()
        LIMIT 12
      `

      console.log("[v0] Related viewed API - random products found:", randomProducts.length)

      const enhancedProducts = randomProducts.map((product: any, index: number) => {
        const rating = (Math.random() * 2 + 3).toFixed(1)
        const reviewCount = Math.floor(Math.random() * 1000) + 10
        const hasDiscount = index % 3 === 0
        const discountPercentage = hasDiscount ? Math.floor(Math.random() * 30) + 10 : 0
        const originalPrice = hasDiscount ? product.price / (1 - discountPercentage / 100) : null
        const hasBadge = index % 4 === 0

        return {
          id: product.id,
          name: product.name,
          images: product.image_url ? [product.image_url] : [],
          price: Number.parseFloat(product.price),
          rating: Number.parseFloat(rating),
          reviewCount,
          hasDiscount,
          discountPercentage,
          originalPrice: originalPrice ? Number.parseFloat(originalPrice.toFixed(2)) : null,
          badge: hasBadge ? "Amazon's Choice" : null,
          shippingCost: Math.random() > 0.5 ? Number.parseFloat((Math.random() * 100).toFixed(2)) : 0,
          deliveryDate: ["Monday, Dec 15", "Tuesday, Dec 23", "Friday, Dec 12"][index % 3],
          hasSustainability: index % 5 === 0,
        }
      })

      return NextResponse.json({ products: enhancedProducts })
    }

    // Get products from the same categories
    const categoryIds = categoryResult.map((cat: any) => cat.id)

    const relatedProducts = await sql`
      SELECT DISTINCT
        p.id,
        pt.name,
        p.price_with_vat as price,
        pi.url as image_url,
        p.product_code
      FROM products p
      LEFT JOIN product_translations pt ON p.id = pt.product_id AND pt.language_code = 'bg'
      LEFT JOIN (
        SELECT DISTINCT ON (product_id) product_id, url
        FROM product_images
        WHERE position = 1
        ORDER BY product_id, position
      ) pi ON p.id = pi.product_id
      JOIN product_categories pc ON p.id = pc.product_id
      WHERE pc.category_id = ANY(${categoryIds}::int[])
        AND p.id != ${productId}
        AND p.status = 1
        AND pt.name IS NOT NULL
        AND pi.url IS NOT NULL
      ORDER BY RANDOM()
      LIMIT 12
    `

    console.log("[v0] Related viewed API - related products found:", relatedProducts.length)

    // Add Amazon-style attributes
    const enhancedProducts = relatedProducts.map((product: any, index: number) => {
      const rating = (Math.random() * 2 + 3).toFixed(1)
      const reviewCount = Math.floor(Math.random() * 1000) + 10
      const hasDiscount = index % 3 === 0
      const discountPercentage = hasDiscount ? Math.floor(Math.random() * 30) + 10 : 0
      const originalPrice = hasDiscount ? product.price / (1 - discountPercentage / 100) : null
      const hasBadge = index % 4 === 0

      return {
        id: product.id,
        name: product.name,
        images: product.image_url ? [product.image_url] : [],
        price: Number.parseFloat(product.price),
        rating: Number.parseFloat(rating),
        reviewCount,
        hasDiscount,
        discountPercentage,
        originalPrice: originalPrice ? Number.parseFloat(originalPrice.toFixed(2)) : null,
        badge: hasBadge ? "Amazon's Choice" : null,
        shippingCost: Math.random() > 0.5 ? Number.parseFloat((Math.random() * 100).toFixed(2)) : 0,
        deliveryDate: ["Monday, Dec 15", "Tuesday, Dec 23", "Friday, Dec 12"][index % 3],
        hasSustainability: index % 5 === 0,
      }
    })

    return NextResponse.json({ products: enhancedProducts })
  } catch (error) {
    console.error("Error fetching related viewed products:", error)
    return NextResponse.json({ products: [] }, { status: 500 })
  }
}
