"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { Heart } from "lucide-react"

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
  price: string
  priceEuro: string
}

interface CategoryCard {
  title: string
  products: TransformedProduct[]
}

function formatPriceInEuro(priceLev: number): string {
  const priceEur = priceLev * 0.511
  return priceEur.toFixed(2)
}

function formatPrice(price: number, currency: string): string {
  if (currency === "EUR") {
    return `€${price.toFixed(2)}`
  }
  return `${price.toFixed(2)} лв.`
}

export default function FeaturedProductsYellow() {
  const [categoryCards, setCategoryCards] = useState<CategoryCard[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true)
        const response = await fetch("/api/products?random=true&limit=16")
        const data = await response.json()

        if (response.ok && data.products && Array.isArray(data.products)) {
          const transformed = data.products.map((product: Product) => ({
            id: product.id,
            name: product.name,
            image: product.image_url || "/placeholder.svg",
            price: formatPrice(product.original_client_price * 1.2, product.currency),
            priceEuro: `${formatPriceInEuro(product.original_client_price * 1.2)} €`,
          }))

          const cards: CategoryCard[] = [
            {
              title: "Специални предложения",
              products: transformed.slice(0, 4),
            },
            {
              title: "Топ продукти",
              products: transformed.slice(4, 8),
            },
            {
              title: "Препоръчани за вас",
              products: transformed.slice(8, 12),
            },
            {
              title: "Горещи оферти",
              products: transformed.slice(12, 16),
            },
          ]

          setCategoryCards(cards)
        }
      } catch (err) {
        console.error("Error fetching products:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  const handleProductClick = (productId: number) => {
    router.push(`/product/${productId}`)
  }

  if (loading || categoryCards.length === 0) {
    return null
  }

  return (
    <section className="w-full py-8 px-4">
      <div className="max-w-[1600px] mx-auto">
        <div className="lg:grid lg:grid-cols-4 lg:gap-3 flex lg:flex-none overflow-x-auto gap-3 pb-2 lg:pb-0 scrollbar-hide">
          {categoryCards.map((card, cardIndex) => (
            <div key={cardIndex} className="bg-[#ffd60a] rounded-2xl p-2 flex-shrink-0 w-[85vw] lg:w-auto">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-bold text-[#1d1d1f]">{card.title}</h2>
                <button className="text-[11px] font-medium text-[#1d1d1f] hover:underline">Виж всички</button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {card.products.map((product) => (
                  <div
                    key={product.id}
                    className="bg-white rounded-lg overflow-hidden cursor-pointer hover:shadow-md transition-shadow relative h-[240px] flex flex-col"
                    onClick={() => handleProductClick(product.id)}
                  >
                    <button
                      className="absolute top-1 right-1 z-10 p-1.5 hover:bg-gray-100 rounded-full transition-colors"
                      onClick={(e) => {
                        e.stopPropagation()
                      }}
                    >
                      <Heart size={16} className="text-gray-700" />
                    </button>

                    <div className="relative bg-white p-1.5 flex-shrink-0" style={{ height: "160px" }}>
                      <Image
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        fill
                        className="object-contain"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement
                          target.src = "/placeholder.svg?height=150&width=150"
                        }}
                      />
                    </div>

                    <div className="px-1 py-1.5 flex-1 flex flex-col justify-between">
                      <div className="mb-0.5">
                        <span className="text-sm font-bold text-green-700">Сега {product.price}</span>
                      </div>
                      <h3 className="text-xs text-[#1d1d1f] line-clamp-2">{product.name}</h3>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
