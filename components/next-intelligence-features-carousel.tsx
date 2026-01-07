"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function NextIntelligenceFeaturesCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      id: 1,
      title: "Live Translation",
      image: "/translation-messages-interface.jpg",
      alt: "Messages app showing live translation from Spanish to English",
    },
    {
      id: 2,
      title: "Writing Tools",
      image: "/writing-tools-menu-interface.jpg",
      alt: "Writing tools menu with various options",
    },
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <section className="py-20 px-4 bg-[#f5f5f7]">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex items-start justify-between mb-12">
          <h2 className="text-4xl md:text-5xl font-semibold max-w-4xl leading-tight">
            Explore new features for communication, writing, and focus.
          </h2>
          <div className="flex gap-3">
            <Button
              variant="outline"
              size="icon"
              onClick={prevSlide}
              className="rounded-full w-12 h-12 bg-white hover:bg-gray-100 border-gray-300"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={nextSlide}
              className="rounded-full w-12 h-12 bg-white hover:bg-gray-100 border-gray-300"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>

        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {slides.map((slide) => (
              <div key={slide.id} className="min-w-full px-2">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white rounded-3xl p-8 shadow-sm">
                    <img
                      src={slide.image || "/placeholder.svg"}
                      alt={slide.alt}
                      className="w-full h-auto rounded-2xl"
                    />
                  </div>
                  <div className="bg-white rounded-3xl p-8 shadow-sm">
                    <img
                      src="/writing-tools-menu-interface.jpg"
                      alt="Writing tools menu"
                      className="w-full h-auto rounded-2xl"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
