"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Navigation from "@/components/navigation"
import BulgareFooter from "@/components/apple-footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { Button } from "@/components/ui/button"

interface Category {
  id: number
  name: string
  parent_id: number | null
  product_count: number
  children?: Category[]
}

interface CategoriesResponse {
  success: boolean
  categories: Category[]
  summary: {
    totalCategories: number
    rootCategories: number
    categoriesWithChildren: number
  }
}

export default function CategoriesLinksPage() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    fetchCategories()
  }, [])

  const fetchCategories = async () => {
    try {
      setLoading(true)
      const response = await fetch("/api/categories")

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data: CategoriesResponse = await response.json()
      console.log("Categories data:", data)

      if (data.success) {
        setCategories(data.categories)
      } else {
        setError("Failed to load categories")
      }
    } catch (error) {
      console.error("Error fetching categories:", error)
      setError("Failed to load categories")
    } finally {
      setLoading(false)
    }
  }

  const generateCategorySlug = (category: Category) => {
    return category.name.toLowerCase().replace(/\s+/g, "-")
  }

  const getTotalProductCount = (category: Category): number => {
    let total = Number(category.product_count) || 0
    if (category.children && category.children.length > 0) {
      total += category.children.reduce((sum, child) => sum + (Number(child.product_count) || 0), 0)
    }
    return total
  }

  // Prevent hydration mismatch by not rendering until mounted
  if (!mounted) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <div className="h-8 bg-gray-200 rounded w-64 mb-4 animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded w-96 animate-pulse"></div>
          </div>
          <div className="grid gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <Card key={i}>
                <CardContent className="p-4">
                  <div className="h-6 bg-gray-200 rounded w-48 mb-2 animate-pulse"></div>
                  <div className="h-4 bg-gray-200 rounded w-32 animate-pulse"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        <BulgareFooter />
      </div>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="container mx-auto px-4 py-8">
          <Skeleton className="h-8 w-64 mb-6" />
          <div className="grid gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <Card key={i}>
                <CardContent className="p-4">
                  <Skeleton className="h-6 w-48 mb-2" />
                  <Skeleton className="h-4 w-32" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        <BulgareFooter />
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-red-600 mb-4">Error</h1>
            <p className="text-gray-600 mb-4">{error}</p>
            <Button onClick={fetchCategories}>Try Again</Button>
          </div>
        </div>
        <BulgareFooter />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">All Categories</h1>
          <p className="text-gray-600">
            Browse all available product categories. Click on any category to view products.
          </p>
        </div>

        {categories.length === 0 ? (
          <div className="text-center py-12">
            <h2 className="text-xl font-semibold text-gray-700 mb-2">No categories found</h2>
            <p className="text-gray-500">There are no categories available at the moment.</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <Card key={category.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-lg">
                    <Link
                      href={`/${generateCategorySlug(category)}`}
                      className="text-blue-600 hover:text-blue-800 hover:underline"
                    >
                      {category.name}
                    </Link>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-sm text-gray-600">Category ID: {category.id}</p>
                    <p className="text-sm font-medium text-gray-700">
                      Total Products: {getTotalProductCount(category)}
                    </p>
                    {category.children && category.children.length > 0 && (
                      <div>
                        <p className="text-sm font-medium text-gray-700 mb-2">
                          Subcategories ({category.children.length}):
                        </p>
                        <div className="space-y-1">
                          {category.children.map((child) => (
                            <div key={child.id}>
                              <Link
                                href={`/${generateCategorySlug(category)}/${generateCategorySlug(child)}`}
                                className="text-sm text-blue-500 hover:text-blue-700 hover:underline block"
                              >
                                {child.name} ({child.product_count})
                              </Link>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        <div className="mt-12 p-6 bg-white rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Debug Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
            <div>
              <strong>Total Categories:</strong> {categories.length}
            </div>
            <div>
              <strong>Root Categories:</strong> {categories.filter((cat) => cat.parent_id === null).length}
            </div>
            <div>
              <strong>Categories with Subcategories:</strong>{" "}
              {categories.filter((cat) => cat.children && cat.children.length > 0).length}
            </div>
            <div>
              <strong>Total Products:</strong>{" "}
              {categories.reduce((total, category) => total + getTotalProductCount(category), 0)}
            </div>
          </div>
        </div>
      </div>
      <BulgareFooter />
    </div>
  )
}
