"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronUp, ChevronDown, Heart, GitCompare, ShoppingCart } from "lucide-react"
import type { Product } from "@/lib/types"
import { useCart } from "@/contexts/cart-context"

interface CategoryGroup {
  name: string
  products: Product[]
}

export default function CustomersAlsoBought({ currentProductId }: { currentProductId: number }) {
  const [categoryGroups, setCategoryGroups] = useState<CategoryGroup[]>([])
  const [loading, setLoading] = useState(true)
  const [isExpanded, setIsExpanded] = useState(true)
  const [favorites, setFavorites] = useState<Set<number>>(new Set())
  const { addItem } = useCart()

  useEffect(() => {
    const fetchRelatedProducts = async () => {
      try {
        setLoading(true)
        const response = await fetch(`/api/related-products?productId=${currentProductId}&limit=16`)
        if (!response.ok) {
          throw new Error("Failed to fetch related products")
        }
        const data = await response.json()

        // Group products by category
        const grouped: Record<string, Product[]> = {}
        data.products.forEach((product: Product) => {
          const categoryName = product.categories?.[0]?.name || "Продукти"
          if (!grouped[categoryName]) {
            grouped[categoryName] = []
          }
          if (grouped[categoryName].length < 4) {
            grouped[categoryName].push(product)
          }
        })

        // Convert to array and take first 2 categories
        const groups = Object.entries(grouped)
          .map(([name, products]) => ({ name, products }))
          .slice(0, 2)

        setCategoryGroups(groups)
      } catch (error) {
        console.error("Error fetching related products:", error)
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
    const rate = 0.51
    return (price * rate).toFixed(2)
  }

  const handleAddToCart = (product: Product, e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addItem({
      id: product.id,
      name: product.name,
      price: product.original_client_price.toFixed(2),
      currency: product.currency,
      image_url: product.image_url,
    })
  }

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-0.5">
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
      </div>
    )
  }

  if (loading) {
    return (
      <div className="py-12">
        <h2 className="text-2xl md:text-3xl font-semibold mb-8">Клиентите, които купиха този продукт също купиха</h2>
        <div className="grid grid-cols-1 gap-6">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="bg-gray-100 rounded-2xl p-6 animate-pulse h-[400px]" />
          ))}
        </div>
      </div>
    )
  }

  if (categoryGroups.length === 0) {
    return null
  }

  const calculatePackageTotal = () => {
    let total = 0
    categoryGroups.forEach((group) => {
      group.products.forEach((product) => {
        const price = product.original_client_price || product.price || product.discounted_price || 0
        total += Number(price)
      })
    })
    return total
  }

  const packageTotal = calculatePackageTotal()
  const packageTotalEUR = convertToEUR(packageTotal)
  const monthlyPayment = (packageTotal / 48).toFixed(2)
  const monthlyPaymentEUR = (Number.parseFloat(packageTotalEUR) / 48).toFixed(2)

  return (
    <div className="py-6 mb-6">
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
        <div className="flex gap-6">
          <div className="flex-1 overflow-x-auto">
            <div className="flex items-center gap-6 min-w-max pb-4">
              {categoryGroups.flatMap((group, groupIndex) =>
                group.products.flatMap((product, productIndex) => {
                  const rating = 4.0 + Math.random() * 1.5
                  const reviews = Math.floor(Math.random() * 900) + 30
                  const productPrice = Number(
                    product.original_client_price || product.price || product.discounted_price || 0,
                  )

                  const isLastProductInGroup = productIndex === group.products.length - 1
                  const isLastGroup = groupIndex === categoryGroups.length - 1
                  const shouldShowPlus = !(isLastProductInGroup && isLastGroup)

                  return [
                    <Link key={product.id} href={`/product/${product.id}`}>
                      <div
                        className="bg-white rounded-lg p-4 relative group cursor-pointer flex flex-col border-2"
                        style={{ minHeight: "420px", width: "240px", borderColor: "#1a6ea5" }}
                      >
                        <div className="relative aspect-square mb-4 flex-shrink-0">
                          <Image
                            src={product.image_url || "/placeholder.svg"}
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
                              <Heart size={22} fill={favorites.has(product.id) ? "#e60200" : "#9e9e9e"} stroke="none" />
                            </button>
                            <button
                              onClick={(e) => {
                                e.preventDefault()
                                console.log("Compare clicked")
                              }}
                              className="hover:scale-110 transition-transform"
                              aria-label="Compare product"
                            >
                              <GitCompare size={22} color="#9e9e9e" />
                            </button>
                          </div>
                        </div>

                        <h4 className="text-sm font-medium mb-2 line-clamp-2 flex-grow" style={{ color: "#282828" }}>
                          {product.name}
                        </h4>

                        <div className="flex items-center gap-1 mb-2">
                          {renderStars(rating)}
                          <span className="text-xs ml-1" style={{ color: "#9e9e9e" }}>
                            ({reviews})
                          </span>
                        </div>

                        <div className="text-sm font-bold mb-3" style={{ color: "#505050" }}>
                          {productPrice.toFixed(2)} лв. / {convertToEUR(productPrice)} €
                        </div>

                        <button
                          onClick={(e) => handleAddToCart(product, e)}
                          className="w-full flex items-center overflow-hidden transition-all hover:opacity-90 rounded-lg"
                          style={{ height: "40px" }}
                        >
                          <div
                            className="flex items-center justify-center rounded-l-lg"
                            style={{ backgroundColor: "#eaebee", width: "44px", height: "40px" }}
                          >
                            <ShoppingCart className="w-4 h-4" style={{ color: "#3d3d3d" }} />
                          </div>
                          <div
                            className="flex-1 flex items-center justify-center rounded-lg -ml-1"
                            style={{ backgroundColor: "#f8212a", height: "40px" }}
                          >
                            <span className="text-white text-sm font-semibold">Добави</span>
                          </div>
                        </button>
                      </div>
                    </Link>,
                    shouldShowPlus && (
                      <div
                        key={`plus-${product.id}`}
                        className="flex items-center justify-center flex-shrink-0"
                        style={{ width: "40px" }}
                      >
                        <span className="text-5xl font-light" style={{ color: "#282828" }}>
                          +
                        </span>
                      </div>
                    ),
                  ]
                }),
              )}
            </div>
          </div>

          <div className="w-80 flex-shrink-0">
            <div className="bg-white rounded-lg p-6 border-l-2 border-[#d2d2d7] sticky top-4">
              <h3 className="text-sm font-semibold mb-4 text-[#1d1d1f]">Общо в пакет:</h3>
              <div className="text-2xl font-bold mb-6 text-[#1d1d1f]">
                {packageTotal.toFixed(2)} лв. / {packageTotalEUR} €
              </div>

              <button className="w-full flex items-center overflow-hidden transition-all hover:opacity-90 rounded-lg mb-3">
                <div
                  className="flex items-center justify-center rounded-l-lg"
                  style={{ backgroundColor: "#eaebee", width: "50px", height: "48px" }}
                >
                  <ShoppingCart className="w-5 h-5" style={{ color: "#3d3d3d" }} />
                </div>
                <div
                  className="flex-1 flex items-center justify-center rounded-lg -ml-1"
                  style={{ backgroundColor: "#f8212a", height: "48px" }}
                >
                  <span className="text-white text-sm font-semibold">Добави пакет в количка</span>
                </div>
              </button>

              <button
                className="w-full py-3 px-4 rounded-lg font-semibold text-white mb-4 hover:opacity-90 transition-opacity"
                style={{ backgroundColor: "#f8212a" }}
              >
                Купи сега
              </button>

              <div className="text-xs text-[#6e6e73] mb-2">или за</div>
              <div className="text-sm font-semibold text-[#1d1d1f] mb-1">
                {monthlyPayment} лв. / {monthlyPaymentEUR} € на месец
              </div>
              <div className="text-xs text-[#6e6e73] mb-3">на изплащане с 48 вноски</div>
              <a href="#" className="text-xs text-blue-600 hover:underline block mb-4">
                Научете повече
              </a>

              <button className="w-full py-3 px-6 rounded-lg font-medium border-2 border-[#1a6ea5] text-[#1a6ea5] hover:bg-[#1a6ea5] hover:text-white bg-transparent transition-colors">
                Направи свой пакет
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
