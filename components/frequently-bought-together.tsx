"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface Product {
  id: number
  name: string
  images: string[]
  rating: number
  review_count: number
  price: number
  original_price?: number
  discount_percent?: number
  prime_eligible: boolean
}

export function FrequentlyBoughtTogether({ currentProductId }: { currentProductId: number }) {
  const [products, setProducts] = useState<Product[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 7

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(`/api/related-viewed/${currentProductId}`)
        if (response.ok) {
          const data = await response.json()
          setProducts(data)
        }
      } catch (error) {
        console.error("Error fetching frequently bought products:", error)
      }
    }
    fetchProducts()
  }, [currentProductId])

  if (!products.length) return null

  const totalPages = Math.ceil(products.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const currentProducts = products.slice(startIndex, startIndex + itemsPerPage)

  return (
    <div className="py-6 border-t border-gray-300">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-2xl font-bold">Frequently bought together</h2>
          <p className="text-xs text-gray-600 mt-1">
            <span className="text-[#007185] cursor-pointer hover:underline">Sponsored</span> • Popular products in the
            last 7 days
          </p>
        </div>
        <span className="text-sm text-gray-600">
          Page {currentPage} of {totalPages}
        </span>
      </div>

      <div className="relative">
        {currentPage > 1 && (
          <button
            onClick={() => setCurrentPage((p) => p - 1)}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-sm p-2 hover:bg-gray-50 -ml-4"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}

        <div className="grid grid-cols-7 gap-3">
          {currentProducts.map((product) => (
            <Link key={product.id} href={`/product/${product.id}`} className="block group">
              <div className="border border-gray-200 rounded-sm p-3 hover:shadow-md transition-shadow bg-white">
                <div className="aspect-square relative mb-2 bg-white">
                  <Image
                    src={product.images?.[0] || "/placeholder.svg"}
                    alt={product.name}
                    fill
                    className="object-contain mix-blend-multiply"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.src = "/placeholder.svg?height=200&width=200"
                    }}
                  />
                </div>
                <div className="text-sm line-clamp-2 text-gray-900 mb-1 group-hover:text-[#C7511F]">{product.name}</div>
                {product.rating > 0 && (
                  <div className="flex items-center gap-1 mb-1">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className={i < Math.floor(product.rating) ? "text-[#FFA41C]" : "text-gray-300"}>
                          ★
                        </span>
                      ))}
                    </div>
                    <span className="text-xs text-[#007185]">({product.review_count})</span>
                  </div>
                )}
                <div className="flex items-baseline gap-1">
                  {product.discount_percent && (
                    <span className="text-xs text-[#CC0C39] font-semibold">-{product.discount_percent}%</span>
                  )}
                  <span className="text-sm">
                    <span className="text-xs align-super">лв.</span>
                    {product.price.toFixed(2)}
                  </span>
                </div>
                {product.original_price && (
                  <div className="text-xs text-gray-500 line-through">лв.{product.original_price.toFixed(2)}</div>
                )}
                {product.prime_eligible && <div className="text-xs text-[#007185] font-semibold mt-1">prime</div>}
              </div>
            </Link>
          ))}
        </div>

        {currentPage < totalPages && (
          <button
            onClick={() => setCurrentPage((p) => p + 1)}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-sm p-2 hover:bg-gray-50 -mr-4"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}
      </div>
    </div>
  )
}

export default FrequentlyBoughtTogether
