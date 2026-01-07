"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"

export default function DealsCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      id: 1,
      image: "/images/weekend-deals.webp",
      alt: "Уикенд оферти - до -50% отстъпка",
    },
    {
      id: 2,
      image: "/images/deals-banner.png",
      alt: "Супер сделки сряда-събота",
    },
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  return (
    <div className="w-full bg-white">
      {/* Main carousel container */}
      <div className="relative overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {slides.map((slide) => (
            <div key={slide.id} className="w-full flex-shrink-0">
              <div className="relative w-full h-[350px] md:h-[450px]">
                <Image
                  src={slide.image || "/placeholder.svg"}
                  alt={slide.alt}
                  fill
                  className="object-cover"
                  priority={slide.id === 1}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="relative py-4">
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 px-3 py-2 hover:bg-green-500 active:bg-green-500 transition-colors duration-200 group"
          aria-label="Предишна снимка"
        >
          <ChevronLeft
            className="w-10 h-10 text-black group-hover:text-white group-active:text-white"
            strokeWidth={1.5}
          />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 px-3 py-2 hover:bg-green-500 active:bg-green-500 transition-colors duration-200 group"
          aria-label="Следваща снимка"
        >
          <ChevronRight
            className="w-10 h-10 text-black group-hover:text-white group-active:text-white"
            strokeWidth={1.5}
          />
        </button>

        {/* Dots indicator centered */}
        <div className="flex justify-center space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-200 ${
                index === currentSlide ? "bg-red-600 scale-110" : "bg-gray-400 hover:bg-gray-500"
              }`}
              aria-label={`Отиди на слайд ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
