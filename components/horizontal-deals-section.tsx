"use client"

import type React from "react"
import { Heart, Plus, Minus } from "lucide-react"
import Image from "next/image"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useCart } from "@/contexts/cart-context"

interface Product {
  id: number
  name: string
  image_url: string
  original_client_price: number
  currency: string
}

interface TransformedProduct {
  id: number
  name: string
  image: string
  badge: string
  originalPrice: number
  discountedPrice: number
  savings: number
  currency: string
  rating: number
  reviewCount: number
}

function formatPrice(price: number): string {
  return `${price.toFixed(2)} лв.`
}

export default function HorizontalDealsSection() {
  const [products, setProducts] = useState<TransformedProduct[]>([])
  const [loading, setLoading] = useState(true)
  const [expandedQuantity, setExpandedQuantity] = useState<Set<number>>(new Set())
  const router = useRouter()
  const { addItem, state, updateQuantity } = useCart()

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true)
        const response = await fetch("/api/products?random=true&limit=6")
        const data = await response.json()

        if (response.ok && data.products && Array.isArray(data.products)) {
          const transformed = data.products.map((product: Product, index: number) => {
            const basePrice = product.original_client_price * 1.2
            const discountPercent = 0.15 + Math.random() * 0.25 // 15-40% discount
            const discountedPrice = basePrice * (1 - discountPercent)
            const savings = basePrice - discountedPrice

            return {
              id: product.id,
              name: product.name,
              image: product.image_url || "/placeholder.svg",
              badge: index === 0 || index === 5 ? "Black Friday Deal" : "Best seller",
              originalPrice: basePrice,
              discountedPrice: discountedPrice,
              savings: savings,
              currency: product.currency,
              rating: 4 + Math.random(),
              reviewCount: Math.floor(1000 + Math.random() * 50000),
            }
          })

          setProducts(transformed)
        }
      } catch (err) {
        console.error("Error fetching products:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  const handleAddToCart = (product: TransformedProduct, e: React.MouseEvent) => {
    e.stopPropagation()
    addItem({
      id: product.id,
      name: product.name,
      price: product.discountedPrice.toFixed(2),
      currency: product.currency,
      image_url: product.image,
    })
  }

  const handleIncrement = (product: TransformedProduct, currentQuantity: number, e: React.MouseEvent) => {
    e.stopPropagation()
    updateQuantity(product.id, currentQuantity + 1)
  }

  const handleDecrement = (product: TransformedProduct, currentQuantity: number, e: React.MouseEvent) => {
    e.stopPropagation()
    if (currentQuantity > 1) {
      updateQuantity(product.id, currentQuantity - 1)
    } else {
      updateQuantity(product.id, 0) // This will remove the item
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

  if (loading) {
    return (
      <section className="w-full bg-white py-8 px-4">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex justify-center items-center py-8">
            <div className="text-[#6e6e73]">Зарежда се...</div>
          </div>
        </div>
      </section>
    )
  }

  if (products.length === 0) {
    return null
  }

  return (
    <section className="w-full bg-white py-8 px-4">
      <div className="max-w-[1400px] mx-auto">
        <div className="overflow-x-auto pb-4">
          <div className="flex gap-4 min-w-max">
            {products.map((product) => {
              const cartItem = state.items.find((item) => item.id === product.id)
              const quantity = cartItem?.quantity || 0
              const isExpanded = expandedQuantity.has(product.id)

              return (
                <div
                  key={product.id}
                  className="bg-white rounded-lg cursor-pointer flex-shrink-0"
                  style={{ width: "240px" }}
                  onClick={() => handleProductClick(product.id)}
                >
                  <div className="relative p-3">
                    <div
                      className={`absolute top-2 left-2 ${
                        product.badge === "Black Friday Deal"
                          ? "bg-[#0f1111] text-white"
                          : "bg-[#e3f2fd] text-[#0066c0]"
                      } px-3 py-1 text-xs font-semibold rounded-full z-10`}
                    >
                      {product.badge}
                    </div>

                    <button
                      className="absolute top-2 right-2 p-2 hover:bg-gray-100 rounded-full z-10"
                      onClick={(e) => {
                        e.stopPropagation()
                      }}
                    >
                      <Heart size={18} className="text-gray-600" />
                    </button>

                    <div className="relative w-full h-[180px] mb-3">
                      <Image
                        src={product.image || "/placeholder.svg"}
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
                        className="bg-[#0053e2] hover:bg-[#0066c0] text-white rounded-full py-2 px-4 flex items-center justify-center gap-1.5 transition-colors mb-3 ml-0 w-fit"
                      >
                        <Plus
                          size={24}
                          strokeWidth={2.5}
                          className="text-white"
                          style={{
                            verticalAlign: "-0.25em",
                          }}
                        />
                        <span className="text-sm font-semibold">Купи</span>
                      </button>
                    ) : isExpanded ? (
                      <div className="flex items-center bg-[#0053e2] rounded-full mb-3 ml-0 w-fit overflow-hidden">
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
                        className="bg-[#0053e2] hover:bg-[#0066c0] text-white rounded-full w-12 h-12 flex items-center justify-center transition-colors mb-3 ml-0"
                      >
                        <span className="text-lg font-semibold">{quantity}</span>
                      </button>
                    )}

                    <div className="space-y-0.5">
                      <div className="flex items-baseline gap-2">
                        <span className="text-lg font-semibold text-green-700">
                          Now {formatPrice(product.discountedPrice)}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-600 line-through">{formatPrice(product.originalPrice)}</span>
                      </div>

                      <div className="text-xs text-green-700 font-semibold">
                        You save {formatPrice(product.savings)}
                      </div>

                      <h3 className="text-xs text-[#0f1111] line-clamp-2 mt-1.5">{product.name}</h3>

                      <div className="flex items-center gap-2 mt-1.5">
                        <div className="flex items-center">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <span
                              key={i}
                              className={`text-xs ${i < Math.floor(product.rating) ? "text-orange-400" : "text-gray-300"}`}
                            >
                              ★
                            </span>
                          ))}
                        </div>
                        <span className="text-[10px] text-[#007185]">{product.reviewCount.toLocaleString()}</span>
                      </div>

                      <div className="flex items-center gap-2 mt-2">
                        <div className="flex items-center gap-1">
                          <div className="w-7 h-7 rounded-full bg-[#ffc107] flex items-center justify-center flex-shrink-0">
                            <span className="text-[10px] font-bold">0%</span>
                          </div>
                          <span className="text-[9px] text-[#1d1d1f] leading-tight">
                            лихва,
                            <br />
                            такси и
                            <br />
                            ГПР
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <div className="w-7 h-7 rounded-full bg-[#0053e2] flex items-center justify-center flex-shrink-0">
                            <svg
                              width="14"
                              height="14"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="white"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <rect x="1" y="3" width="15" height="13"></rect>
                              <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
                              <circle cx="5.5" cy="18.5" r="2.5"></circle>
                              <circle cx="18.5" cy="18.5" r="2.5"></circle>
                            </svg>
                          </div>
                          <span className="text-[9px] text-[#1d1d1f] leading-tight">
                            Безплатна
                            <br />
                            доставка
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
