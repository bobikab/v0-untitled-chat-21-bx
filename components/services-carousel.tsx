"use client"

import type React from "react"
import { useState } from "react"
import Image from "next/image"
import { useTheme } from "@/components/theme-provider"
import { useMobile } from "@/hooks/use-mobile"
import type { Service } from "@/lib/types"

export default function ServicesCarousel({ services }: { services: Service[] }) {
  const [isDragging, setIsDragging] = useState(false)
  const [startX, setStartX] = useState(0)
  const [scrollLeft, setScrollLeft] = useState(0)
  const [touchStartX, setTouchStartX] = useState(0)
  const [touchEndX, setTouchEndX] = useState(0)

  const { theme } = useTheme()
  const isDarkMode = theme === "dark"
  const isMobile = useMobile()

  // Handle mouse/touch events for dragging
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsDragging(true)
    const carouselElement = e.currentTarget
    setStartX(e.pageX - (carouselElement?.offsetLeft || 0))
    setScrollLeft(carouselElement?.scrollLeft || 0)
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return
    e.preventDefault()
    const carouselElement = e.currentTarget
    const x = e.pageX - (carouselElement?.offsetLeft || 0)
    const walk = (x - startX) * 2.5
    carouselElement.scrollLeft = scrollLeft - walk
  }

  // Handle touch events
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    setIsDragging(true)
    setTouchStartX(e.touches[0].clientX)
    const carouselElement = e.currentTarget
    setStartX(e.touches[0].pageX - (carouselElement?.offsetLeft || 0))
    setScrollLeft(carouselElement?.scrollLeft || 0)
  }

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isDragging) return
    const carouselElement = e.currentTarget
    const x = e.touches[0].pageX - (carouselElement?.offsetLeft || 0)
    const walk = (x - startX) * 2.5
    setTouchEndX(e.touches[0].clientX)
    carouselElement.scrollLeft = scrollLeft - walk
  }

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    setIsDragging(false)

    // Handle swipe
    const swipeDistance = touchStartX - touchEndX
    const threshold = 50

    if (Math.abs(swipeDistance) > threshold) {
      const carouselElement = e.currentTarget
      const slideWidth = isMobile ? carouselElement.offsetWidth * 0.75 : carouselElement.offsetWidth * 0.28

      const targetScroll = carouselElement.scrollLeft + (swipeDistance > 0 ? slideWidth : -slideWidth)
      carouselElement.scrollTo({
        left: targetScroll,
        behavior: "smooth",
      })
    }
  }

  return (
    <div className="w-full bg-white dark:bg-black overflow-hidden pb-8 -mt-8">
      <div className="w-full mx-auto relative">
        <div className="relative">
          <div
            className="flex overflow-x-scroll scrollbar-hide transition-all duration-700"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              scrollSnapType: "x mandatory",
              paddingLeft: isMobile ? "16px" : "32px",
              paddingRight: isMobile ? "16px" : "32px",
            }}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onMouseMove={handleMouseMove}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onTouchMove={handleTouchMove}
          >
            {services.map((service, index) => {
              return (
                <div
                  key={service.id}
                  className={`flex-shrink-0 transition-all duration-500 ease-out px-2 ${
                    isMobile ? "min-w-[75%]" : "min-w-[28%]"
                  }`}
                  style={{
                    scrollSnapAlign: "start",
                    opacity: 1,
                    transform: "scale(1)",
                  }}
                >
                  <div
                    className={`relative overflow-hidden ${
                      isMobile ? "h-[150px]" : "h-[190px]"
                    } w-full transition-all duration-500`}
                    style={{
                      backgroundColor: service.backgroundColor,
                      color: service.textColor,
                    }}
                  >
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Image
                        src={service.image || "/placeholder.svg"}
                        alt={service.title}
                        fill
                        className="object-cover object-center transition-transform duration-700 ease-out"
                        style={{
                          transform: "scale(1)",
                        }}
                        priority={index < 5}
                      />
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col items-start">
                      <h3 className={`${isMobile ? "text-xl" : "text-lg"} font-medium`}>{service.title}</h3>
                      {service.subtitle && (
                        <p className={`${isMobile ? "text-base" : "text-sm"} opacity-90 mt-1`}>{service.subtitle}</p>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
