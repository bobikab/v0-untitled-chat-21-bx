"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

const newsItems = [
  {
    id: 1,
    category: "NEXT STATEMENT",
    title: "The Digital Markets Act's impacts on EU users",
    date: "September 24, 2025",
    image: "/next-logo-black.svg",
    imageAlt: "NeXT logo",
    imageType: "logo",
  },
  {
    id: 2,
    category: "UPDATE",
    title: "NeXT Sports adds widgets and expands to eight new countries",
    date: "September 16, 2025",
    image: "/multiple-devices-with-apps.jpg",
    imageAlt: "Multiple NeXT devices showing various apps",
    imageType: "devices",
  },
  {
    id: 3,
    category: "UPDATE",
    title: "NeXT Sports serves up tennis in time for Wimbledon",
    date: "June 25, 2025",
    image: "/iphone-sports-tennis-match.jpg",
    imageAlt: "iPhone showing NeXT Sports tennis match",
    imageType: "device",
  },
]

export function AppsNewsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : newsItems.length - 1))
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev < newsItems.length - 1 ? prev + 1 : 0))
  }

  return (
    <section className="py-20 px-6 bg-[#f5f5f7]">
      <div className="max-w-[1400px] mx-auto">
        <h2 className="text-5xl md:text-6xl font-semibold mb-16">News about apps by NeXT.</h2>

        <div className="relative">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out gap-6"
              style={{ transform: `translateX(-${currentIndex * 33.33}%)` }}
            >
              {newsItems.map((item) => (
                <div
                  key={item.id}
                  className="min-w-[calc(33.33%-16px)] bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="aspect-[4/3] bg-[#f5f5f7] flex items-center justify-center p-12">
                    {item.imageType === "logo" ? (
                      <div className="w-32 h-32 bg-black rounded-3xl flex items-center justify-center">
                        <svg className="w-20 h-20 text-white" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                        </svg>
                      </div>
                    ) : (
                      <Image
                        src={item.image || "/placeholder.svg"}
                        alt={item.imageAlt}
                        width={600}
                        height={450}
                        className="w-full h-full object-contain"
                      />
                    )}
                  </div>
                  <div className="p-8">
                    <p className="text-sm font-medium text-gray-500 mb-3">{item.category}</p>
                    <h3 className="text-2xl font-semibold mb-4 leading-tight">{item.title}</h3>
                    <p className="text-gray-500">{item.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={handlePrevious}
              className="rounded-full w-12 h-12 border-gray-300 hover:bg-gray-100 bg-transparent"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={handleNext}
              className="rounded-full w-12 h-12 border-gray-300 hover:bg-gray-100 bg-transparent"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
