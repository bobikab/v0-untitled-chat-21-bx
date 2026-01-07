"use client"

import type React from "react"
import ProductReviews from "@/components/product-reviews"
import RelatedItemsViewed from "@/components/related-items-viewed"
import InspiredByBrowsing from "@/components/inspired-by-browsing"
import FrequentlyBoughtTogether from "@/components/frequently-bought-together"
import CompareSimilarItems from "@/components/compare-similar-items"
import CustomersAlsoBought from "@/components/customers-also-bought"
import WarrantyProtectionSection from "./warranty-protection-section"
import Link from "next/link"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Truck, ChevronDown, ChevronUp, X, ShoppingCart, ArrowUp } from "lucide-react"
import { useCart } from "@/contexts/cart-context"
import type { ProductDetail } from "@/lib/types"

interface ProductClientPageAltProps {
  product: ProductDetail
}

export default function ProductClientPageAlt({ product }: ProductClientPageAltProps) {
  const router = useRouter()
  const { addItem } = useCart()

  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [selectedOptions, setSelectedOptions] = useState<{ [key: string]: string }>({})
  const [expandedSections, setExpandedSections] = useState<{ [key: string]: boolean }>({
    specs: true,
    manufacturer: true,
  })
  const [touchStart, setTouchStart] = useState<number | null>(null)
  const [touchEnd, setTouchEnd] = useState<number | null>(null)
  const [showSaveModal, setShowSaveModal] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [savedItemsCount, setSavedItemsCount] = useState(0)
  const [isCreatingNewList, setIsCreatingNewList] = useState(false)
  const [newListName, setNewListName] = useState("")
  const [showTbiBankModal, setShowTbiBankModal] = useState(false)
  const [showStickyBar, setShowStickyBar] = useState(false)
  const [recommendationIndex, setRecommendationIndex] = useState(0)

  const minSwipeDistance = 50

  useEffect(() => {
    // Set the CSS variable to hide the country selector
    document.documentElement.style.setProperty("--country-selector-height", "0px")
    // Find the country selector element and completely remove it
    const selectorElement = document.querySelector("[data-country-selector]")
    if (selectorElement) {
      ;(selectorElement as HTMLElement).style.display = "none"
      ;(selectorElement as HTMLElement).style.height = "0"
    }

    // Add custom style for navbar on this page only
    const navElement = document.querySelector("nav")
    if (navElement) {
      ;(navElement as HTMLElement).style.backgroundColor = "#fbfbfd"
      // Make navbar non-sticky by changing position from fixed to relative
      ;(navElement as HTMLElement).style.position = "relative"
      ;(navElement as HTMLElement).style.top = "0"
      ;(navElement as HTMLElement).style.marginTop = "0"
    }

    // Remove any potential top margin/padding from the body and html
    document.body.style.marginTop = "0"
    document.body.style.paddingTop = "0"
    document.documentElement.style.marginTop = "0"
    document.documentElement.style.paddingTop = "0"

    return () => {
      // Cleanup on unmount
      document.documentElement.style.removeProperty("--country-selector-height")
      if (navElement) {
        ;(navElement as HTMLElement).style.backgroundColor = ""
        ;(navElement as HTMLElement).style.position = ""
        ;(navElement as HTMLElement).style.top = ""
        ;(navElement as HTMLElement).style.marginTop = ""
      }
      document.body.style.marginTop = ""
      document.body.style.paddingTop = ""
      document.documentElement.style.marginTop = ""
      document.documentElement.style.paddingTop = ""
    }
  }, [])

  useEffect(() => {
    const initialOptions: { [key: string]: string } = {}
    product.parameters.forEach((param) => {
      if (param.options.length > 0) {
        initialOptions[param.name] = param.options[0].value
      }
    })
    setSelectedOptions(initialOptions)

    checkAuthStatus()
  }, [product])

  useEffect(() => {
    if (showTbiBankModal) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [showTbiBankModal])

  useEffect(() => {
    const handleScroll = () => {
      setShowStickyBar(window.scrollY > 400)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const checkAuthStatus = async () => {
    try {
      const response = await fetch("/api/auth/session")
      if (response.ok) {
        const data = await response.json()
        setIsLoggedIn(!!data.user)

        if (data.user) {
          const favResponse = await fetch("/api/favorites")
          if (favResponse.ok) {
            const favData = await favResponse.json()
            setSavedItemsCount(favData.favorites?.length || 0)
          }
        }
      }
    } catch (error) {
      console.error("Error checking auth status:", error)
    }
  }

  const handleSaveForLater = () => {
    if (!isLoggedIn) {
      router.push("/saves")
    } else {
      setShowSaveModal(true)
      setIsCreatingNewList(false)
      setNewListName("")
    }
  }

  const handleConfirmSave = async () => {
    try {
      const response = await fetch("/api/favorites", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          product_id: product.id,
          list_name: isCreatingNewList ? newListName : undefined,
        }),
      })

      if (response.ok) {
        setSavedItemsCount((prev) => prev + 1)
        setShowSaveModal(false)
        setIsCreatingNewList(false)
        setNewListName("")
      }
    } catch (error) {
      console.error("Error saving item:", error)
    }
  }

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null)
    setTouchStart(e.targetTouches[0].clientX)
  }

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX)
  }

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return

    const distance = touchStart - touchEnd
    const isLeftSwipe = distance > minSwipeDistance
    const isRightSwipe = distance < -minSwipeDistance

    if (isLeftSwipe && currentImageIndex < product.image_urls.length - 1) {
      setCurrentImageIndex((prev) => prev + 1)
    }
    if (isRightSwipe && currentImageIndex > 0) {
      setCurrentImageIndex((prev) => prev - 1)
    }
  }

  const handleParameterChange = (parameterName: string, optionValue: string) => {
    setSelectedOptions((prev) => ({
      ...prev,
      [parameterName]: optionValue,
    }))
  }

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.final_price,
      currency: product.currency || "BGN",
      image_url: product.image_urls[0] || "/placeholder.svg",
      selectedOptions: selectedOptions,
    })
  }

  const handlePayNow = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.final_price,
      currency: product.currency || "BGN",
      image_url: product.image_urls[0] || "/placeholder.svg",
      selectedOptions: selectedOptions,
    })
    router.push("/checkout")
  }

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  const categoryName = product.categories && product.categories.length > 0 ? product.categories[0].name : "Accessories"

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <div className="min-h-screen bg-white">
      {showStickyBar && (
        <div className="fixed top-0 left-0 right-0 bg-white z-50 border-b border-[#d2d2d7] shadow-md">
          <div className="max-w-[1800px] 2xl:max-w-[2000px] mx-auto px-4 md:px-6 py-2.5 md:py-3 flex items-center justify-between gap-3 md:gap-4">
            {/* Product image */}
            <div className="w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 flex-shrink-0 bg-[#f5f5f7] rounded-lg overflow-hidden p-1">
              <img
                src={product.image_urls[0] || "/placeholder.svg"}
                alt={product.name}
                className="w-full h-full object-contain"
                onError={(e) => {
                  const target = e.target as HTMLImageElement
                  target.src = "/placeholder.svg?height=100&width=100"
                }}
              />
            </div>

            {/* Product title - truncated on mobile */}
            <div className="flex-1 min-w-0">
              <h2 className="text-xs sm:text-sm md:text-base lg:text-lg font-medium text-[#1d1d1f] line-clamp-2 md:line-clamp-1">
                {product.name}
              </h2>
            </div>

            {/* Price and button */}
            <div className="flex items-center gap-2 md:gap-3 lg:gap-4 flex-shrink-0">
              <div className="text-right">
                <p className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold text-[#1d1d1f] whitespace-nowrap">
                  {product.final_price} лв.
                </p>
                <p className="text-[10px] sm:text-xs md:text-sm text-[#86868b] whitespace-nowrap">
                  {(Number.parseFloat(product.final_price) / 1.956).toFixed(2)} €
                </p>
              </div>
              <button
                onClick={handlePayNow}
                className="bg-[#db232a] hover:bg-[#c11f26] text-white font-medium py-2 md:py-2.5 lg:py-3 px-4 md:px-6 lg:px-8 rounded-full transition-colors text-xs sm:text-sm md:text-base whitespace-nowrap"
              >
                КУПИ
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="border-b border-[#d2d2d7]">
        <div className="max-w-[1800px] 2xl:max-w-[2000px] mx-auto px-4 md:px-6 py-3 md:py-4 flex items-center justify-between">
          <h2 className="text-xl md:text-2xl font-semibold text-[#1d1d1f]">{categoryName}</h2>
          <button className="text-xs md:text-sm text-[#0071e3] hover:underline flex items-center gap-1">
            <ChevronDown size={14} className="rotate-[-90deg] sr-only" />
          </button>
        </div>
      </div>

      <div className="bg-[#f5f5f7] border-b border-[#d2d2d7]">
        <div className="max-w-[1800px] 2xl:max-w-[2000px] mx-auto px-4 md:px-6 py-3 md:py-4">
          <p className="text-xs md:text-sm text-[#1d1d1f] text-center leading-relaxed">
            Платете за вашите нови продукти на NeXT на части, без лихва с TBI Bank.* Просто изберете месечни вноски с
            TBI Bank, когато плащате в NeXT.{" "}
            <button onClick={() => setShowTbiBankModal(true)} className="text-[#0071e3] hover:underline">
              Научете повече ›
            </button>
          </p>
        </div>
      </div>

      <div className="max-w-[1800px] 2xl:max-w-[2000px] mx-auto px-4 md:px-6 py-6 md:py-8">
        <div className="lg:grid lg:grid-cols-[45%_30%_25%] lg:gap-6 xl:gap-8">
          {/* Mobile view for product title and price */}
          <div className="lg:hidden mb-6">
            <p className="text-xs text-[#d2691e] font-semibold mb-2">New</p>
            <h1 className="text-3xl font-semibold text-[#1d1d1f] mb-4">{product.name}</h1>
            <div className="flex flex-col gap-1 mb-3">
              <p className="text-2xl font-semibold text-[#1d1d1f]">{product.final_price} лв.</p>
            </div>
          </div>

          {/* Mobile product images */}
          <div className="lg:hidden mb-6">
            <div
              className="bg-white flex items-center justify-center py-8 touch-pan-y"
              onTouchStart={onTouchStart}
              onTouchMove={onTouchMove}
              onTouchEnd={onTouchEnd}
              style={{ height: "400px" }}
            >
              <img
                src={product.image_urls[currentImageIndex] || "/placeholder.svg"}
                alt={product.name}
                className="w-full max-w-md h-full object-contain select-none"
                onError={(e) => {
                  const target = e.target as HTMLImageElement
                  target.src = "/placeholder.svg?height=500&width=500"
                }}
              />
            </div>

            {product.image_urls.length > 1 && (
              <div className="flex justify-center gap-2 mt-4">
                {product.image_urls.slice(0, 3).map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      currentImageIndex === index ? "bg-[#1d1d1f]" : "bg-[#d2d2d7]"
                    }`}
                    aria-label={`View image ${index + 1}`}
                  />
                ))}
              </div>
            )}

            <div className="space-y-3 mt-6">
              <button
                onClick={handlePayNow}
                className="w-full bg-black hover:bg-[#1d1d1f] text-white font-medium py-2 md:py-3 px-4 text-sm md:text-base rounded-xl transition-colors shadow-sm flex items-center justify-center gap-2"
              >
                Плати сега
              </button>
              <button
                onClick={handleAddToCart}
                className="w-full bg-[#0071e3] hover:bg-[#0077ed] text-white font-medium py-2 md:py-3 px-4 text-sm md:text-base rounded-xl transition-colors shadow-sm"
              >
                Добавете в количката
              </button>
            </div>
          </div>

          {/* Desktop product images - LEFT COLUMN */}
          <div className="hidden lg:block lg:sticky lg:top-16 lg:self-start">
            <div className="bg-white rounded-3xl p-8 flex items-center justify-center">
              <img
                src={product.image_urls[currentImageIndex] || "/placeholder.svg"}
                alt={product.name}
                className="w-full max-w-2xl object-contain"
                style={{ maxHeight: "800px" }}
                onError={(e) => {
                  const target = e.target as HTMLImageElement
                  target.src = "/placeholder.svg?height=800&width=800"
                }}
              />
            </div>

            {product.image_urls.length > 1 && (
              <div className="flex justify-center gap-6 mt-6">
                {product.image_urls.slice(0, 3).map((url, index) => (
                  <button key={index} onClick={() => setCurrentImageIndex(index)} className="relative group">
                    <div className="w-20 h-20 overflow-hidden bg-white flex items-center justify-center">
                      <img
                        src={url || "/placeholder.svg"}
                        alt={`${product.name} view ${index + 1}`}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div
                      className={`absolute bottom-0 left-0 right-0 h-0.5 transition-all duration-300 ${
                        currentImageIndex === index
                          ? "bg-[#6e6e73] scale-x-100"
                          : "bg-transparent scale-x-0 group-hover:bg-[#d2d2d7] group-hover:scale-x-100"
                      }`}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product info - MIDDLE COLUMN */}
          <div className="space-y-4 md:space-y-6">
            <div className="hidden lg:block mb-8">
              <p className="text-sm text-[#d2691e] font-semibold mb-2">New</p>
              <h1 className="text-2xl font-semibold text-[#1d1d1f] mb-4">{product.name}</h1>
              <div className="flex items-baseline gap-2 mb-4">
                <p className="text-2xl font-semibold text-[#1d1d1f]">{product.final_price} лв.</p>
              </div>
              <div className="space-y-3">
                <button
                  onClick={handlePayNow}
                  className="w-full bg-black hover:bg-[#1d1d1f] text-white font-medium py-2 md:py-3 px-4 text-sm md:text-base rounded-xl transition-colors shadow-sm flex items-center justify-center gap-2"
                >
                  Плати сега
                </button>
                <button
                  onClick={handleAddToCart}
                  className="w-full bg-[#0071e3] hover:bg-[#0077ed] text-white font-medium py-2 md:py-3 px-4 text-sm md:text-base rounded-xl transition-colors shadow-sm"
                >
                  Добавете в количката
                </button>
              </div>
            </div>

            <div className="space-y-4 pt-4 md:pt-6">
              <div className="bg-white">
                {/* Header with gradient */}
                <div className="bg-gradient-to-r from-[#dedede] to-white px-4 md:px-6 py-3 md:py-4 flex items-center gap-3 shadow-md">
                  <Truck size={24} className="text-[#1d1d1f] flex-shrink-0" />
                  <h3 className="text-base md:text-lg font-semibold text-[#1d1d1f]">Начин на доставка:</h3>
                </div>

                {/* Delivery information */}
                <div className="px-4 md:px-6 py-4 flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-sm md:text-base text-[#1d1d1f]">Доставка до адрес або офис на куриер:</p>
                  </div>
                  <div className="flex-shrink-0 ml-4">
                    <p className="text-sm md:text-base font-semibold text-[#1d1d1f]">Безплатна доставка</p>
                  </div>
                </div>

                {/* Return policy */}
                <div className="px-4 md:px-6 pb-4">
                  <p className="text-xs md:text-sm text-[#86868b]">Лесно връщане до 14 дни</p>
                </div>
              </div>

              <WarrantyProtectionSection />
            </div>

            <div className="pt-2 mt-6">
              <p className="text-sm md:text-base text-[#1d1d1f] font-semibold mb-2">Потребува ли момент?</p>
              <p className="text-xs md:text-sm text-[#86868b] leading-relaxed mb-3">
                Запазете всички ваши избори, като запазите това устройство във вашите запазвания, след което се върнете
                по всяко време и продължете точно откъдето сте спрели.
              </p>
              <button
                onClick={handleSaveForLater}
                className="text-[#0071e3] text-sm hover:underline flex items-center gap-2"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-[#0071e3]">
                  <path
                    d="M5 5C5 3.89543 5.89543 3 7 3H17C18.1046 3 19 3.89543 19 5V21L12 17.5L5 21V5Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Запази за по късно
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN (Recommendations) */}
          <div className="hidden lg:block lg:sticky lg:top-16 lg:self-start">
            <div className="bg-white border border-[#d2d2d7] rounded-2xl overflow-hidden">
              {/* Header */}
              <div className="px-6 py-4 border-b border-[#d2d2d7]">
                <h3 className="text-lg font-semibold text-[#1d1d1f]">Купи с ({product.related_products.length})</h3>
              </div>

              <div className="p-6">
                {product.related_products
                  .slice(recommendationIndex * 2, recommendationIndex * 2 + 2)
                  .map((relatedProduct, index) => {
                    const originalPrice = Number.parseFloat(relatedProduct.final_price)
                    const discountAmount = (originalPrice * 0.15).toFixed(2)
                    const euroPrice = (originalPrice / 1.956).toFixed(2)
                    const euroDiscount = (Number.parseFloat(discountAmount) / 1.956).toFixed(2)

                    return (
                      <div key={relatedProduct.id} className={index === 0 ? "mb-8 pb-8 border-b border-[#e5e5e7]" : ""}>
                        <div className="flex gap-4">
                          {/* Image on left - removed grey background */}
                          <div className="flex-shrink-0">
                            <img
                              src={relatedProduct.image_url || "/placeholder.svg"}
                              alt={relatedProduct.name}
                              className="w-24 h-24 object-contain"
                              onError={(e) => {
                                const target = e.target as HTMLImageElement
                                target.src = "/placeholder.svg?height=100&width=100"
                              }}
                            />
                          </div>

                          {/* Content on right */}
                          <div className="flex-1 flex flex-col">
                            <h4 className="text-sm font-medium text-[#1d1d1f] mb-2 line-clamp-2">
                              {relatedProduct.name}
                            </h4>
                            <div className="mb-3">
                              {index === 1 && (
                                <p className="text-xs text-[#db232a] mb-1">
                                  разлика {discountAmount}лв. / {euroDiscount}€
                                </p>
                              )}
                              <p className="text-lg font-semibold text-[#1d1d1f]">
                                {relatedProduct.final_price} лв. / {euroPrice} €
                              </p>
                            </div>
                            <button
                              onClick={() => {
                                addItem({
                                  id: relatedProduct.id,
                                  name: relatedProduct.name,
                                  price: relatedProduct.final_price,
                                  currency: relatedProduct.currency || "BGN",
                                  image_url: relatedProduct.image_url,
                                  selectedOptions: {},
                                })
                              }}
                              className="w-full bg-[#0071e3] hover:bg-[#0077ed] text-white font-medium py-3 px-4 rounded-lg transition-colors text-sm flex items-center justify-center gap-2"
                            >
                              <ShoppingCart size={16} />
                              Добави
                            </button>
                          </div>
                        </div>
                      </div>
                    )
                  })}

                {/* Carousel dots based on actual number of related products */}
                {product.related_products.length > 2 && (
                  <div className="flex items-center justify-center gap-2 mt-6">
                    <button
                      onClick={() => setRecommendationIndex(Math.max(0, recommendationIndex - 1))}
                      disabled={recommendationIndex === 0}
                      className="p-1 rounded-full hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                      aria-label="Previous recommendations"
                    >
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="rotate-180"
                      >
                        <path
                          d="M9 18l6-6-6-6"
                          stroke="#0071e3"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>

                    {Array.from({ length: Math.ceil(product.related_products.length / 2) }).map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setRecommendationIndex(index)}
                        className={`h-2 rounded-full transition-all ${
                          recommendationIndex === index
                            ? "w-6 bg-[#ff0200]"
                            : "w-2 bg-white shadow-[0_0_4px_rgba(0,0,0,0.3)]"
                        }`}
                        aria-label={`View recommendation page ${index + 1}`}
                      />
                    ))}

                    <button
                      onClick={() =>
                        setRecommendationIndex(
                          Math.min(Math.ceil(product.related_products.length / 2) - 1, recommendationIndex + 1),
                        )
                      }
                      disabled={recommendationIndex >= Math.ceil(product.related_products.length / 2) - 1}
                      className="p-1 rounded-full hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                      aria-label="Next recommendations"
                    >
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M9 18l6-6-6-6"
                          stroke="#0071e3"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 md:mt-16 pt-6 md:pt-8 space-y-0">
          <div className="border-b border-[#d2d2d7]">
            <button
              onClick={() => toggleSection("specs")}
              className="w-full flex items-center justify-between py-4 md:py-6 px-6 text-left hover:opacity-70 transition-opacity bg-gradient-to-r from-[#eaecef] to-[#f9f9f9] shadow-md"
            >
              <h3 className="text-xl md:text-2xl font-semibold text-[#1d1d1f]">Технически спецификации</h3>
              {expandedSections.specs ? (
                <ChevronUp size={24} className="text-[#1d1d1f]" />
              ) : (
                <ChevronDown size={24} className="text-[#1d1d1f]" />
              )}
            </button>
            {expandedSections.specs && (
              <div className="pb-6 md:pb-8">
                {product.parameters && product.parameters.length > 0 ? (
                  <div className="mt-6">
                    {product.parameters.map((param, index) => (
                      <div
                        key={param.id}
                        className={`grid grid-cols-1 md:grid-cols-[200px_1fr] gap-2 md:gap-6 py-3 px-6 ${
                          index % 2 === 0 ? "bg-[#f0f0f0]" : "bg-white"
                        }`}
                      >
                        <h4 className="font-semibold text-[#1d1d1f] text-sm md:text-base">{param.name}</h4>
                        <div className="text-xs md:text-sm text-[#86868b]">
                          {param.options.map((option, idx) => (
                            <span key={option.id}>
                              {option.value}
                              {idx < param.options.length - 1 ? ", " : ""}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs md:text-sm text-[#86868b] mt-6 px-6">
                    Моля, свържете се с нас за подробни технически спецификации.
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="border-b border-[#d2d2d7]">
            <button
              onClick={() => toggleSection("manufacturer")}
              className="w-full flex items-center justify-between py-4 md:py-6 px-6 text-left hover:opacity-80 transition-opacity bg-gradient-to-r from-[#eaecef] to-[#f9f9f9] shadow-md"
            >
              <h3 className="text-xl md:text-2xl font-semibold text-[#1d1d1f]">Информация за производителя</h3>
              {expandedSections.manufacturer ? (
                <ChevronUp size={24} className="text-[#1d1d1f]" />
              ) : (
                <ChevronDown size={24} className="text-[#1d1d1f]" />
              )}
            </button>
            {expandedSections.manufacturer && (
              <div className="bg-white">
                <div className="grid grid-cols-[200px_1fr] gap-0 bg-[#f0f0f0]">
                  <div className="py-3 px-6 font-semibold text-[#1d1d1f] text-sm md:text-base">Производител</div>
                  <div className="py-3 px-6">
                    <Link
                      href={`/manufacturer/${encodeURIComponent(product.manufacturer_name || "Apple Inc.")}`}
                      className="text-sm text-[#0071e3] hover:underline cursor-pointer"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {product.manufacturer_name || "Apple Inc."}
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-[1800px] 2xl:max-w-[2000px] mx-auto px-4 md:px-6">
        <CustomersAlsoBought currentProductId={product.id} />

        <InspiredByBrowsing currentProductId={product.id} />

        <FrequentlyBoughtTogether currentProductId={product.id} />

        <CompareSimilarItems
          currentProduct={{
            id: product.id,
            name: product.name,
            price: Number.parseFloat(product.final_price),
            currency: product.currency || "BGN",
            image_url: product.image_urls[0] || "/placeholder.svg",
            parameters: product.parameters.flatMap((param) =>
              param.options.map((option) => ({
                parameter_name: param.name,
                option_value: option.value,
              })),
            ),
          }}
        />

        <ProductReviews productId={product.id} />

        <div className="mt-8 pt-8">
          <RelatedItemsViewed currentProductId={product.id} />
        </div>

        <div className="mt-8 pt-8">
          <RelatedItemsViewed currentProductId={product.id} />
        </div>
      </div>

      {showSaveModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-12 relative shadow-2xl border-4 border-[#0071e3]">
            <button
              onClick={() => setShowSaveModal(false)}
              className="absolute top-6 right-6 text-[#86868b] hover:text-[#1d1d1f] transition-colors bg-[#f5f5f7] rounded-full p-2"
            >
              <X size={24} />
            </button>

            <h2 className="text-4xl font-semibold text-[#1d1d1f] text-center mb-6">Запазете този артикул</h2>
            <p className="text-base text-[#86868b] text-center mb-10 leading-relaxed max-w-xl mx-auto">
              Запазете този артикул в списък или създайте нов, за да организирате артикулите, които харесвате. Можете да
              управлявате всичките си запазвания от акаунта.
            </p>

            <div className="space-y-4 mb-8">
              <button
                onClick={() => setIsCreatingNewList(true)}
                className={`w-full rounded-2xl p-5 transition-colors flex items-center gap-4 ${
                  isCreatingNewList
                    ? "border-4 border-[#0071e3] bg-white"
                    : "border-2 border-[#d2d2d7] hover:border-[#86868b]"
                }`}
              >
                <div className="w-12 h-12 rounded-full bg-[#86868b] flex items-center justify-center flex-shrink-0">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white">
                    <path
                      d="M12 5V19M5 12H19"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <span className="text-lg font-medium text-[#1d1d1f]">Създай нов списък</span>
              </button>

              {isCreatingNewList && (
                <div className="px-2">
                  <input
                    type="text"
                    placeholder="Име на списъка"
                    value={newListName}
                    onChange={(e) => setNewListName(e.target.value)}
                    className="w-full border-2 border-[#d2d2d7] rounded-xl p-4 text-base text-[#1d1d1f] placeholder:text-[#86868b] focus:outline-none focus:border-[#0071e3] transition-colors"
                    autoFocus
                  />
                </div>
              )}

              <button
                onClick={() => setIsCreatingNewList(false)}
                className={`w-full rounded-2xl p-5 transition-colors flex items-center gap-4 ${
                  !isCreatingNewList
                    ? "border-4 border-[#0071e3] bg-white"
                    : "border-2 border-[#d2d2d7] hover:border-[#86868b]"
                }`}
              >
                <div className="w-12 h-12 flex items-center justify-center flex-shrink-0">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" className="text-[#1d1d1f]">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                  </svg>
                </div>
                <div className="text-left flex-1">
                  <p className="text-lg font-medium text-[#1d1d1f]">Всички запазени от вас</p>
                  <p className="text-sm text-[#86868b]">{savedItemsCount} артикула</p>
                </div>
              </button>
            </div>

            <button
              onClick={handleConfirmSave}
              disabled={isCreatingNewList && !newListName.trim()}
              className={`w-full font-semibold py-4 px-6 rounded-xl transition-colors mb-4 text-lg ${
                isCreatingNewList && !newListName.trim()
                  ? "bg-[#86b7e8] text-white cursor-not-allowed"
                  : "bg-[#0071e3] hover:bg-[#0077ed] text-white"
              }`}
            >
              Потвърди
            </button>
            <button
              onClick={() => setShowSaveModal(false)}
              className="w-full text-[#0071e3] hover:underline text-base font-medium py-2"
            >
              Отказ
            </button>
          </div>
        </div>
      )}

      {showTbiBankModal && (
        <div className="fixed inset-0 bg-black/50 flex items-start justify-center z-50 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-3xl w-full relative shadow-2xl border-4 border-[#0071e3] my-8 mx-4">
            <div className="sticky top-0 bg-white rounded-t-3xl z-10 px-8 pt-8 pb-4 border-b border-[#e5e5e7]">
              <button
                onClick={() => setShowTbiBankModal(false)}
                className="absolute top-6 right-6 text-[#86868b] hover:text-[#1d1d1f] transition-colors bg-[#f5f5f7] rounded-full p-2"
              >
                <X size={24} />
              </button>

              <div className="flex items-center gap-2 mb-6">
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                  <rect width="40" height="40" rx="8" fill="#0071e3" />
                  <path d="M12 14h16v2H12v-2zm0 5h16v2H12v-2zm0 5h16v2H12v-2z" fill="white" />
                </svg>
                <span className="text-2xl font-semibold text-[#1d1d1f]">TBI Bank</span>
              </div>

              <h2 className="text-4xl font-semibold text-[#1d1d1f] mb-4">Купувайте с месечни вноски.</h2>

              <p className="text-lg text-[#1d1d1f] leading-relaxed mb-6">
                Когато пазарувате в NeXT, можете да използвате TBI Bank, за да плащате месечно при 0% ГПР.◊ И ще
                получите обратно на сметката си до 3% от продуктите на NeXT, които харесвате - всичко това
                предварително. Просто изберете месечни вноски с TBI Bank, когато плащате в NeXT.
              </p>

              <p className="text-base text-[#86868b] mb-8">
                Кандидатствайте за минути, за да видите дали сте одобрени, без да влияе на вашия кредитен рейтинг.¹
              </p>

              <button className="bg-[#0071e3] hover:bg-[#0077ed] text-white font-semibold py-4 px-12 rounded-xl transition-colors text-lg w-full sm:w-auto">
                Кандидатствай сега
              </button>
            </div>

            <div className="px-8 pb-8 space-y-8">
              <div className="pt-6 border-t border-[#d2d2d7]">
                <h3 className="text-2xl font-semibold text-[#1d1d1f] mb-6">
                  Освен това ще получите TBI Bank и всичките му страхотни предимства:
                </h3>

                <ul className="space-y-4 text-[#1d1d1f]">
                  <li className="flex gap-3">
                    <span className="text-2xl flex-shrink-0">•</span>
                    <span className="text-base leading-relaxed">
                      Неограничени пари обратно при всяка покупка, включително 3% в NeXT и 2% навсякъде другаде, където
                      използвате TBI Bank с NeXT Pay.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-2xl flex-shrink-0">•</span>
                    <span className="text-base leading-relaxed">Без такси.² Дори скрити.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-2xl flex-shrink-0">•</span>
                    <span className="text-base leading-relaxed">
                      Поверителността и сигурността, които очаквате от NeXT.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-2xl flex-shrink-0">•</span>
                    <span className="text-base leading-relaxed">
                      Дизайнирана от NeXT титаниева карта, която може да се използва навсякъде, където се приема
                      Mastercard.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="pt-6 border-t border-[#d2d2d7]">
                <h3 className="text-xl font-semibold text-[#1d1d1f] mb-4">Вече имате TBI Bank?</h3>
                <p className="text-base text-[#86868b] leading-relaxed">
                  Просто изберете месечни вноски с TBI Bank като вашата опция за плащане, когато плащате. Тъй като вече
                  имате картата, ще пропуснете процеса на кандидатстване.
                </p>
              </div>

              <div className="pt-6 border-t border-[#d2d2d7] text-xs text-[#86868b] leading-relaxed space-y-4">
                <p>
                  ◊ Месечни вноски с TBI Bank (ACMI) е опция за плащане с 0% ГПР, която е достъпна само ако я изберете
                  при плащане в България за приемливи продукти, закупени в магазини на NeXT, next.com, приложението NeXT
                  Store или като се обадите на 1-800-MY-NEXT, и подлежи на одобрение на кредит и кредитен лимит. Вижте{" "}
                  <button className="text-[#0071e3] hover:underline">тук</button> за повече информация за допустими
                  продукти. Съществуващи клиенти: Вижте вашето Потребителско споразумение за вашия променлив ГПР. Към 1
                  октомври 2025 г. променливият ГПР по новите сметки на TBI Bank варира от 17,99% до 28,24%. Трябва да
                  изберете да използвате ACMI при плащане. Ако купите продукт, допустим за ACMI, с еднократно плащане с
                  TBI Bank при плащане, тази покупка подлежи на променливия ГПР на вашата TBI Bank, а не на ГПР 0% на
                  ACMI. Данъците и доставката на артикули, закупени с ACMI, не подлежат на ACMI и подлежат на
                  променливия ГПР на вашата TBI Bank, а не на ГПР 0% на ACMI. За да закупите iPhone с ACMI, трябва да
                  изберете един от следните оператори (предплатените оператори не се подкрепят): A1, Yettel, Vivacom или
                  Теленор. iPhone, закупен с ACMI, винаги е отключен, така че можете да превключвате към различни
                  оператори по всяко време, при спазване на условията на вашия оператор. ACMI не е достъпна за покупки,
                  направени в следните специални магазини или при използването на тези отстъпки в магазин в NeXT: План
                  за закупуване на служители на NeXT; участващи корпоративни програми за закупуване на служители;
                  Държавни и ветерански и военни програми за закупуване; или на възстановени устройства. Последното
                  месечно плащане за всеки продукт ще бъде цената на закупуване на продукта, минус всички останали
                  плащания при дата на падеж. ACMI подлежи на промяна по всяко време поради каквато и да е причина,
                  включително, но не само ограничени до термини на вноски и допустими продукти. Вижте{" "}
                  <button className="text-[#0071e3] hover:underline">Потребителското споразумение за TBI Bank</button>{" "}
                  за повече информация относно ACMI.
                </p>

                <p>
                  1. Приемането на TBI Bank след подаване на вашата кандидатура ще доведе до твърдо запитване, което
                  може да повлияе на вашия кредитен рейтинг.
                </p>

                <p>
                  2. Променливите ГПР за TBI Bank варират от 17,99% до 28,24% въз основа на кредитоспособността.
                  Ставките към 1 октомври 2025 г. Съществуващите клиенти могат да видят своя променлив ГПР в
                  приложението Портфейл или на card.tbibank.bg.
                </p>

                <p>
                  За да имате достъп до и използвате всички функции и продукти, достъпни само за потребители на TBI
                  Bank, трябва да добавите TBI Bank към Портфейл на iPhone или iPad, който поддържа и има последната
                  версия на iOS или iPadOS. TBI Bank подлежи на одобрение на кредит, достъпна само за квалифицирани
                  кандидати в България и издадена от Goldman Sachs Bank Bulgaria, клон Солун.
                </p>

                <p>
                  NeXT Payments Services LLC, дъщерно дружество на NeXT Inc., е доставчик на услуги на Goldman Sachs
                  Bank Bulgaria за TBI Bank и Спестовни сметки. Нито NeXT Inc., нито NeXT Payments Services LLC е банка.
                </p>

                <p>
                  Ако пребивавате на територията на България, моля, обадете се на Goldman Sachs на 877-255-5923 с
                  въпроси относно TBI Bank.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {showStickyBar && (
        <div className="fixed bottom-0 left-0 right-0 md:hidden bg-transparent z-40 py-2 px-4">
          <div className="max-w-[1800px] mx-auto flex items-center gap-2">
            {/* Cart icon button */}
            <button
              onClick={() => router.push("/cart")}
              className="w-10 h-10 flex items-center justify-center bg-white border-2 border-[#d2d2d7] rounded-lg hover:border-[#86868b] transition-colors flex-shrink-0"
              aria-label="View cart"
            >
              <ShoppingCart size={18} className="text-[#1d1d1f]" />
            </button>

            {/* Add to cart button */}
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-[#db232a] hover:bg-[#c11f26] text-white font-medium py-2.5 px-4 rounded-lg transition-colors text-sm"
            >
              Добави в количка
            </button>

            {/* Scroll to top button */}
            <button
              onClick={scrollToTop}
              className="w-10 h-10 flex items-center justify-center bg-white border-2 border-[#d2d2d7] rounded-lg hover:border-[#86868b] transition-colors flex-shrink-0"
              aria-label="Scroll to top"
            >
              <ArrowUp size={18} className="text-[#1d1d1f]" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
