"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Heart, ChevronLeft, ChevronRight } from "lucide-react"

interface Product {
  id: number
  product_name: string
  friendly_url: string
  image_url: string
  image_public_id: string
  price: number
  original_price?: number
  discount_percentage?: number
}

export default function OrangeDealsSection() {
  const [products, setProducts] = useState<Product[]>([])
  const [scrollPosition, setScrollPosition] = useState(0)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("/api/products?random=true&limit=8")
        const data = await response.json()

        // Add discount percentages to products
        const productsWithDiscounts = data.products.map((product: Product) => ({
          ...product,
          discount_percentage: Math.floor(Math.random() * 50) + 20, // Random discount 20-70%
          original_price: product.price * (1 + Math.random() * 0.5 + 0.3), // 30-80% markup
        }))

        setProducts(productsWithDiscounts)
      } catch (error) {
        console.error("Error fetching products:", error)
      }
    }
    fetchProducts()
  }, [])

  const scroll = (direction: "left" | "right") => {
    const container = document.getElementById("orange-deals-scroll")
    if (container) {
      const scrollAmount = 340
      const newPosition = direction === "left" ? scrollPosition - scrollAmount : scrollPosition + scrollAmount

      container.scrollTo({ left: newPosition, behavior: "smooth" })
      setScrollPosition(newPosition)
    }
  }

  if (products.length === 0) return null

  return (
    <section className="w-full bg-[#ff6b35] py-8">
      <div className="mx-auto max-w-[1600px] px-4">
        <h2 className="mb-6 text-3xl font-bold text-white">Актуални предложения под 50 лв.</h2>

        <div className="relative">
          <button
            onClick={() => scroll("left")}
            className="absolute left-0 top-1/2 z-10 -translate-y-1/2 bg-white p-4 shadow-lg hover:bg-gray-100"
            style={{ height: "120px", width: "48px" }}
            aria-label="Scroll left"
          >
            <ChevronLeft className="h-8 w-8 text-gray-800" />
          </button>

          {/* Scrollable Container */}
          <div
            id="orange-deals-scroll"
            className="flex gap-4 overflow-x-auto scrollbar-hide"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {products.map((product) => (
              <div key={product.id} className="w-[240px] flex-shrink-0 rounded-lg bg-white p-3">
                <Link href={`/product/${product.friendly_url}`}>
                  <div className="relative">
                    {/* Product Image */}
                    <div className="relative mb-2 flex h-[140px] items-center justify-center">
                      <Image
                        src={product.image_url || "/placeholder.svg"}
                        alt={product.product_name}
                        width={200}
                        height={200}
                        className="h-full w-full object-contain"
                      />
                      {/* Heart Icon */}
                      <button
                        className="absolute right-2 top-2 rounded-full bg-white p-1.5 shadow-sm hover:bg-gray-100"
                        onClick={(e) => {
                          e.preventDefault()
                          e.stopPropagation()
                        }}
                      >
                        <Heart className="h-5 w-5 text-gray-600" />
                      </button>
                    </div>

                    {/* Product Name */}
                    <div className="mb-2 min-h-[36px]">
                      <h3 className="line-clamp-2 text-sm font-semibold text-black">{product.product_name}</h3>
                    </div>

                    {/* Price */}
                    <div className="flex items-baseline gap-2">
                      <span className="text-lg font-bold text-gray-900">{product.price.toFixed(2)} лв.</span>
                      {product.original_price && (
                        <span className="text-xs text-gray-500 line-through">
                          {product.original_price.toFixed(2)} лв.
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>

          <button
            onClick={() => scroll("right")}
            className="absolute right-0 top-1/2 z-10 -translate-y-1/2 bg-white shadow-lg hover:bg-gray-100"
            style={{ height: "120px", width: "48px" }}
            aria-label="Scroll right"
          >
            <ChevronRight className="h-8 w-8 text-gray-800" />
          </button>
        </div>
      </div>
    </section>
  )
}
