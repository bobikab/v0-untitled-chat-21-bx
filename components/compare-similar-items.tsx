"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { ChevronUp, Plus, Minus } from "lucide-react"
import { Star } from "lucide-react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { useCart } from "@/contexts/cart-context"
import type { Product } from "@/lib/types"

interface CompareSimilarItemsProps {
  currentProduct: {
    id: number
    name: string
    price: number
    currency: string
    image_url: string
    parameters?: {
      parameter_name: string
      option_value: string
    }[]
  }
}

function formatPrice(price: number): string {
  return `${price.toFixed(2)} лв.`
}

export default function CompareSimilarItems({ currentProduct }: CompareSimilarItemsProps) {
  const [isExpanded, setIsExpanded] = useState(true) // Changed initial state from false to true
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [expandedQuantity, setExpandedQuantity] = useState<Set<number>>(new Set())
  const router = useRouter()
  const { addItem, state, updateQuantity } = useCart()

  const currentProductParamNames = currentProduct.parameters?.map((p) => p.parameter_name) || []

  useEffect(() => {
    const fetchSimilarProducts = async () => {
      try {
        setLoading(true)
        const response = await fetch("/api/products?random=true&limit=50")
        const data = await response.json()

        if (response.ok && data.products && Array.isArray(data.products)) {
          const filteredProducts = data.products.filter((product: Product) => {
            if (!product.parameters || product.parameters.length === 0) return false
            if (product.id === currentProduct.id) return false

            const productParamNames = product.parameters.map((p) => p.parameter_name)
            const hasMatchingParams = currentProductParamNames.some((paramName) =>
              productParamNames.includes(paramName),
            )

            return hasMatchingParams
          })

          setProducts(filteredProducts.slice(0, 4))
        }
      } catch (err) {
        console.error("Error fetching similar products:", err)
      } finally {
        setLoading(false)
      }
    }

    if (currentProductParamNames.length > 0) {
      fetchSimilarProducts()
    } else {
      setLoading(false)
    }
  }, [currentProduct.id])

  const handleAddToCart = (product: Product | typeof currentProduct, e: React.MouseEvent) => {
    e.stopPropagation()
    addItem({
      id: product.id,
      name: product.name,
      price: ("price" in product ? product.price : product.price).toFixed(2),
      currency: product.currency,
      image_url: product.image_url,
    })
  }

  const handleIncrement = (product: Product | typeof currentProduct, currentQuantity: number, e: React.MouseEvent) => {
    e.stopPropagation()
    updateQuantity(product.id, currentQuantity + 1)
  }

  const handleDecrement = (product: Product | typeof currentProduct, currentQuantity: number, e: React.MouseEvent) => {
    e.stopPropagation()
    if (currentQuantity > 1) {
      updateQuantity(product.id, currentQuantity - 1)
    } else {
      updateQuantity(product.id, 0)
      setExpandedQuantity((prev) => {
        const newSet = new Set(prev)
        newSet.delete(product.id)
        return newSet
      })
    }
  }

  const handleQuantityClick = (productId: number, e: React.MouseEvent) => {
    e.stopPropagation()
    setExpandedQuantity((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(productId)) {
        newSet.delete(productId)
      } else {
        newSet.add(productId)
      }
      return newSet
    })
  }

  const handleProductClick = (productId: number) => {
    router.push(`/product/${productId}`)
  }

  const getParamValue = (product: Product | typeof currentProduct, paramName: string): string => {
    if (!product.parameters) return "-"
    const param = product.parameters.find((p) => p.parameter_name === paramName)
    return param?.option_value || "-"
  }

  const allProducts = [currentProduct, ...products]

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={14}
            className={
              star <= Math.floor(rating)
                ? "fill-[#FFA41C] text-[#FFA41C]"
                : star - 0.5 <= rating
                  ? "fill-[#FFA41C] text-[#FFA41C]"
                  : "fill-gray-300 text-gray-300"
            }
          />
        ))}
      </div>
    )
  }

  if (loading) {
    return (
      <div className="mt-8">
        <div className="text-center text-[#86868b]">Зарежда се...</div>
      </div>
    )
  }

  if (currentProductParamNames.length === 0 || products.length === 0) {
    return null
  }

  return (
    <div className="mt-8">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center justify-between w-full px-6 py-4 md:py-6 bg-gradient-to-r from-[#eaecef] to-[#f9f9f9] shadow-md hover:opacity-70 transition-opacity"
      >
        <h2 className="text-xl md:text-2xl font-semibold text-[#1d1d1f]">Сравни с подобни продукти</h2>
        <ChevronUp
          size={24}
          className={`text-[#1d1d1f] transition-transform duration-200 ${isExpanded ? "" : "rotate-180"}`}
        />
      </button>

      {isExpanded && (
        <div className="bg-white">
          <div className="overflow-x-auto pb-4 -mx-4 px-4">
            <div className="flex gap-2 min-w-max">
              {allProducts.map((product, index) => {
                const cartItem = state.items.find((item) => item.id === product.id)
                const quantity = cartItem?.quantity || 0
                const isQuantityExpanded = expandedQuantity.has(product.id)
                const isCurrentProduct = index === 0
                const productPrice = "price" in product ? product.price : product.price
                const originalPrice = productPrice * 1.2
                const savings = originalPrice - productPrice

                return (
                  <div
                    key={product.id}
                    className="bg-white rounded-lg cursor-pointer flex-shrink-0 p-3"
                    style={{ width: "240px" }}
                    onClick={() => !isCurrentProduct && handleProductClick(product.id)}
                  >
                    <div className="relative w-full h-[180px] mb-3">
                      <Image
                        src={product.image_url || "/placeholder.svg"}
                        alt={product.name}
                        fill
                        className="object-contain"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement
                          target.src = "/placeholder.svg?height=180&width=180"
                        }}
                      />
                    </div>

                    {quantity === 0 ? (
                      <button
                        onClick={(e) => handleAddToCart(product, e)}
                        className="bg-[#0053e2] hover:bg-[#0066c0] text-white rounded-full py-2 px-4 flex items-center justify-center gap-1.5 transition-colors mb-3 w-fit"
                      >
                        <Plus size={24} strokeWidth={2.5} className="text-white" />
                        <span className="text-sm font-semibold">Add</span>
                      </button>
                    ) : isQuantityExpanded ? (
                      <div className="flex items-center bg-[#0053e2] rounded-full mb-3 w-fit overflow-hidden">
                        <button
                          onClick={(e) => handleDecrement(product, quantity, e)}
                          className="hover:bg-[#0066c0] text-white p-2 transition-colors"
                        >
                          <Minus size={20} strokeWidth={2.5} className="text-white" />
                        </button>
                        <div className="px-4 text-white font-semibold min-w-[40px] text-center">{quantity}</div>
                        <button
                          onClick={(e) => handleIncrement(product, quantity, e)}
                          className="hover:bg-[#0066c0] text-white p-2 rounded-full border-2 border-white transition-colors"
                        >
                          <Plus size={20} strokeWidth={2.5} className="text-white" />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={(e) => handleQuantityClick(product.id, e)}
                        className="bg-[#0053e2] hover:bg-[#0066c0] text-white rounded-full w-12 h-12 flex items-center justify-center transition-colors mb-3"
                      >
                        <span className="text-lg font-semibold">{quantity}</span>
                      </button>
                    )}

                    <div className="space-y-0.5">
                      <div className="flex items-baseline gap-2">
                        <span className="text-lg font-semibold text-green-700">Now {formatPrice(productPrice)}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-600 line-through">{formatPrice(originalPrice)}</span>
                      </div>

                      <h3 className="text-xs text-[#0f1111] line-clamp-2 mt-1.5">{product.name}</h3>

                      <div className="flex items-center gap-2 mt-1.5">
                        <div className="flex items-center">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <span key={i} className={`text-xs ${i < 4 ? "text-orange-400" : "text-gray-300"}`}>
                              ★
                            </span>
                          ))}
                        </div>
                        <span className="text-[10px] text-[#007185]">
                          {Math.floor(1000 + Math.random() * 4000).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="mt-6">
            <table className="w-full">
              <tbody>
                {currentProductParamNames.map((paramName, idx) => (
                  <tr key={paramName}>
                    <td
                      className={`px-6 py-3 font-semibold text-[#1d1d1f] text-sm md:text-base w-[200px] ${idx % 2 === 0 ? "bg-[#f0f0f0]" : "bg-white"}`}
                    >
                      {paramName}
                    </td>
                    {allProducts.map((product) => {
                      const value = getParamValue(product, paramName)

                      return (
                        <td
                          key={product.id}
                          className={`px-6 py-3 text-xs md:text-sm text-[#86868b] ${idx % 2 === 0 ? "bg-[#f0f0f0]" : "bg-white"}`}
                        >
                          <div className="line-clamp-2">{value}</div>
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
