"use client"

import { useRouter } from "next/navigation"

interface Product {
  id: number
  name: string
  price_with_vat: string | null
  original_client_price: string | null
  currency: string | null
  image_url: string | null
  manufacturer_name: string | null
  status: number
  colors?: string[] // Actual color data from product
}

interface ProductGridProps {
  products: Product[]
}

export default function ProductGrid({ products }: ProductGridProps) {
  const router = useRouter()

  const handleProductClick = (productId: number) => {
    router.push(`/product/${productId}`)
  }

  const formatPrice = (price: string | null): string => {
    if (!price) return ""
    const numPrice = Number.parseFloat(price)
    return isNaN(numPrice) ? price : numPrice.toFixed(2)
  }

  if (!products || products.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-[#86868b] text-lg">Не са намерени продукти</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-l border-t border-[#d2d2d7]">
      {products.map((product) => (
        <button
          key={product.id}
          onClick={() => handleProductClick(product.id)}
          className="group text-left border-r border-b border-[#d2d2d7] p-6 bg-white hover:bg-[#fbfbfd] transition-colors"
        >
          {/* Product Image - No rounded corners, proper aspect ratio */}
          <div className="aspect-square mb-4 bg-[#f5f5f7] overflow-hidden">
            <img
              src={product.image_url || "/placeholder.svg?height=300&width=300"}
              alt={product.name}
              className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
              onError={(e) => {
                const target = e.target as HTMLImageElement
                target.src = "/placeholder.svg?height=300&width=300"
              }}
            />
          </div>

          {/* Color Swatches - Only if product has actual colors */}
          {product.colors && product.colors.length > 0 && (
            <div className="flex justify-center gap-1 mb-3">
              {product.colors.slice(0, 6).map((color, index) => (
                <div
                  key={index}
                  className="w-3 h-3 rounded-full border border-[#d2d2d7]"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          )}

          {/* Product Info */}
          <div className="text-center space-y-2">
            {/* Product Name */}
            <h3 className="text-[17px] text-[#1d1d1f] line-clamp-2 group-hover:text-[#0071e3] transition-colors">
              {product.name}
            </h3>

            {/* Pricing */}
            <div className="space-y-1">
              {product.price_with_vat && (
                <p className="text-[17px] font-medium text-[#1d1d1f]">
                  {formatPrice(product.price_with_vat)} {product.currency || "BGN"}
                </p>
              )}
              {product.original_client_price && product.original_client_price !== product.price_with_vat && (
                <p className="text-sm text-[#86868b] ">
                  {formatPrice(product.original_client_price * 1.2)} {product.currency || "BGN"}
                </p>
              )}
            </div>
          </div>
        </button>
      ))}
    </div>
  )
}
