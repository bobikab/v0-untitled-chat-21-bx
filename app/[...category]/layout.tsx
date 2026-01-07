import type React from "react"
import type { Metadata, ResolvingMetadata } from "next"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

type Props = {
  params: Promise<{ category: string[] }>
  children: React.ReactNode
}

async function getCategoryData(categorySlug: string) {
  try {
    // Convert slug to find category
    const categoryName = categorySlug
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ")

    const result = await sql`
      SELECT 
        c.id, c.name, c.description,
        COUNT(DISTINCT pcl.product_id) as product_count
      FROM categories c
      LEFT JOIN product_categories_link pcl ON c.id = pcl.category_id
      WHERE LOWER(c.name) = LOWER(${categoryName})
      GROUP BY c.id, c.name, c.description
      LIMIT 1
    `

    return result.length > 0 ? result[0] : null
  } catch (error) {
    console.error("Error fetching category for metadata:", error)
    return null
  }
}

export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const categorySlug = (await params).category.join("/")
  const lastSegment = (await params).category[(await params).category.length - 1]

  const categoryData = await getCategoryData(lastSegment)

  if (!categoryData) {
    return {
      title: "Категория | NeXT България",
      description: "Разгледайте нашите продукти",
    }
  }

  const categoryName = categoryData.name
  const productCount = categoryData.product_count || 0

  return {
    title: `${categoryName} - ${productCount} продукта | NeXT България`,
    description: `Разгледайте ${productCount} продукта в категория ${categoryName}. Откройте качествени решения за ${categoryName.toLowerCase()}.`,
    keywords: [
      categoryName,
      `${categoryName} България`,
      `купи ${categoryName.toLowerCase()}`,
      `${categoryName.toLowerCase()} цена`,
      `${categoryName.toLowerCase()} онлайн`,
      "техника",
      "устройства",
    ],
    openGraph: {
      title: `${categoryName} | NeXT България`,
      description: `Разгледайте ${productCount} продукта в категория ${categoryName}.`,
      url: `/store/${lastSegment}`,
      type: "website",
      locale: "bg_BG",
    },
    alternates: {
      canonical: `/store/${lastSegment}`,
    },
  }
}

export default function CategoryLayout({ children }: Props) {
  return children
}
