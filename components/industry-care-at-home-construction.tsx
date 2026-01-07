"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function IndustryCareAtHomeConstruction() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Slide%2016_9%20-%204-t8dqdGCyXUaAdZajp9Q1PLnHpRUUXW.png",
      alt: "Care at home",
    },
    {
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Slide%2016_9%20-%204-t8dqdGCyXUaAdZajp9Q1PLnHpRUUXW.png",
      alt: "Care at home",
    },
    {
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Slide%2016_9%20-%204-t8dqdGCyXUaAdZajp9Q1PLnHpRUUXW.png",
      alt: "Care at home",
    },
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <section className="py-16 px-4 bg-white">
      <div className="container mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="relative aspect-[16/10] rounded-lg overflow-hidden shadow-2xl">
              <Image
                src={slides[currentSlide].image || "/placeholder.svg"}
                alt={slides[currentSlide].alt}
                fill
                className="object-cover"
              />
            </div>
            <div className="flex justify-center gap-2 mt-6">
              <Button onClick={prevSlide} variant="outline" size="icon" className="rounded-full bg-transparent">
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <div className="flex items-center gap-2">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      currentSlide === index ? "bg-[#0A0A3F] w-8" : "bg-gray-300"
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
              <Button onClick={nextSlide} variant="outline" size="icon" className="rounded-full bg-transparent">
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#0A0A3F]">Care at home</h2>
            <p className="text-lg text-gray-700 mb-4">
              Healthcare at home has become an increasingly popular option for patients who want to recover in familiar
              surroundings. Managing schedules, patient data, and ensuring the safety of both staff and patients become
              key challenges in the home care space.
            </p>
            <p className="text-lg text-gray-700">
              Our home care customers use FileInvite to streamline patient onboarding, document collection, and ensure
              that all necessary information is securely collected from both patients and care providers.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
