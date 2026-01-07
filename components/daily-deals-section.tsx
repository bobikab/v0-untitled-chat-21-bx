"use client"

import { useState, useEffect } from "react"
import { Star, ChevronLeft, ChevronRight } from "lucide-react"

export default function DailyDealsSection() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 0,
    minutes: 0,
    seconds: 16,
  })

  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 }
        }
        return prev
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const deals = [
    {
      id: 1,
      name: "HUDORA Футболна врата »Stadion«",
      rating: 4.6,
      reviews: 107,
      originalPrice: "99.95",
      discount: "-19%",
      salePrice: "79.99",
      image: "/placeholder.svg?height=200&width=200",
    },
    {
      id: 2,
      name: "Zündapp E-Bike Trekking Green 7.7 700c",
      rating: 3.9,
      reviews: 11,
      originalPrice: "1799.00",
      discount: "-55%",
      salePrice: "799.00",
      image: "/placeholder.svg?height=200&width=200",
    },
    {
      id: 3,
      name: "Step 2 Водна маса »Summer Shower«",
      rating: 4.8,
      reviews: 6,
      originalPrice: "119.99",
      discount: "-41%",
      salePrice: "69.99",
      image: "/placeholder.svg?height=200&width=200",
    },
    {
      id: 4,
      name: "SILVERCREST® DAB+ Радио »SDR 15 A3«",
      rating: 4.1,
      reviews: 89,
      originalPrice: "37.99",
      discount: "-34%",
      salePrice: "24.99",
      image: "/placeholder.svg?height=200&width=200",
    },
    {
      id: 5,
      name: "esmara® Дамски сутиени, 2 броя",
      rating: 4.6,
      reviews: 9,
      originalPrice: "11.99",
      discount: "-41%",
      salePrice: "6.99",
      image: "/placeholder.svg?height=200&width=200",
    },
    {
      id: 6,
      name: "St. Kilian Чанти за пазаруване",
      rating: 4.2,
      reviews: 15,
      originalPrice: "15.99",
      discount: "-22%",
      salePrice: "12.49",
      image: "/placeholder.svg?height=200&width=200",
    },
  ]

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % Math.max(1, deals.length - 3))
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + Math.max(1, deals.length - 3)) % Math.max(1, deals.length - 3))
  }

  return (
    <section className="bg-blue-600 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-8">
          {/* Left side - Deal banner and countdown */}
          <div className="flex-shrink-0">
            <div className="relative">
              {/* Yellow banner */}
              <div className="bg-yellow-400 px-8 py-6 rounded-lg relative overflow-hidden">
                <div className="relative z-10">
                  <h2 className="text-red-600 text-3xl font-black mb-2">Deal на</h2>
                  <h2 className="text-red-600 text-3xl font-black mb-4">Деня!</h2>
                </div>
                {/* Red accent */}
                <div className="absolute -right-4 -bottom-2 w-16 h-16 bg-red-600 transform rotate-45"></div>
              </div>

              {/* Countdown timer */}
              <div className="mt-4 flex gap-2">
                <div className="bg-gray-900 text-white px-3 py-2 rounded text-center min-w-[60px]">
                  <div className="text-lg font-bold">{timeLeft.hours}</div>
                  <div className="text-xs">час.</div>
                </div>
                <div className="bg-gray-900 text-white px-3 py-2 rounded text-center min-w-[60px]">
                  <div className="text-lg font-bold">{timeLeft.minutes}</div>
                  <div className="text-xs">мин.</div>
                </div>
                <div className="bg-gray-900 text-white px-3 py-2 rounded text-center min-w-[60px]">
                  <div className="text-lg font-bold">{timeLeft.seconds}</div>
                  <div className="text-xs">сек.</div>
                </div>
              </div>

              <button className="mt-4 text-yellow-300 underline text-sm font-bold hover:text-yellow-100">
                Всички оферти
              </button>
            </div>
          </div>

          {/* Right side - Product carousel */}
          <div className="flex-1 relative">
            <div className="flex items-center gap-4">
              {/* Previous button */}
              <button
                onClick={prevSlide}
                className="p-2 bg-white/20 hover:bg-green-500 rounded-full transition-colors duration-200 flex-shrink-0"
              >
                <ChevronLeft className="w-6 h-6 text-white" />
              </button>

              {/* Products container */}
              <div className="flex-1 overflow-hidden">
                <div
                  className="flex gap-4 transition-transform duration-300 ease-in-out"
                  style={{ transform: `translateX(-${currentIndex * (100 / 4)}%)` }}
                >
                  {deals.map((deal) => (
                    <div key={deal.id} className="bg-white rounded-lg p-4 flex-shrink-0 w-64 shadow-lg">
                      {/* Product image */}
                      <div className="aspect-square mb-3 bg-gray-100 rounded-lg overflow-hidden">
                        <img
                          src={deal.image || "/placeholder.svg"}
                          alt={deal.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Rating */}
                      <div className="flex items-center gap-1 mb-2">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-bold">{deal.rating}/5</span>
                        <span className="text-sm text-gray-600">({deal.reviews})</span>
                      </div>

                      {/* Product name */}
                      <h3 className="text-sm font-bold mb-3 line-clamp-2 h-10">{deal.name}</h3>

                      {/* Pricing */}
                      <div className="space-y-1">
                        <div className="text-xs text-gray-500">UVP: {deal.originalPrice}</div>
                        <div className="flex items-center gap-2">
                          <span className="bg-red-600 text-white px-2 py-1 rounded text-xs font-bold">
                            {deal.discount}
                          </span>
                        </div>
                        <div className="text-2xl font-black text-red-600">{deal.salePrice}*</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Next button */}
              <button
                onClick={nextSlide}
                className="p-2 bg-white/20 hover:bg-green-500 rounded-full transition-colors duration-200 flex-shrink-0"
              >
                <ChevronRight className="w-6 h-6 text-white" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
