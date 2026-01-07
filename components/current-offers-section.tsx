"use client"

import { ShoppingCart, Heart, GitCompare } from "lucide-react"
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
  parameters?: Array<{
    parameter_name: string
    option_value: string
  }>
}

interface PerformanceIndices {
  производителност: number
  процесор: number
  "видео карта": number
}

interface TransformedProduct {
  id: number
  name: string
  image: string
  badge: string
  price: string
  priceEuro: string
  rating: number
  ratingScore: string
  hasIndices: boolean
  indices?: PerformanceIndices
  parameters?: Array<{
    parameter_name: string
    option_value: string
  }>
  features: {
    financing: boolean
    freeDelivery: boolean
  }
}

async function fetchPerformanceIndices(productId: number): Promise<{
  hasIndices: boolean
  indices?: PerformanceIndices
}> {
  try {
    const response = await fetch("/api/performance-indices", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId }),
    })

    if (!response.ok) {
      return { hasIndices: false }
    }

    const data = await response.json()
    return {
      hasIndices: data.hasIndices,
      indices: data.indices,
    }
  } catch (error) {
    console.error("Error fetching performance indices:", error)
    return { hasIndices: false }
  }
}

function formatPriceInEuro(priceLev: number): string {
  const priceEur = priceLev * 0.511
  return priceEur.toFixed(2)
}

function formatPrice(price: number, currency: string): string {
  if (currency === "EUR") {
    return `€ ${price.toFixed(2)}`
  }
  return `${price.toFixed(2)} лв.`
}

export default function CurrentOffersSection() {
  const [products, setProducts] = useState<TransformedProduct[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()
  const { addItem } = useCart()

  useEffect(() => {
    const fetchRandomProducts = async () => {
      try {
        setLoading(true)
        const response = await fetch("/api/products?random=true&limit=10")
        const data = await response.json()

        if (response.ok && data.products && Array.isArray(data.products)) {
          const transformedWithIndices = await Promise.all(
            data.products.map(async (product: Product) => {
              const { hasIndices, indices } = await fetchPerformanceIndices(product.id)

              return {
                id: product.id,
                name: product.name,
                image: product.image_url || "/placeholder.svg",
                badge: "ТОП ПРОДУКТ",
                price: formatPrice(product.original_client_price * 1.2, product.currency),
                priceEuro: `${formatPriceInEuro(product.original_client_price * 1.2)} €`,
                rating: 5,
                ratingScore: (4.5 + Math.random() * 0.5).toFixed(2),
                hasIndices,
                indices,
                parameters: product.parameters,
                features: {
                  financing: true,
                  freeDelivery: true,
                },
              }
            }),
          )

          setProducts(transformedWithIndices)
        } else {
          setError("Failed to fetch products")
          setProducts([])
        }
      } catch (err) {
        console.error("Error fetching products:", err)
        setError("Error fetching products")
        setProducts([])
      } finally {
        setLoading(false)
      }
    }

    fetchRandomProducts()
  }, [])

  const handleAddToCart = (product: TransformedProduct) => {
    addItem({
      id: product.id,
      name: product.name,
      price: Number.parseFloat(product.price.replace(/[^\d.]/g, "")),
      quantity: 1,
      image: product.image,
    })
  }

  const handleProductClick = (productId: number) => {
    router.push(`/product/${productId}`)
  }

  const getRandomParameters = (parameters?: Array<{ parameter_name: string; option_value: string }>) => {
    if (!parameters || parameters.length === 0) return []

    const shuffled = [...parameters].sort(() => Math.random() - 0.5)
    return shuffled.slice(0, 3)
  }

  if (loading) {
    return (
      <section className="w-full bg-white py-12 px-4">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-8">
            <h2 className="text-[32px] md:text-[40px] font-semibold text-[#1d1d1f] text-center">
              Актуални предложения
            </h2>
          </div>
          <div className="flex justify-center items-center py-12">
            <div className="text-[#6e6e73]">Зарежда се...</div>
          </div>
        </div>
      </section>
    )
  }

  if (error || products.length === 0) {
    return (
      <section className="w-full bg-white py-12 px-4">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-8">
            <h2 className="text-[32px] md:text-[40px] font-semibold text-[#1d1d1f] text-center">
              Актуални предложения
            </h2>
          </div>
          <div className="flex justify-center items-center py-12">
            <div className="text-[#6e6e73]">{error || "Няма налични продукти"}</div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="w-full bg-white py-12 px-4">
      <div className="max-w-[1400px] mx-auto">
        <div className="mb-8">
          <h2 className="text-[32px] md:text-[40px] font-semibold text-[#1d1d1f] text-center">Актуални предложения</h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-lg overflow-hidden flex flex-col cursor-pointer group">
              <div
                className="relative bg-white p-2 group-hover:opacity-90 transition-opacity"
                style={{ aspectRatio: "1/1" }}
                onClick={() => handleProductClick(product.id)}
              >
                <div className="absolute top-2 left-2 bg-[#d32f2f] text-white px-2 py-1 text-[10px] font-semibold z-10">
                  {product.badge}
                </div>

                <div className="relative w-full h-full">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    fill
                    className="object-contain"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.src = "/placeholder.svg?height=400&width=400"
                    }}
                  />
                </div>
              </div>

              <div
                className="p-3 flex flex-col flex-grow cursor-pointer"
                onClick={() => handleProductClick(product.id)}
              >
                <h3 className="text-xs text-[#1d1d1f] mb-2 line-clamp-2 min-h-[32px]">{product.name}</h3>

                <div className="mb-3 pb-3 flex flex-col">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: product.rating }).map((_, i) => (
                        <span key={i} className="text-orange-400 text-sm">
                          ★
                        </span>
                      ))}
                    </div>
                    <span className="text-xs font-semibold text-[#1d1d1f]">({product.ratingScore})</span>
                  </div>
                </div>

                <a href="#" className="text-[#06c] text-[10px] mb-2 hover:underline">
                  Виж опции за взимане и доставка
                </a>

                <div className="mb-2">
                  <p className="text-[10px] text-[#6e6e73] mb-0.5">Цена:</p>
                  <div className="flex items-baseline gap-1 flex-wrap">
                    <span className="text-base font-semibold text-[#d32f2f]">{product.price}</span>
                    <span className="text-xs text-[#6e6e73]">/ {product.priceEuro}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 mb-3">
                  {product.features.financing && (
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
                  )}
                  {product.features.freeDelivery && (
                    <div className="flex items-center gap-1">
                      <div className="w-7 h-7 rounded-full bg-[#2196f3] flex items-center justify-center flex-shrink-0">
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
                  )}
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    handleAddToCart(product)
                  }}
                  className="w-full bg-[#d32f2f] hover:bg-[#b71c1c] text-white rounded-full py-2 px-3 flex items-center justify-center gap-2 transition-colors mb-2"
                >
                  <ShoppingCart size={16} />
                  <span className="text-xs font-semibold">КУПИ</span>
                </button>

                <div className="flex items-center justify-center gap-4 pt-2">
                  <button className="flex items-center gap-1 text-[#6e6e73] hover:text-[#1d1d1f] transition-colors">
                    <GitCompare size={14} />
                    <span className="text-[10px]">Сравни</span>
                  </button>
                  <button className="flex items-center gap-1 text-[#6e6e73] hover:text-[#d32f2f] transition-colors">
                    <Heart size={14} />
                    <span className="text-[10px]">Любими</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
