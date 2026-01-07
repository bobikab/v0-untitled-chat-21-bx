"use client"

import Image from "next/image"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { useState } from "react"
import { cn } from "@/lib/utils"

export default function IpadAirColorsSection() {
  const [activeIndex, setActiveIndex] = useState(0)

  const images = [
    { src: "/images/business-product-table.png", alt: "Управление на продукти" },
    { src: "/images/production-stats.png", alt: "Статистика на производството" },
    { src: "/images/order-management.png", alt: "Управление на поръчки" },
    { src: "/images/category-management.png", alt: "Управление на категории" },
  ]

  return (
    <section className="py-16 bg-gray-50 text-center w-full overflow-hidden">
      <h2 className="text-4xl font-bold mb-12">Модули на системата.</h2>
      <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">Всички инструменти в един интегриран интерфейс</p>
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
        <div className="mt-8 flex flex-col items-center">
          <div className="flex space-x-2">
            {images.map((_, index) => (
              <button
                key={index}
                className={cn(
                  "w-4 h-4 rounded-full border-2 border-gray-300 transition-all duration-200",
                  activeIndex === index ? "scale-125 border-blue-500 bg-blue-500" : "bg-gray-300",
                )}
                onClick={() => setActiveIndex(index)}
                aria-label={`Select module ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
