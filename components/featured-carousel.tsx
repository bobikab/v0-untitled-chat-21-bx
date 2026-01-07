"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const featuredShows = [
  {
    id: 1,
    title: "KNIFE EDGE",
    subtitle: "CHASING MICHELIN STARS",
    category: "Documentary",
    description: "Obsession is the main ingredient.",
    image: "/professional-kitchen-with-chefs-cooking-michelin-s.jpg",
  },
  {
    id: 2,
    title: "THE LOST",
    subtitle: "EXPEDITION",
    category: "Drama",
    description: "Some journeys change everything.",
    image: "/thriller-dark-atmospheric-person-in-shadows.jpg",
  },
  {
    id: 3,
    title: "CITY LIGHTS",
    subtitle: "AFTER DARK",
    category: "Thriller",
    description: "The city never sleeps, and neither do its secrets.",
    image: "/mystery-drama-dark-moody.jpg",
  },
]

const thumbnailShows = [
  { id: 1, image: "/political-documentary-capitol-building.jpg", title: "DEAF PRESIDENT NOW!" },
  { id: 2, image: "/thriller-person-in-dark-dramatic-lighting.jpg", title: "THE LOST BUS" },
  { id: 3, image: "/crime-thriller-intense-action.jpg", title: "MURDER" },
  { id: 4, image: "/sports-team-comedy-group-photo.jpg", title: "TED LASSO" },
]

export default function FeaturedCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % featuredShows.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + featuredShows.length) % featuredShows.length)
  }

  const currentShow = featuredShows[currentIndex]

  return (
    <section className="w-full bg-black text-white py-12 px-6">
      <div className="max-w-[1400px] mx-auto">
        {/* Main Carousel */}
        <div className="relative mb-8">
          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-black/50 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-black/70 transition-all"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-black/50 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-black/70 transition-all"
            aria-label="Next slide"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>

          {/* Carousel Container */}
          <div className="relative w-full h-[500px] md:h-[600px] rounded-2xl overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0">
              <img
                src={currentShow.image || "/placeholder.svg"}
                alt={currentShow.title}
                className="w-full h-full object-cover transition-opacity duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
            </div>

            {/* Content Overlay */}
            <div className="absolute inset-0 flex flex-col justify-end p-12 md:p-16">
              <div className="max-w-3xl">
                <p className="text-sm md:text-base text-gray-300 mb-4">New Release</p>
                <h2 className="text-5xl md:text-7xl font-bold mb-2 tracking-wider">{currentShow.title}</h2>
                <p className="text-xl md:text-2xl font-medium mb-6 tracking-wide">{currentShow.subtitle}</p>
                <p className="text-lg md:text-xl text-gray-200 mb-8">
                  <span className="font-semibold">{currentShow.category}</span> · {currentShow.description}
                </p>
                <Button className="bg-white text-black hover:bg-gray-100 rounded-full px-8 py-6 text-base font-medium inline-flex items-center gap-2">
                  Stream now
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Thumbnail Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {thumbnailShows.map((show) => (
            <div key={show.id} className="relative aspect-video rounded-lg overflow-hidden cursor-pointer group">
              <img
                src={show.image || "/placeholder.svg"}
                alt={show.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="black">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
