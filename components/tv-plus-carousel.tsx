"use client"

import type React from "react"
import { useState, useRef, useCallback, useLayoutEffect } from "react"
import Image from "next/image"
import { useTheme } from "@/components/theme-provider"
import type { TvShow } from "@/lib/types"

export default function TvPlusCarousel({ shows }: { shows: TvShow[] }) {
  const [activeSlide, setActiveSlide] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [startX, setStartX] = useState(0)
  const [scrollLeft, setScrollLeft] = useState(0)
  const carouselRef = useRef<HTMLDivElement>(null)
  const { theme } = useTheme()
  const isDarkMode = theme === "dark"

  const handleDotClick = useCallback((index: number) => {
    setActiveSlide(index)

    if (carouselRef.current) {
      const slideWidth = carouselRef.current.offsetWidth * 0.7
      const scrollPosition = index * slideWidth
      carouselRef.current.scrollTo({
        left: scrollPosition,
        behavior: "smooth",
      })
    }
  }, [])

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsDragging(true)
    setStartX(e.pageX - (carouselRef.current?.offsetLeft || 0))
    setScrollLeft(carouselRef.current?.scrollLeft || 0)
  }

  const handleMouseUp = useCallback(() => {
    setIsDragging(false)
    if (carouselRef.current) {
      const slideWidth = carouselRef.current.offsetWidth * 0.7
      const newIndex = Math.round(carouselRef.current.scrollLeft / slideWidth)
      const validIndex = Math.max(0, Math.min(newIndex, shows.length - 1))

      if (validIndex !== activeSlide) {
        setActiveSlide(validIndex)
      }

      carouselRef.current.scrollTo({
        left: slideWidth * validIndex,
        behavior: "smooth",
      })
    }
  }, [activeSlide, shows.length])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return
    e.preventDefault()
    const x = e.pageX - (carouselRef.current?.offsetLeft || 0)
    const walk = (x - startX) * 2.5
    if (carouselRef.current) {
      carouselRef.current.scrollLeft = scrollLeft - walk
    }
  }

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    setIsDragging(true)
    setStartX(e.touches[0].pageX - (carouselRef.current?.offsetLeft || 0))
    setScrollLeft(carouselRef.current?.scrollLeft || 0)
  }

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isDragging) return
    const x = e.touches[0].pageX - (carouselRef.current?.offsetLeft || 0)
    const walk = (x - startX) * 2.5
    if (carouselRef.current) {
      carouselRef.current.scrollLeft = scrollLeft - walk
    }
  }

  const handleScroll = useCallback(() => {
    if (carouselRef.current && !isDragging) {
      const scrollPosition = carouselRef.current.scrollLeft
      const slideWidth = carouselRef.current.offsetWidth * 0.7
      const newIndex = Math.round(scrollPosition / slideWidth)
      const validIndex = Math.max(0, Math.min(newIndex, shows.length - 1))

      if (validIndex !== activeSlide && validIndex >= 0 && validIndex < shows.length) {
        setActiveSlide(validIndex)
      }
    }
  }, [activeSlide, isDragging, shows.length])

  useLayoutEffect(() => {
    if (carouselRef.current) {
      setTimeout(() => {
        const slideWidth = carouselRef.current.offsetWidth * 0.7
        carouselRef.current.scrollLeft = 0
      }, 100)
    }
  }, [])

  return (
    <div className="w-full bg-white dark:bg-black overflow-hidden pb-24">
      <div className="relative">
        <div
          ref={carouselRef}
          className="flex overflow-x-scroll scrollbar-hide transition-all duration-700 h-[510px] md:h-[650px]"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            scrollSnapType: "x mandatory",
          }}
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onMouseMove={handleMouseMove}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleMouseUp}
          onTouchMove={handleTouchMove}
          onScroll={handleScroll}
        >
          {shows.map((show, index) => {
            const isActive = activeSlide === index
            const isAdjacent = Math.abs(activeSlide - index) === 1

            return (
              <div
                key={show.id}
                className="min-w-[85%] sm:min-w-[85%] md:min-w-[80%] lg:min-w-[70%] flex-shrink-0 px-1"
                style={{
                  scrollSnapAlign: "center",
                  transition: "all 700ms cubic-bezier(0.25, 0.1, 0.25, 1.0)",
                  zIndex: isActive ? 10 : isAdjacent ? 5 : 1,
                }}
              >
                <div className="relative h-full w-full overflow-hidden">
                  <div
                    className="absolute inset-0 transition-transform duration-1000 ease-out"
                    style={{
                      transform: `translateX(${(activeSlide - index) * 3}px)`,
                    }}
                  >
                    <Image
                      src={show.image || "/placeholder.svg"}
                      alt={show.title}
                      fill
                      className="object-cover"
                      priority={isActive || isAdjacent}
                    />
                  </div>

                  <div
                    className="absolute bottom-0 left-0 right-0 p-10 flex items-end"
                    style={{
                      opacity: isActive ? 1 : 0,
                      transform: `translateY(${isActive ? 0 : "20px"})`,
                      transition: "all 500ms ease-out",
                      transitionDelay: isActive ? "300ms" : "0ms",
                    }}
                  >
                    <div className="max-w-4xl mx-auto text-center">
                      <a
                        href={show.button_link || "#"}
                        className="inline-block bg-white text-black px-6 py-3 rounded-full font-medium hover:bg-gray-100 transition-colors duration-200"
                      >
                        {show.button_text || "Buy now"}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
        <div className="absolute -bottom-8 left-0 right-0 flex flex-col items-center gap-3 z-20">
          <div className="flex justify-center gap-4">
            {shows.map((_, index) => (
              <button
                key={index}
                onClick={() => handleDotClick(index)}
                className={`relative transition-all duration-300 group`}
                aria-label={`Go to slide ${index + 1}`}
              >
                <span
                  className={`block h-2.5 rounded-full transition-all duration-300 ${
                    index === activeSlide
                      ? `${isDarkMode ? "bg-white" : "bg-black"} w-5`
                      : `${isDarkMode ? "bg-white/30" : "bg-black/30"} w-2.5 group-hover:${isDarkMode ? "bg-white/60" : "bg-black/60"}`
                  }`}
                ></span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
