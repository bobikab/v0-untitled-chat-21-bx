"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"
import { useCart } from "@/contexts/cart-context"
import { useEffect, useState } from "react"
import type { Product } from "@/lib/types"
import { useRouter } from "next/navigation" // Added useRouter for navigation
import RelatedItemsViewed from "@/components/related-items-viewed" // Added RelatedItemsViewed component

// Helper function to get hex for color name (can be moved to a utils file if needed elsewhere)
const getHexForColor = (colorName: string): string => {
  const lowerCaseColor = colorName.toLowerCase()
  switch (lowerCaseColor) {
    case "black":
      return "#333333"
    case "silver":
      return "#C0C0C0"
    case "navy":
      return "#000080"
    case "green":
      return "#006400"
    case "gold":
      return "#FFD700"
    case "blue":
      return "#0000FF"
    case "orange":
      return "#FFA500"
    case "red":
      return "#FF0000"
    case "white":
      return "#FFFFFF"
    case "space gray":
      return "#696969"
    case "starlight":
      return "#F0EAD6"
    case "midnight":
      return "#191970"
    default:
      return "#86868b" // Default to a neutral grey if color not mapped
  }
}

export default function YouMayAlsoLike() {
  const router = useRouter() // Added router for product navigation
  const { addItem } = useCart()
  const [recommendedProducts, setRecommendedProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showingMore, setShowingMore] = useState(false)
  const [allProducts, setAllProducts] = useState<Product[]>([])

  useEffect(() => {
    const fetchRecommendedProducts = async () => {
      try {
        setLoading(true)
        const response = await fetch("/api/products?random=true&limit=3") // Fetch 3 random products
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }
        const data = await response.json()
        setRecommendedProducts(data.products)
      } catch (e) {
        setError(e instanceof Error ? e.message : "An unknown error occurred")
        console.error("Failed to fetch recommended products:", e)
      } finally {
        setLoading(false)
      }
    }
    fetchRecommendedProducts()
  }, [])

  // Filter for color parameters and extract their options
  const getProductColors = (product: Product) => {
    // Finds the first parameter that is named "Color" (case-insensitive)
    const colorParam = product.parameters?.find((p) => p.parameter_name.toLowerCase() === "color")

    if (colorParam) {
      const selectedColorName = colorParam.option_value
      return {
        selectedColor: selectedColorName,
        // For simplicity, we only show the one detected color option.
        // To show all available colors for a product, the API would need to provide them explicitly.
        colors: [
          {
            name: selectedColorName,
            hex: getHexForColor(selectedColorName),
            image: "/placeholder.svg?height=24&width=24", // Placeholder for color swatch image
          },
        ],
      }
    }
    // If no color parameter is found, return N/A and an empty array for colors
    return { selectedColor: "N/A", colors: [] }
  }

  const handleAddToBag = (product: Product) => {
    const { selectedColor } = getProductColors(product)
    addItem({
      id: product.id, // Keep as number for physical products
      name: product.name,
      price: `${product.price.toFixed(2)} BGN`, // Format as physical product price
      currency: "BGN",
      image_url: product.image_url,
      selectedOptions: { Color: selectedColor !== "N/A" ? selectedColor : undefined },
    })
  }

  if (loading) {
    return (
      <div className="mt-20 border-t border-[#d2d2d7] pt-8">
        <h2 className="text-3xl font-bold text-center mb-12">Може също да харесате</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex flex-col items-center text-center">
              <div className="w-[150px] h-[150px] bg-gray-200 rounded mb-4 animate-pulse" />
              <div className="h-6 w-3/4 bg-gray-200 rounded mb-1 animate-pulse" />
              <div className="h-4 w-1/2 bg-gray-200 rounded mb-2 animate-pulse" />
              <div className="h-4 w-1/3 bg-gray-200 rounded mb-4 animate-pulse" />
              <div className="flex gap-2 mb-6">
                <div className="w-6 h-6 rounded-full bg-gray-200 animate-pulse" />
                <div className="w-6 h-6 rounded-full bg-gray-200 animate-pulse" />
              </div>
              <div className="w-24 h-10 bg-gray-200 rounded-lg animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="mt-20 border-t border-[#d2d2d7] pt-8 text-center text-red-500">
        Error loading recommended products: {error}
      </div>
    )
  }

  return (
    <div className="mt-20 border-t border-[#d2d2d7] pt-8">
      {/* Added two RelatedItemsViewed sections before help text */}
      <div className="mb-8">
        <RelatedItemsViewed currentProductId={0} />
      </div>

      <div className="border-t border-[#d2d2d7] mt-8 pt-8 mb-8">
        <RelatedItemsViewed currentProductId={0} />
      </div>

      <div className="text-center text-sm text-[#86868b] mb-8">
        Нуждаете ли се от помощ?{" "}
        <Link href="#" className="text-[#0071e3] hover:underline">
          Чат сега
        </Link>{" "}
        или се обадете на{" "}
        <a href="tel:+359888827634" className="text-[#0071e3] hover:underline">
          +359 888 827 634
        </a>
        .
      </div>

      <h2 className="text-3xl font-bold text-center mb-12">Може също да харесате</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
        {(showingMore ? allProducts : recommendedProducts).map((product) => {
          const { selectedColor, colors } = getProductColors(product)
          return (
            <div
              key={product.id}
              className="flex flex-col items-center text-center cursor-pointer"
              onClick={() => router.push(`/product/${product.id}`)} // Added onClick handler to navigate to product page
            >
              <Image
                src={product.image_url || "/placeholder.svg?height=150&width=50"}
                width={150}
                height={150}
                alt={product.name}
                className="object-contain mb-4"
                onError={(e) => {
                  const target = e.target as HTMLImageElement
                  target.src = "/placeholder.svg?height=150&width=50"
                }}
              />
              <h3 className="text-base font-semibold mb-1">{product.name}</h3>
              <p className="text-sm text-[#86868b] mb-2">{product.price.toFixed(2)} BGN</p>
              {selectedColor !== "N/A" && <p className="text-sm text-[#86868b] mb-4">Цвят - {selectedColor}</p>}
              <div className="flex gap-2 mb-6">
                {colors.map((color) => (
                  <div
                    key={color.name}
                    className={`w-6 h-6 rounded-full border-2 ${
                      selectedColor === color.name ? "border-[#0071e3]" : "border-transparent"
                    } flex items-center justify-center`}
                    style={{ backgroundColor: color.hex }}
                  >
                    <Image
                      src={color.image || "/placeholder.svg"} // Use the specific color image if available, else placeholder
                      width={20}
                      height={20}
                      alt={color.name}
                      className="rounded-full"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement
                        target.src = "/placeholder.svg?height=20&width=20"
                      }}
                    />
                  </div>
                ))}
              </div>
              <Button
                className="bg-[#0071e3] text-white hover:bg-[#0077ed] px-6 py-3 rounded-lg text-base font-medium"
                onClick={(e) => {
                  e.stopPropagation()
                  handleAddToBag(product)
                }}
              >
                Добави в количката
              </Button>
            </div>
          )
        })}
      </div>

      {recommendedProducts.length > 0 && (
        <div className="text-center mt-12">
          <button
            onClick={async () => {
              if (!showingMore) {
                try {
                  const response = await fetch("/api/products?random=true&limit=6")
                  if (response.ok) {
                    const data = await response.json()
                    setAllProducts(data.products)
                    setShowingMore(true)
                  }
                } catch (error) {
                  console.error("Failed to fetch more products:", error)
                }
              } else {
                setShowingMore(false)
              }
            }}
            className="text-[#0071e3] hover:underline flex items-center justify-center text-base"
          >
            {showingMore ? "Покажи по-малко продукти" : "Покажи повече продукти"}{" "}
            <ChevronDown className={`w-4 h-4 ml-1 transition-transform ${showingMore ? "rotate-180" : ""}`} />
          </button>
        </div>
      )}
    </div>
  )
}
