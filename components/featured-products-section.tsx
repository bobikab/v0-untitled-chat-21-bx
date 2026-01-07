"use client"

import { useState, useEffect } from "react"
import { Heart } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

interface Product {
  id: number
  name: string
  original_client_price: number
  currency: string
  image_url: string
}

export default function FeaturedProductsSection() {
  const [favorites, setFavorites] = useState<Set<number>>(new Set())
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("/api/products?random=true&limit=4")
        const data = await response.json()
        setProducts(data.products || [])
      } catch (error) {
        console.error("Error fetching featured products:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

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

  return (
    <section className="w-full py-4" style={{ backgroundColor: "#5c0713" }}>
      <div className="lg:hidden">
        {/* Hero Banner - Split Layout */}
        <div className="flex items-center gap-3 px-4 mb-4">
          {/* Left - Small Image */}
          <div className="relative w-32 h-32 flex-shrink-0">
            <Image
              src="/remington-airvive-promotional-banner.jpg"
              alt="Remington AIRvive"
              fill
              className="object-cover"
            />
          </div>

          {/* Right - Text and Button */}
          <div className="flex flex-col justify-center flex-1">
            <h2 className="text-white text-base font-bold mb-2">Стилизирай косата си с Remington AIRvive</h2>
            <Link
              href="#"
              className="inline-block px-4 py-1.5 text-xs border-2 border-white text-white rounded-full hover:bg-white hover:text-[#5c0713] transition-colors w-fit"
            >
              Виж повече
            </Link>
          </div>
        </div>

        {/* Product Cards - Horizontal Scroll with reduced width */}
        <div className="pb-4">
          {loading ? (
            <div className="text-white text-center py-12">Зареждане...</div>
          ) : (
            <div className="overflow-x-auto pb-2">
              <div className="flex gap-3 px-3" style={{ minWidth: "min-content" }}>
                {products.map((product) => (
                  <Link href={`/product/${product.id}`} key={product.id}>
                    <div
                      className="bg-white rounded-lg p-3 relative group hover:border-2 transition-all cursor-pointer flex flex-col"
                      style={{ width: "200px", height: "320px", border: "2px solid transparent" }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = "#e60200"
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = "transparent"
                      }}
                    >
                      {/* Badge */}
                      <div
                        className="absolute top-2 right-2 px-2 py-0.5 rounded-full text-[10px] font-semibold border z-10"
                        style={{ color: "#1a6ea5", borderColor: "#1a6ea5", backgroundColor: "#ffffff" }}
                      >
                        ПОСЛЕДНИ БРОЙКИ
                      </div>

                      {/* Product Image with Icons Inside */}
                      <div className="relative aspect-square mb-3 flex-shrink-0">
                        <Image
                          src={product.image_url || "/placeholder.svg"}
                          alt={product.name}
                          fill
                          className="object-contain"
                        />

                        {/* Icons positioned inside image on middle-left */}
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

                      {/* Product Name */}
                      <h3 className="text-xs font-medium mb-1 line-clamp-2 flex-grow" style={{ color: "#282828" }}>
                        {product.name}
                      </h3>

                      {/* Rating */}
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

                      {/* Price */}
                      <div className="text-xs font-bold" style={{ color: "#505050" }}>
                        {(product.original_client_price * 1.2).toFixed(2)} {product.currency} /{" "}
                        {convertToEUR(product.original_client_price * 1.2)} €
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="container mx-auto px-4 hidden lg:block">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
          {/* Left promotional banner */}
          <div className="lg:col-span-3 relative">
            <div className="relative aspect-[4/3] overflow-hidden max-w-[240px]">
              <Image
                src="/remington-airvive-promotional-banner.jpg"
                alt="Remington AIRvive"
                fill
                className="object-cover"
              />
            </div>
            <div className="mt-6">
              <h2 className="text-white text-lg font-bold mb-4">Стилизирай косата си с Remington AIRvive</h2>
              <Link
                href="#"
                className="inline-block px-4 py-1.5 text-sm border-2 border-white text-white rounded-full hover:bg-white hover:text-[#5c0713] transition-colors"
              >
                Виж повече
              </Link>
            </div>
          </div>

          {/* Right products grid */}
          <div className="lg:col-span-9">
            {loading ? (
              <div className="text-white text-center py-12">Зареждане...</div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                {products.map((product) => (
                  <Link href={`/product/${product.id}`} key={product.id}>
                    <div
                      className="bg-white rounded-lg p-4 relative group hover:border-2 transition-all cursor-pointer h-[400px] flex flex-col"
                      style={{ border: "2px solid transparent" }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = "#e60200"
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = "transparent"
                      }}
                    >
                      {/* Badge */}
                      <div
                        className="absolute top-2 right-2 px-2 py-0.5 rounded-full text-[10px] font-semibold border z-10"
                        style={{ color: "#1a6ea5", borderColor: "#1a6ea5", backgroundColor: "#ffffff" }}
                      >
                        ПОСЛЕДНИ БРОЙКИ
                      </div>

                      {/* Product Image with Icons Inside */}
                      <div className="relative aspect-square mb-4 flex-shrink-0">
                        <Image
                          src={product.image_url || "/placeholder.svg"}
                          alt={product.name}
                          fill
                          className="object-contain"
                        />

                        {/* Icons positioned inside image on middle-left */}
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

                      {/* Product Name */}
                      <h3 className="text-sm font-medium mb-1 line-clamp-2 flex-grow" style={{ color: "#282828" }}>
                        {product.name}
                      </h3>

                      {/* Rating */}
                      <div className="flex items-center gap-1 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} className="w-4 h-4" fill="none" stroke="#9e9e9e" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                            />
                          </svg>
                        ))}
                        <span className="text-xs ml-1" style={{ color: "#9e9e9e" }}>
                          (0)
                        </span>
                      </div>

                      {/* Price */}
                      <div className="text-sm font-bold" style={{ color: "#505050" }}>
                        {(product.original_client_price * 1.2).toFixed(2)} {product.currency} /{" "}
                        {convertToEUR(product.original_client_price * 1.2)} €
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
