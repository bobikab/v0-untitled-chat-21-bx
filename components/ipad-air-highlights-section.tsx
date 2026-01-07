"use client"

import Image from "next/image"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { useState } from "react"
import { Play, Pause } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export default function IpadAirHighlightsSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)

  const images = [
    { src: "/images/business-product-table.png", alt: "Управление на продукти с таблица" },
    { src: "/images/production-stats.png", alt: "Статистика на производството" },
    { src: "/images/order-management.png", alt: "Управление на поръчки" },
    { src: "/images/category-management.png", alt: "Управление на категории" },
  ]

  return (
    <section className="py-16 bg-gray-50 text-center w-full overflow-hidden">
      <h2 className="text-4xl font-bold mb-4">Основни функции.</h2>
      <p className="text-lg text-gray-700 mb-12 max-w-2xl mx-auto">
        Система за управление с код по поръчка. Всичко което ти трябва за онлайн магазин, производство, логистика и
        складови операции.
      </p>
      <div className="w-full">
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
          onSelect={(api) => {
            if (api) {
              setActiveIndex(api.selectedScrollSnap())
            }
          }}
        >
          <CarouselContent className="-ml-4">
            {images.map((image, index) => (
              <CarouselItem
                key={index}
                className="pl-4 basis-[calc(100%-16px)] sm:basis-[calc(50%-16px)] lg:basis-[calc(33.33%-16px)] xl:basis-[calc(25%-16px)]"
              >
                <div className="p-6 bg-white rounded-xl shadow-md flex items-center justify-center h-full">
                  <Image
                    src={image.src || "/placeholder.svg"}
                    alt={image.alt}
                    width={800}
                    height={600}
                    className="object-contain w-full h-auto"
                    priority={index === 0}
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2" />
          <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2" />
        </Carousel>
        <div className="mt-8 flex items-center justify-center space-x-4">
          <div className="flex space-x-2">
            {images.map((_, index) => (
              <button
                key={index}
                className={cn(
                  "w-2 h-2 rounded-full bg-gray-400 transition-all duration-200",
                  activeIndex === index ? "w-6 bg-gray-800" : "",
                )}
                onClick={() => {
                  setActiveIndex(index)
                }}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsPlaying(!isPlaying)}
            aria-label={isPlaying ? "Pause carousel" : "Play carousel"}
          >
            {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
          </Button>
        </div>
      </div>
    </section>
  )
}
