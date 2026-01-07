"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function IndustryHospitalCareConstruction() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Slide%2016_9%20-%204-t8dqdGCyXUaAdZajp9Q1PLnHpRUUXW.png",
      alt: "Hospital care management",
    },
    {
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Slide%2016_9%20-%204-t8dqdGCyXUaAdZajp9Q1PLnHpRUUXW.png",
      alt: "Hospital care management",
    },
    {
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Slide%2016_9%20-%204-t8dqdGCyXUaAdZajp9Q1PLnHpRUUXW.png",
      alt: "Hospital care management",
    },
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <section className="py-16 px-4 bg-[#F8F8FF]">
      <div className="container mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#0A0A3F]">Hospital care</h2>
            <p className="text-lg text-gray-700 mb-4">
              In the hospital space, we see medical practitioners juggling many requirements and challenges. Ease of
              use, patient management, and ensuring patient data is safe, are of paramount importance to our customers.
            </p>
            <p className="text-lg text-gray-700">
              We&apos;ve had the privilege of helping some of the world&apos;s leading hospitals including the Cleveland
              Clinic, UCSF, Mayo Clinic, Johns Hopkins and many more.
            </p>
          </div>
          <div className="relative">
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
        </div>
      </div>
    </section>
  )
}
