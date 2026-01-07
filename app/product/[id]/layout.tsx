import type React from "react"
import type { Metadata, ResolvingMetadata } from "next"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

type Props = {
  params: Promise<{ id: string }>
  children: React.ReactNode
}

async function getProductData(productId: string) {
  try {
    if (!productId || isNaN(Number(productId))) {
      return null
    }

    const result = await sql`
      SELECT 
        p.id, p.product_code, p.price_with_vat, p.original_client_price,
        p.currency, pt.name as product_name, pt.description,
        m.name as manufacturer_name,
        (SELECT pi.url FROM product_images pi WHERE pi.product_id = p.id ORDER BY pi.position LIMIT 1) as image_url
      FROM products p
      LEFT JOIN product_translations pt ON p.id = pt.product_id AND pt.language_code = 'bg'
      LEFT JOIN manufacturers m ON p.manufacturer_id = m.id
      WHERE p.id = ${productId} AND p.status IN (0, 1, 2)
      LIMIT 1
    `

    return result.length > 0 ? result[0] : null
  } catch (error) {
    console.error("Error fetching product for metadata:", error)
    return null
  }
}

export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const productId = (await params).id
  const productData = await getProductData(productId)

  if (!productData) {
    return {
      title: "Продукт | NeXT България",
      description: "Разгледайте нашия продукт",
    }
  }

  const productName = productData.product_name || productData.product_code || `Продукт ${productId}`
  const originalPrice = Number.parseFloat(productData.original_client_price || "0")
  const finalPrice = (originalPrice * 1.2).toFixed(2)
  const shortDescription = productData.description ? productData.description.substring(0, 150) : ""

  return {
    title: `${productName} - ${finalPrice} ${productData.currency} | NeXT България`,
    description:
      shortDescription ||
      `Купете ${productName} на ${finalPrice} ${productData.currency} от NeXT България. Качествен продукт от производител ${productData.manufacturer_name || "непознат"}.`,
    keywords: [
      productName,
      `${productName} цена`,
      `${productName} България`,
      `купи ${productName}`,
      productData.manufacturer_name,
      productData.product_code,
    ],
    openGraph: {
      title: `${productName}`,
      description: `${finalPrice} ${productData.currency}`,
      url: `/product/${productId}`,
      type: "website",
      locale: "bg_BG",
      images: productData.image_url ? [{ url: productData.image_url, width: 600, height: 600, alt: productName }] : [],
    },
    alternates: {
      canonical: `/product/${productId}`,
    },
  }
}

export default function ProductLayout({ children }: Props) {
  return children
}
