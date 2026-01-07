"use client"

import Image from "next/image"
import { useState } from "react"
import type { Product } from "@/lib/types"

interface StoreProductCardProps {
  product: Product
  index: number
  onViewDetails?: (product: Product) => void
}

export default function StoreProductCard({ product, index, onViewDetails }: StoreProductCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className="min-w-[280px] md:min-w-[400px] h-[400px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative flex flex-col"
      style={{
        boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
        transform: "scale(1)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
        e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
        setIsHovered(true)
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "scale(1)"
        e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
        setIsHovered(false)
      }}
    >
      <div className="absolute top-6 left-6 z-10">
        <h3 className="text-xl md:text-2xl font-semibold text-black">{product?.name || "Product"}</h3>
      </div>

      <div className="flex-1 flex items-center justify-center px-8 py-16">
        <div className="relative w-48 h-48 md:w-64 md:h-64">
          <Image
            src={product?.image_urls?.[0] || `/placeholder.svg?height=500&width=400&text=Product+${index + 1}`}
            alt={product?.name || "Product"}
            width={256}
            height={256}
            className="w-full h-full object-contain"
          />
          {isHovered && (
            <div className="absolute inset-0 flex items-center justify-center z-20 animate-in fade-in duration-200 translate-y-4">
              <button
                onClick={() => onViewDetails?.(product)}
                className="bg-black/80 backdrop-blur-sm text-white px-8 py-4 rounded-full text-base font-medium transition-all duration-300 hover:bg-blue-600 hover:scale-105 border border-white/20 transform animate-in zoom-in-95 duration-200"
              >
                Take a closer look
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="px-6 pb-6">
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-600">
            From ${product?.price || "349"} or ${Math.round(((product?.price || 349) / 12) * 100) / 100}/mo. for 12 mo.*
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors">
            Buy
          </button>
        </div>
      </div>
    </div>
  )
}
