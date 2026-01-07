"use client"

import { useEffect, useState, useRef } from "react"
import StoreProductCard from "./store-product-card"
import type { Product } from "@/lib/types"

export default function HomepageProductsSection() {
  const [products, setProducts] = useState<Product[]>([])
  const [loadingProducts, setLoadingProducts] = useState(true)
  const [showRightArrow, setShowRightArrow] = useState(false)
  const [showLeftArrow, setShowLeftArrow] = useState(false)
  const [isAtEnd, setIsAtEnd] = useState(false)
  const [isAtStart, setIsAtStart] = useState(true)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)

  const carouselRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLDivElement>(null)

  // Fetch products
  useEffect(() => {
    const fetchProductsData = async () => {
      try {
        setLoadingProducts(true)
        const response = await fetch("/api/products?limit=20&random=true")
        const data = await response.json()
        if (response.ok && data.products) {
          setProducts(data.products)
        } else {
          console.error("Failed to fetch products:", data)
        }
      } catch (error) {
        console.error("Error fetching products:", error)
      } finally {
        setLoadingProducts(false)
      }
    }
    fetchProductsData()
  }, [])

  // Check scroll position
  const checkScrollPosition = () => {
    if (carouselRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current
      const newIsAtStart = scrollLeft <= 10
      setIsAtStart(newIsAtStart)
      const newIsAtEnd = scrollLeft + clientWidth >= scrollWidth - 10
      setIsAtEnd(newIsAtEnd)

      if (sectionRef.current && sectionRef.current.matches(":hover")) {
        setShowRightArrow(!newIsAtEnd)
        setShowLeftArrow(!newIsAtStart)
      }
    }
  }

  // Setup scroll listener
  useEffect(() => {
    if (carouselRef.current) {
      carouselRef.current.addEventListener("scroll", checkScrollPosition)
      checkScrollPosition()
    }

    return () => {
      if (carouselRef.current) {
        carouselRef.current.removeEventListener("scroll", checkScrollPosition)
      }
    }
  }, [])

  const handleSectionHover = (isHovering: boolean) => {
    if (isHovering) {
      setShowRightArrow(!isAtEnd)
      setShowLeftArrow(!isAtStart)
    } else {
      setShowRightArrow(false)
      setShowLeftArrow(false)
    }
  }

  const scrollRight = () => {
    if (carouselRef.current) {
      const scrollAmount = 400 + 16
      carouselRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" })
    }
  }

  const scrollLeft = () => {
    if (carouselRef.current) {
      const scrollAmount = 400 + 16
      carouselRef.current.scrollBy({ left: -scrollAmount, behavior: "smooth" })
    }
  }

  const handleViewDetails = (product: Product) => {
    setSelectedProduct(product)
    setIsLightboxOpen(true)
  }

  const padding = "0 max(80px, env(safe-area-inset-left))"

  return (
    <div
      ref={sectionRef}
      className="w-full pb-6 md:pb-8 relative"
      onMouseEnter={() => handleSectionHover(true)}
      onMouseLeave={() => handleSectionHover(false)}
    >
      <div
        style={{
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Helvetica Neue", Helvetica, Arial, sans-serif',
          width: "100%",
        }}
      >
        <div style={{ padding }}>
          <h2 className="text-2xl md:text-3xl font-semibold mb-0" style={{ fontWeight: 600 }}>
            Най-новото.{" "}
            <span className="text-[#6e6e73] font-normal text-xl md:text-3xl" style={{ fontWeight: 400 }}>
              Разгледайте какво е ново, точно сега.
            </span>
          </h2>
        </div>

        {/* Product Cards Container */}
        <div
          ref={carouselRef}
          className="flex gap-3 md:gap-4 overflow-x-auto pb-3 md:pb-4 -mt-2 md:-mt-16 scroll-smooth"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            padding: padding.replace("0 ", ""),
            width: "100%",
          }}
        >
          <style jsx>{`
            div::-webkit-scrollbar {
              display: none;
            }
          `}</style>
          {loadingProducts ? (
            <div className="w-full flex justify-center items-center py-20">
              <p className="text-gray-500">Loading products...</p>
            </div>
          ) : products.length > 0 ? (
            products
              .slice(0, 10)
              .map((product, index) => (
                <StoreProductCard
                  key={product.id || index}
                  product={product}
                  index={index}
                  onViewDetails={handleViewDetails}
                />
              ))
          ) : (
            <div className="w-full flex justify-center items-center py-20">
              <p className="text-gray-500">No products available</p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation Arrows */}
      {showLeftArrow && !isAtStart && (
        <button
          onClick={scrollLeft}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-3 shadow-lg z-30 transition-all duration-200"
          style={{ backdropFilter: "blur(10px)" }}
          aria-label="Scroll left"
        >
          <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      )}

      {showRightArrow && !isAtEnd && (
        <button
          onClick={scrollRight}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-3 shadow-lg z-30 transition-all duration-200"
          style={{ backdropFilter: "blur(10px)" }}
          aria-label="Scroll right"
        >
          <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      )}
    </div>
  )
}
