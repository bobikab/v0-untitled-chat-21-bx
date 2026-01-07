import type React from "react"
import type { Metadata, ResolvingMetadata } from "next"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

type Props = {
  params: Promise<{ category: string }>
  children: React.ReactNode
}

async function getStoreCategoryData(categorySlug: string) {
  try {
    // Convert slug format to category name (e.g., 'техника' stays 'техника')
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/api/category/${categorySlug}`,
      {
        cache: "revalidate",
        next: { revalidate: 3600 },
      },
    )

    if (!response.ok) return null
    const data = await response.json()
    return data.category || null
  } catch (error) {
    console.error("Error fetching store category for metadata:", error)
    return null
  }
}

export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const categorySlug = (await params).category
  const categoryData = await getStoreCategoryData(categorySlug)

  if (!categoryData) {
    return {
      title: "Магазин | NeXT България",
      description: "Разгледайте нашите продукти",
    }
  }

  const categoryName = categoryData.name
  const productCount = categoryData.product_count || 0

  // Special SEO for техника category
  const isTechnikaCategory =
    categorySlug.toLowerCase().includes("техника") || categoryName.toLowerCase().includes("техника")

  let seoTitle = `${categoryName} - ${productCount} продукта | NeXT България`
  let seoDescription = `Разгледайте ${productCount} продукта в категория ${categoryName}. Откройте качествени решения за всичките ваши нужди.`
  let keywords = [
    categoryName,
    `${categoryName} България`,
    `купи ${categoryName.toLowerCase()}`,
    `${categoryName.toLowerCase()} цена`,
    `${categoryName.toLowerCase()} онлайн`,
  ]

  if (isTechnikaCategory) {
    seoTitle = `Техника и Устройства - ${productCount} продукта | NeXT България`
    seoDescription = `Разгледайте широк избор от ${productCount} продукта в категория Техника. Откройте електроници, устройства и технологични решения от водещи марки.`
    keywords = [
      "техника България",
      "устройства България",
      "техника онлайн",
      "купи техника",
      "електроници България",
      "технологични решения",
      "устройства цена",
      "качествена техника България",
      categoryName,
    ]
  }

  return {
    title: seoTitle,
    description: seoDescription,
    keywords,
    openGraph: {
      title: `${categoryName} | NeXT България`,
      description: seoDescription,
      url: `/store/${categorySlug}`,
      type: "website",
      locale: "bg_BG",
    },
    alternates: {
      canonical: `/store/${categorySlug}`,
    },
  }
}

export default function StoreCategoryLayout({ children }: Props) {
  return children
}
