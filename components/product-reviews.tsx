"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Review {
  id: number
  user_name: string
  rating: number
  title: string
  review_text: string
  verified_purchase: boolean
  is_top_reviewer: boolean
  item_details?: { [key: string]: string }
  helpful_count: number
  not_helpful_count: number
  review_images?: string[]
  created_at: string
}

interface ReviewStats {
  total_reviews: number
  average_rating: number
  five_star: number
  four_star: number
  three_star: number
  two_star: number
  one_star: number
}

interface ProductReviewsProps {
  productId: number
}

export default function ProductReviews({ productId }: ProductReviewsProps) {
  const [isOpen, setIsOpen] = useState(true)

  return (
    <div className="py-6 md:py-8">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between bg-gradient-to-b from-[#f5f5f5] to-[#e8e8e8] px-6 py-4 rounded-t-lg hover:from-[#ececec] hover:to-[#dfdfdf] transition-colors"
      >
        <h2 className="text-xl md:text-2xl font-semibold text-[#1d1d1f]">Ревюта</h2>
        <ChevronDown className={`w-6 h-6 text-[#1d1d1f] transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <div className="pb-6 pt-6">
          <Button
            variant="outline"
            className="w-full md:w-auto border-[#1a6ea5] text-[#1a6ea5] hover:bg-[#1a6ea5] hover:text-white bg-transparent text-sm h-12 px-6 rounded-lg transition-colors font-medium"
          >
            Добави ревю
          </Button>
        </div>
      )}
    </div>
  )
}
