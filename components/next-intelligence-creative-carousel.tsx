"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

const creativeFeatures = [
  {
    id: 1,
    image: "/image-wand-family-photo-editing.jpg",
    alt: "iPhone showing Image Wand editing a family photo with magical elements",
  },
  {
    id: 2,
    image: "/genmoji-stork-creation.jpg",
    alt: "Genmoji creation interface showing a stork carrying a baby",
  },
]

export function NextIntelligenceCreativeCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? creativeFeatures.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === creativeFeatures.length - 1 ? 0 : prev + 1))
  }

  return (
    <section className="py-20 px-4 bg-[#f5f5f7]">
      <div className="max-w-7xl mx-auto">
        {/* Header with navigation */}
        <div className="flex justify-between items-start mb-12">
          <h2 className="text-4xl md:text-5xl font-semibold max-w-4xl leading-tight">
            Create expressive images, unique Genmoji, and custom memory movies.
          </h2>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={handlePrevious}
              className="rounded-full bg-white hover:bg-gray-100"
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleNext}
              className="rounded-full bg-white hover:bg-gray-100"
            >
              <ChevronRight className="h-6 w-6" />
            </Button>
          </div>
        </div>

        {/* Carousel content */}
        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {creativeFeatures.map((feature) => (
              <div key={feature.id} className="min-w-full px-2">
                <div className="bg-white rounded-3xl p-8 shadow-sm">
                  <Image
                    src={feature.image || "/placeholder.svg"}
                    alt={feature.alt}
                    width={1200}
                    height={700}
                    className="w-full h-auto rounded-2xl"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
