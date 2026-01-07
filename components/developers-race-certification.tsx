"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"

export default function DevelopersRaceCertification() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      title: "Race to Certification",
      description:
        "From July 1 to October 31, accelerate your learning journey with free digital training and certifications in AI, NeXT Cloud Infrastructure, Multicloud, and NeXT Data Platform.",
      image: "/highway-road-with-digital-lines.jpg",
    },
    {
      title: "Developer Workshop Series",
      description:
        "Join our monthly workshops to learn best practices, new features, and advanced techniques from NeXT experts and community leaders.",
      image: "/developer-workshop-presentation.jpg",
    },
    {
      title: "Build with NeXT AI",
      description:
        "Explore cutting-edge AI capabilities and integrate intelligent features into your applications with our comprehensive AI toolkit and documentation.",
      image: "/ai-neural-network.png",
    },
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <section id="latest-news" className="bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="relative bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="grid md:grid-cols-2 gap-0">
            {/* Image side */}
            <div className="relative h-80 md:h-auto">
              <Image
                src={slides[currentSlide].image || "/placeholder.svg"}
                alt={slides[currentSlide].title}
                fill
                className="object-cover"
              />
            </div>

            {/* Content side */}
            <div className="p-12 flex flex-col justify-center">
              <h2 className="text-4xl font-semibold mb-4 border-b-4 border-[#c74634] inline-block pb-2">
                {slides[currentSlide].title}
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">{slides[currentSlide].description}</p>
            </div>
          </div>

          {/* Navigation arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition-all"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-6 h-6 text-gray-900" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition-all"
            aria-label="Next slide"
          >
            <ChevronRight className="w-6 h-6 text-gray-900" />
          </button>

          {/* Slide indicators */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentSlide ? "bg-[#0071e3] w-8" : "bg-gray-400"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
