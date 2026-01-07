"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Heart, ChevronUp, ChevronDown, ShoppingCart } from "lucide-react"
import Image from "next/image"

interface RelatedProduct {
  id: number
  name: string
  images: string[]
  price: number
  rating?: number
  reviewCount?: number
  hasDiscount?: boolean
  discountPercentage?: number
  originalPrice?: number
  badge?: string
  shippingCost?: number
  deliveryDate?: string
  hasSustainability?: boolean
}

export function RelatedItemsViewed({ currentProductId }: { currentProductId: number }) {
  const [products, setProducts] = useState<RelatedProduct[]>([])
  const [loading, setLoading] = useState(true)
  const [scrollPosition, setScrollPosition] = useState(0)
  const [currentPage, setCurrentPage] = useState(1)
  const [favorites, setFavorites] = useState<Set<number>>(new Set())
  const [isExpanded, setIsExpanded] = useState(true)

  useEffect(() => {
    const fetchRelatedProducts = async () => {
      try {
        console.log("[v0] Fetching related products for product:", currentProductId)
        const response = await fetch(`/api/related-viewed/${currentProductId}`)
        const data = await response.json()
        console.log("[v0] Related products received:", data.products?.length || 0)
        setProducts(data.products || [])
      } catch (error) {
        console.error("[v0] Error fetching related products:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchRelatedProducts()
  }, [currentProductId])

  const toggleFavorite = (id: number) => {
    setFavorites((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(id)) {
        newSet.delete(id)
      } else {
        newSet.add(id)
      }
      return newSet
    })
  }

  const convertToEUR = (price: number) => {
    const rate = 0.51 // BGN to EUR approximate rate
    return (price * rate).toFixed(2)
  }

  const scroll = (direction: "left" | "right") => {
    const container = document.getElementById("related-items-container")
    if (container) {
      const scrollAmount = direction === "left" ? -1200 : 1200
      container.scrollBy({ left: scrollAmount, behavior: "smooth" })

      if (direction === "right" && currentPage < 14) {
        setCurrentPage((prev) => prev + 1)
      } else if (direction === "left" && currentPage > 1) {
        setCurrentPage((prev) => prev - 1)
      }
    }
  }

  console.log("[v0] RelatedItemsViewed render - loading:", loading, "products:", products.length)

  if (loading || products.length === 0) {
    console.log("[v0] RelatedItemsViewed not rendering - loading:", loading, "products.length:", products.length)
    return null
  }

  return (
    <div className="bg-white py-6 mb-6">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between py-4 md:py-6 px-6 text-left hover:opacity-70 transition-opacity bg-gradient-to-r from-[#eaecef] to-[#f9f9f9] shadow-md mb-6"
      >
        <h2 className="text-xl md:text-2xl font-semibold text-[#1d1d1f]">
          Клиентите, които купиха този продукт също купиха
        </h2>
        {isExpanded ? (
          <ChevronUp size={24} className="text-[#1d1d1f]" />
        ) : (
          <ChevronDown size={24} className="text-[#1d1d1f]" />
        )}
      </button>

      {isExpanded && (
        <div className="relative">
          <button
            onClick={() => scroll("left")}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 group"
            aria-label="Previous"
          >
            <svg
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              className="text-[#0066cc] group-hover:text-[#e60200] group-active:text-[#e60200] transition-colors"
            >
              <path
                d="M15 18L9 12L15 6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <div
            id="related-items-container"
            className="flex gap-2 overflow-x-auto scrollbar-hide scroll-smooth px-4"
            style={{ scrollbarWidth: "none" }}
          >
            {products.map((product) => (
              <Link key={product.id} href={`/product/${product.id}`} className="flex-none w-[200px]">
                <div
                  className="bg-white rounded-lg p-3 relative group hover:border transition-all cursor-pointer flex flex-col border"
                  style={{ height: "380px", borderColor: "#f1f2f3" }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "#e60200"
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "#f1f2f3"
                  }}
                >
                  <div
                    className="absolute top-2 right-2 px-2 py-0.5 rounded-full text-[10px] font-semibold border z-10"
                    style={{ color: "#1a6ea5", borderColor: "#1a6ea5", backgroundColor: "#ffffff" }}
                  >
                    ПОСЛЕДНИ БРОЙКИ
                  </div>

                  <div className="relative aspect-square mb-3 flex-shrink-0">
                    <Image
                      src={product.images?.[0] || "/placeholder.svg"}
                      alt={product.name}
                      fill
                      className="object-contain"
                    />

                    <div
                      className="absolute left-1 top-1/2 -translate-y-1/2 flex flex-col gap-2"
                      style={{ color: "#9e9e9e" }}
                    >
                      <button
                        onClick={(e) => {
                          e.preventDefault()
                          toggleFavorite(product.id)
                        }}
                        className="hover:scale-110 transition-transform"
                        aria-label="Add to favorites"
                      >
                        <Heart size={20} fill={favorites.has(product.id) ? "#e60200" : "#9e9e9e"} stroke="none" />
                      </button>
                    </div>
                  </div>

                  <h3 className="text-xs font-medium mb-1 line-clamp-2 flex-grow" style={{ color: "#282828" }}>
                    {product.name}
                  </h3>

                  <div className="flex items-center gap-1 mb-1.5">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-3 h-3" fill="none" stroke="#9e9e9e" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                        />
                      </svg>
                    ))}
                    <span className="text-[10px] ml-1" style={{ color: "#9e9e9e" }}>
                      (0)
                    </span>
                  </div>

                  <div className="text-xs font-bold mb-2" style={{ color: "#505050" }}>
                    {product.price.toFixed(2)} BGN / {convertToEUR(product.price)} €
                  </div>

                  <button
                    onClick={(e) => {
                      e.preventDefault()
                      console.log("[v0] Add to cart clicked for product:", product.id)
                    }}
                    className="w-full flex items-center overflow-hidden transition-all hover:opacity-90 rounded-lg"
                    style={{ height: "36px" }}
                  >
                    <div
                      className="flex items-center justify-center rounded-l-lg"
                      style={{ backgroundColor: "#eaebee", width: "40px", height: "36px" }}
                    >
                      <ShoppingCart className="w-4 h-4" style={{ color: "#3d3d3d" }} />
                    </div>
                    <div
                      className="flex-1 flex items-center justify-center rounded-lg -ml-1"
                      style={{ backgroundColor: "#f8212a", height: "36px" }}
                    >
                      <span className="text-white text-sm font-semibold">Добави</span>
                    </div>
                  </button>
                </div>
              </Link>
            ))}
          </div>

          <button
            onClick={() => scroll("right")}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 group"
            aria-label="Next"
          >
            <svg
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              className="text-[#0066cc] group-hover:text-[#e60200] group-active:text-[#e60200] transition-colors"
            >
              <path
                d="M9 18L15 12L9 6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      )}
    </div>
  )
}

export default RelatedItemsViewed
