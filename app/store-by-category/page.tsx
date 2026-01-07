"use client"

import type React from "react"

import Image from "next/image"
import Link from "next/link"
import Navigation from "@/components/navigation"
import { useEffect, useState, useRef } from "react"
import type { Product } from "@/lib/types" // Import Product type

interface Category {
  id: number
  name: string
  parent_id: number | null
  product_count: number
  children?: Category[]
}

export default function StorePage() {
  const [padding, setPadding] = useState("0 max(22px, env(safe-area-inset-left))")
  const [showRightArrow, setShowRightArrow] = useState(false)
  const [showLeftArrow, setShowLeftArrow] = useState(false)
  const [isAtEnd, setIsAtEnd] = useState(false)
  const [isAtStart, setIsAtStart] = useState(true)

  const [showHelpRightArrow, setShowHelpRightArrow] = useState(false)
  const [showHelpLeftArrow, setShowHelpLeftArrow] = useState(false)
  const [isHelpAtEnd, setIsHelpAtEnd] = useState(false)
  const [isHelpAtStart, setIsHelpAtStart] = useState(true)

  const [showDiffRightArrow, setShowDiffRightArrow] = useState(false)
  const [showDiffLeftArrow, setShowDiffLeftArrow] = useState(false)
  const [isDiffAtEnd, setIsDiffAtEnd] = useState(false)
  const [isDiffAtStart, setIsDiffAtStart] = useState(true)

  const [showAccRightArrow, setShowAccRightArrow] = useState(false)
  const [showAccLeftArrow, setShowAccLeftArrow] = useState(false)
  const [isAccAtEnd, setIsAccAtEnd] = useState(false)
  const [isAccAtStart, setIsAccAtStart] = useState(true)

  const [showAudioRightArrow, setShowAudioRightArrow] = useState(false)
  const [showAudioLeftArrow, setShowAudioLeftArrow] = useState(false)
  const [isAudioAtEnd, setIsAudioAtEnd] = useState(false)
  const [isAudioAtStart, setIsAudioAtStart] = useState(true)

  const [showExpRightArrow, setShowExpRightArrow] = useState(false)
  const [showExpLeftArrow, setShowExpLeftArrow] = useState(false)
  const [isExpAtEnd, setIsExpAtEnd] = useState(false)
  const [isExpAtStart, setIsExpAtStart] = useState(true)

  const [showSavingsRightArrow, setShowSavingsRightArrow] = useState(false)
  const [showSavingsLeftArrow, setShowSavingsLeftArrow] = useState(false)
  const [isSavingsAtEnd, setIsSavingsAtEnd] = useState(false)
  const [isSavingsAtStart, setIsSavingsAtStart] = useState(true)

  const [products, setProducts] = useState<Product[]>([])
  const [loadingProducts, setLoadingProducts] = useState(true)

  const [hoveredCard, setHoveredCard] = useState<number | null>(null)
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [selectedModel, setSelectedModel] = useState("iPad Pro")
  const [selectedSize, setSelectedSize] = useState("11-inch")

  const countrySelectorRef = useRef(null)
  const observerRef = useRef<MutationObserver | null>(null)
  const carouselRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLDivElement>(null)
  const helpCarouselRef = useRef<HTMLDivElement>(null)
  const helpSectionRef = useRef<HTMLDivElement>(null)
  const diffCarouselRef = useRef<HTMLDivElement>(null)
  const diffSectionRef = useRef<HTMLDivElement>(null)
  const accCarouselRef = useRef<HTMLDivElement>(null)
  const accSectionRef = useRef<HTMLDivElement>(null)

  const audioCarouselRef = useRef<HTMLDivElement>(null)
  const audioSectionRef = useRef<HTMLDivElement>(null)

  const expCarouselRef = useRef<HTMLDivElement>(null)
  const expSectionRef = useRef<HTMLDivElement>(null)

  const savingsCarouselRef = useRef<HTMLDivElement>(null)
  const savingsSectionRef = useRef<HTMLDivElement>(null)

  const scrollRightFunc = (ref: React.RefObject<HTMLDivElement>) => {
    if (ref.current) {
      let scrollAmount = 400 + 16 // default card width + gap

      if (ref === helpCarouselRef) {
        scrollAmount = 500 + 16 // help card width + gap
      } else if (ref === diffCarouselRef) {
        scrollAmount = 300 + 16 // difference card width + gap
      } else if (ref === accCarouselRef) {
        scrollAmount = 300 + 16 // accessories card width + gap
      } else if (ref === audioCarouselRef) {
        scrollAmount = 300 + 16 // audio card width + gap
      } else if (ref === expCarouselRef) {
        scrollAmount = 500 + 16 // experience card width + gap
      } else if (ref === savingsCarouselRef) {
        scrollAmount = 500 + 16 // savings card width + gap
      }

      ref.current.scrollBy({ left: scrollAmount, behavior: "smooth" })
    }
  }

  const scrollLeftFunc = (ref: React.RefObject<HTMLDivElement>) => {
    if (ref.current) {
      let scrollAmount = 400 + 16 // default card width + gap

      if (ref === helpCarouselRef) {
        scrollAmount = 500 + 16 // help card width + gap
      } else if (ref === diffCarouselRef) {
        scrollAmount = 300 + 16 // difference card width + gap
      } else if (ref === accCarouselRef) {
        scrollAmount = 300 + 16 // accessories card width + gap
      } else if (ref === audioCarouselRef) {
        scrollAmount = 300 + 16 // audio card width + gap
      } else if (ref === expCarouselRef) {
        scrollAmount = 500 + 16 // experience card width + gap
      } else if (ref === savingsCarouselRef) {
        scrollAmount = 500 + 16 // savings card width + gap
      }

      ref.current.scrollBy({ left: -scrollAmount, behavior: "smooth" })
    }
  }

  // Check scroll position to determine if at start or end
  const checkScrollPosition = (
    carouselRef: React.RefObject<HTMLDivElement>,
    setIsAtStart: React.Dispatch<React.SetStateAction<boolean>>,
    setIsAtEnd: React.Dispatch<React.SetStateAction<boolean>>,
    setShowLeftArrow: React.Dispatch<React.SetStateAction<boolean>>,
    setShowRightArrow: React.Dispatch<React.SetStateAction<boolean>>,
    sectionRef: React.RefObject<HTMLDivElement>,
  ) => {
    if (carouselRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current

      // Check if at start (scrolled all the way to the left)
      const newIsAtStart = scrollLeft <= 10
      setIsAtStart(newIsAtStart)

      // Check if at end (scrolled all the way to the right)
      // Allow for a small buffer (10px) to account for rounding errors
      const newIsAtEnd = scrollLeft + clientWidth >= scrollWidth - 10
      setIsAtEnd(newIsAtEnd)

      // Immediately update arrow visibility based on scroll position
      if (sectionRef.current && sectionRef.current.matches(":hover")) {
        setShowRightArrow(!newIsAtEnd)
        setShowLeftArrow(!newIsAtStart)
      }
    }
  }

  // Fetch products for the carousels
  useEffect(() => {
    const fetchProductsData = async () => {
      try {
        setLoadingProducts(true)
        // Fetch a sufficient number of products to populate all carousels
        const response = await fetch("/api/products?limit=60&random=true")
        const data = await response.json()
        if (response.ok && data.products) {
          setProducts(data.products)
          // Log the fetched products to the console for debugging
          console.log("Fetched Products:", data.products)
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

  useEffect(() => {
    // Auto-close the country selector when the store page loads
    const closeCountrySelector = () => {
      // Set the CSS variable to hide the country selector
      document.documentElement.style.setProperty("--country-selector-height", "0px")

      // Find the country selector element and hide it
      const selectorElement = document.querySelector("[data-country-selector]")
      if (selectorElement) {
        selectorElement.classList.add("hidden")
      }
    }

    // Add scroll event listener to the carousels
    if (carouselRef.current) {
      carouselRef.current.addEventListener("scroll", () =>
        checkScrollPosition(carouselRef, setIsAtStart, setIsAtEnd, setShowLeftArrow, setShowRightArrow, sectionRef),
      )
      // Initial check
      checkScrollPosition(carouselRef, setIsAtStart, setIsAtEnd, setShowLeftArrow, setShowRightArrow, sectionRef)
    }

    if (helpCarouselRef.current) {
      helpCarouselRef.current.addEventListener("scroll", () =>
        checkScrollPosition(
          helpCarouselRef,
          setIsHelpAtStart,
          setIsHelpAtEnd,
          setShowHelpLeftArrow,
          setShowHelpRightArrow,
          helpSectionRef,
        ),
      )
      // Initial check
      checkScrollPosition(
        helpCarouselRef,
        setIsHelpAtStart,
        setIsHelpAtEnd,
        setShowHelpLeftArrow,
        setShowHelpRightArrow,
        helpSectionRef,
      )
    }

    if (diffCarouselRef.current) {
      diffCarouselRef.current.addEventListener("scroll", () =>
        checkScrollPosition(
          diffCarouselRef,
          setIsDiffAtStart,
          setIsDiffAtEnd,
          setShowDiffLeftArrow,
          setShowDiffRightArrow,
          diffSectionRef,
        ),
      )
      // Initial check
      checkScrollPosition(
        diffCarouselRef,
        setIsDiffAtStart,
        setIsDiffAtEnd,
        setShowDiffLeftArrow,
        setShowDiffRightArrow,
        diffSectionRef,
      )
    }

    if (accCarouselRef.current) {
      accCarouselRef.current.addEventListener("scroll", () =>
        checkScrollPosition(
          accCarouselRef,
          setIsAccAtStart,
          setIsAccAtEnd,
          setShowAccLeftArrow,
          setShowAccRightArrow,
          accSectionRef,
        ),
      )
      // Initial check
      checkScrollPosition(
        accCarouselRef,
        setIsAccAtStart,
        setIsAccAtEnd,
        setShowAccLeftArrow,
        setShowAccRightArrow,
        accSectionRef,
      )
    }

    if (audioCarouselRef.current) {
      audioCarouselRef.current.addEventListener("scroll", () =>
        checkScrollPosition(
          audioCarouselRef,
          setIsAudioAtStart,
          setIsAudioAtEnd,
          setShowAudioLeftArrow,
          setShowAudioRightArrow,
          audioSectionRef,
        ),
      )
      // Initial check
      checkScrollPosition(
        audioCarouselRef,
        setIsAudioAtStart,
        setIsAudioAtEnd,
        setShowAudioLeftArrow,
        setShowAudioRightArrow,
        audioSectionRef,
      )
    }

    if (expCarouselRef.current) {
      expCarouselRef.current.addEventListener("scroll", () =>
        checkScrollPosition(
          expCarouselRef,
          setIsExpAtStart,
          setIsExpAtEnd,
          setShowExpLeftArrow,
          setShowExpRightArrow,
          expSectionRef,
        ),
      )
      // Initial check
      checkScrollPosition(
        expCarouselRef,
        setIsExpAtStart,
        setIsExpAtEnd,
        setShowExpLeftArrow,
        setShowExpRightArrow,
        expSectionRef,
      )
    }

    if (savingsCarouselRef.current) {
      savingsCarouselRef.current.addEventListener("scroll", () =>
        checkScrollPosition(
          savingsCarouselRef,
          setIsSavingsAtStart,
          setIsSavingsAtEnd,
          setShowSavingsLeftArrow,
          setShowSavingsRightArrow,
          savingsSectionRef,
        ),
      )
      // Initial check
      checkScrollPosition(
        savingsCarouselRef,
        setIsSavingsAtStart,
        setIsSavingsAtEnd,
        setShowSavingsLeftArrow,
        setShowSavingsRightArrow,
        savingsSectionRef,
      )
    }

    // Function to style the navbar
    const styleNavbar = () => {
      const navbarElement = document.querySelector("nav")
      if (navbarElement) {
        // Set solid background color to #f5f5f7 instead of #fafafc
        navbarElement.style.backgroundColor = "#f5f5f7"
        navbarElement.style.backdropFilter = "none"
        navbarElement.style.WebkitBackdropFilter = "none"

        // Override the fixed position behavior
        navbarElement.style.position = "absolute"

        // Set initial top position
        navbarElement.style.top = "0"

        // Remove transition for instant animation
        navbarElement.style.transition = "none"
      }
    }

    // Apply initial navbar styling with a slight delay to ensure DOM is ready
    setTimeout(styleNavbar, 50)

    // Set up a MutationObserver to watch for changes to the navbar
    // This ensures our styles are reapplied if something else changes them
    if (!observerRef.current) {
      observerRef.current = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
          if (
            mutation.type === "attributes" &&
            (mutation.attributeName === "style" || mutation.attributeName === "class")
          ) {
            styleNavbar()
          }
        })
      })

      const navbarElement = document.querySelector("nav")
      if (navbarElement) {
        observerRef.current.observe(navbarElement, {
          attributes: true,
          attributeFilter: ["style", "class"],
        })
      }
    }

    // Handle scroll to hide/show navbar and ensure styling
    const handleScroll = () => {
      const navbarElement = document.querySelector("nav")
      if (!navbarElement) return

      // Reapply background color on every scroll to ensure it stays correct
      navbarElement.style.backgroundColor = "#f5f5f7"

      const currentScrollY = window.scrollY
      const isMobile = window.innerWidth < 768

      // If scrolled down more than 100px, hide the navbar
      if (currentScrollY > 100) {
        navbarElement.style.transform = "translateY(-100%)"
      } else {
        // Otherwise show it
        navbarElement.style.transform = "translateY(0)"
      }
    }

    // Set up an interval to periodically check and reapply the navbar style
    // This is a fallback to ensure the style is maintained
    const styleInterval = setInterval(styleNavbar, 1000)

    handleResize() // Set initial padding
    window.addEventListener("resize", handleResize)
    window.addEventListener("scroll", handleScroll)

    return () => {
      window.removeEventListener("resize", handleResize)
      window.removeEventListener("scroll", handleScroll)
      clearInterval(styleInterval)

      // Remove scroll event listeners
      if (carouselRef.current) {
        carouselRef.current.removeEventListener("scroll", () =>
          checkScrollPosition(carouselRef, setIsAtStart, setIsAtEnd, setShowLeftArrow, setShowRightArrow, sectionRef),
        )
      }

      if (helpCarouselRef.current) {
        helpCarouselRef.current.removeEventListener("scroll", () =>
          checkScrollPosition(
            helpCarouselRef,
            setIsHelpAtStart,
            setIsHelpAtEnd,
            setShowHelpLeftArrow,
            setShowHelpRightArrow,
            helpSectionRef,
          ),
        )
      }

      if (diffCarouselRef.current) {
        diffCarouselRef.current.removeEventListener("scroll", () =>
          checkScrollPosition(
            diffCarouselRef,
            setIsDiffAtStart,
            setIsDiffAtEnd,
            setShowDiffLeftArrow,
            setShowDiffRightArrow,
            diffSectionRef,
          ),
        )
      }

      if (accCarouselRef.current) {
        accCarouselRef.current.removeEventListener("scroll", () =>
          checkScrollPosition(
            accCarouselRef,
            setIsAccAtStart,
            setIsAccAtEnd,
            setShowAccLeftArrow,
            setShowAccRightArrow,
            accSectionRef,
          ),
        )
      }

      if (audioCarouselRef.current) {
        audioCarouselRef.current.removeEventListener("scroll", () =>
          checkScrollPosition(
            audioCarouselRef,
            setIsAudioAtStart,
            setIsAudioAtEnd,
            setShowAudioLeftArrow,
            setShowAudioRightArrow,
            audioSectionRef,
          ),
        )
      }

      if (expCarouselRef.current) {
        expCarouselRef.current.removeEventListener("scroll", () =>
          checkScrollPosition(
            expCarouselRef,
            setIsExpAtStart,
            setIsExpAtEnd,
            setShowExpLeftArrow,
            setShowExpRightArrow,
            expSectionRef,
          ),
        )
      }

      if (savingsCarouselRef.current) {
        savingsCarouselRef.current.removeEventListener("scroll", () =>
          checkScrollPosition(
            savingsCarouselRef,
            setIsSavingsAtStart,
            setIsSavingsAtEnd,
            setShowSavingsLeftArrow,
            setShowSavingsRightArrow,
            savingsSectionRef,
          ),
        )
      }

      // Disconnect the observer
      if (observerRef.current) {
        observerRef.current.disconnect()
        observerRef.current = null
      }

      // Reset navbar styles when leaving the page
      const navbarElement = document.querySelector("nav")
      if (navbarElement) {
        navbarElement.style.position = ""
        navbarElement.style.transform = ""
        navbarElement.style.transition = ""
        navbarElement.style.backgroundColor = ""
        navbarElement.style.backdropFilter = ""
        navbarElement.style.WebkitBackdropFilter = ""
      }
    }
  }, [])

  // Update arrow visibility based on section hover and scroll position
  const handleSectionHover = (
    isHovering: boolean,
    isAtStart: boolean,
    isAtEnd: boolean,
    setShowLeftArrow: React.Dispatch<React.SetStateAction<boolean>>,
    setShowRightArrow: React.Dispatch<React.SetStateAction<boolean>>,
  ) => {
    if (isHovering) {
      setShowRightArrow(!isAtEnd)
      setShowLeftArrow(!isAtStart)
    } else {
      setShowRightArrow(false)
      setShowLeftArrow(false)
    }
  }

  const handleResize = () => {
    if (typeof window === "undefined") return

    const isIpad =
      navigator.userAgent.indexOf("iPad") > -1 ||
      (navigator.userAgent.indexOf("Macintosh") > -1 && "ontouchend" in document)
    const isMobile = /iPhone|Android/i.test(navigator.userAgent) && !isIpad

    if (isIpad) {
      setPadding("0 max(22px, env(safe-area-inset-left))")
    } else if (isMobile) {
      setPadding("0 max(22px, env(safe-area-inset-left))")
    } else {
      setPadding("0 max(80px, env(safe-area-inset-left))")
    }
  }

  // Function to apply styles to the navbar at intervals
  const applyNavbarStyles = () => {
    if (typeof window === "undefined") return

    const navbarElement = document.querySelector("nav")
    if (navbarElement) {
      const scrollPosition = window.scrollY || document.documentElement.scrollTop

      if (scrollPosition > 50) {
        navbarElement.style.position = "fixed"
        navbarElement.style.transform = "translateY(-10px)"
        navbarElement.style.transition =
          "transform 0.3s ease-out, background-color 0.3s ease-out, backdrop-filter 0.3s ease-out, -webkit-backdrop-filter 0.3s ease-out"
        navbarElement.style.backgroundColor = "rgba(245, 245, 247, 0.8)" // Adjust the alpha value for desired transparency
        navbarElement.style.backdropFilter = "blur(10px)"
        navbarElement.style.WebkitBackdropFilter = "blur(10px)" // For Safari
      } else {
        navbarElement.style.position = ""
        navbarElement.style.transform = ""
        navbarElement.style.transition =
          "transform 0.3s ease-out, background-color 0.3s ease-out, backdrop-filter 0.3s ease-out, -webkit-backdrop-filter 0.3s ease-out"
        navbarElement.style.backgroundColor = ""
        navbarElement.style.backdropFilter = ""
        navbarElement.style.WebkitBackdropFilter = ""
      }
    }
  }

  // Helper function to get product image URL
  const getProductImage = (index: number) => {
    if (products.length > 0) {
      const productIndex = index % products.length // Cycle through available products
      return (
        products[productIndex]?.image_urls?.[0] || `/placeholder.svg?height=500&width=400&text=Product+${index + 1}`
      )
    }
    return `/placeholder.svg?height=500&width=400&text=Product+${index + 1}`
  }

  // Helper to convert category name to slug
  const getCategorySlug = (name: string) => {
    return name.toLowerCase().replace(/\s+/g, "-")
  }

  const appleStoreCategories = [
    "All Models",
    "Shopping Guides",
    "Ways to Save",
    "The Apple Store Difference",
    "Accessories",
    "Setup and Support",
    "The iPad Experience",
    "Special Stores",
  ]

  return (
    <main className="min-h-screen bg-[#f5f5f7] text-[#1d1d1f]">
      <Navigation />

      {/* Store Header Section */}
      <div className="w-full pt-12 md:pt-20 pb-4 md:pb-8 md:pb-12">
        <div
          className="w-full flex flex-col md:flex-row justify-between items-start"
          style={{
            padding,
            fontFamily:
              '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Helvetica Neue", Helvetica, Arial, sans-serif',
          }}
        >
          <div className="mb-4 md:mb-16 mt-0 md:mt-0">
            <h1
              className="text-3xl md:text-4xl lg:text-5xl font-semibold"
              style={{
                fontWeight: 600,
                fontFamily:
                  '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Helvetica Neue", Helvetica, Arial, sans-serif',
              }}
            >
              <span>Магазин.</span>{" "}
              <span className="text-3xl md:text-4xl lg:text-5xl text-[#6e6e73]">
                Най-добрият начин да купите продуктите, които обичате.
              </span>
            </h1>
          </div>
          <div
            className="mt-2 md:mt-0 flex flex-col items-start"
            style={{
              fontFamily:
                '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Helvetica Neue", Helvetica, Arial, sans-serif',
            }}
          >
            <div className="flex items-center mb-6 md:mb-4">
              <div className="w-11 h-11 mr-3 flex items-center justify-center">
                <div className="w-10 h-10 overflow-hidden rounded-full">
                  <Image
                    src="/images/store-chat-specialist-icon-202506_AV4.jpeg"
                    alt="Apple Specialist"
                    width={40}
                    height={40}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div>
                <p className="text-sm">Нуждаете се от помощ при пазаруване?</p>
                <a
                  href="#"
                  className="text-sm text-[#0066cc]"
                  onClick={(e) => {
                    e.preventDefault()
                    window.open("/contactretail", "contactRetail", "width=500,height=600,scrollbars=yes,resizable=yes")
                  }}
                >
                  Попитайте специалист &gt;
                </a>
              </div>
            </div>
            <div className="flex items-center">
              <div className="w-11 h-11 mr-3 flex items-center justify-center">
                <div className="w-10 h-10 bg-white rounded-full border border-[#d2d2d7] flex items-center justify-center">
                  <Image
                    src="/icons/ai-icon.svg"
                    alt="AI Icon"
                    width={24}
                    height={24}
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
              <div>
                <p className="text-sm">Конфигурирайте го с AI</p>
                <Link href="/configure" className="text-sm text-[#0066cc]">
                  Започнете конфигурация &gt;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product Navigation */}
      <div className="w-full pt-6 md:pt-0 pb-8 md:pb-16 overflow-x-auto">
        <div
          className="flex space-x-4 md:space-x-6 px-4 md:px-8 justify-center md:justify-start"
          style={{
            fontFamily:
              '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Helvetica Neue", Helvetica, Arial, sans-serif',
            overflowX: "auto",
            WebkitOverflowScrolling: "touch",
            scrollbarWidth: "none", // Hide scrollbar for Firefox
            msOverflowStyle: "none", // Hide scrollbar for IE/Edge
          }}
        >
          {/* Add this style to hide the scrollbar for WebKit browsers (Chrome, Safari) */}
          <style jsx>{`
            div::-webkit-scrollbar {
              display: none;
            }
          `}</style>
          {appleStoreCategories.map((categoryName, index) => (
            <Link
              key={index}
              href={`/${getCategorySlug(categoryName)}`}
              className="flex-shrink-0 text-sm md:text-base text-[#1d1d1f] hover:text-[#0066cc] transition-colors duration-200 whitespace-nowrap"
            >
              {categoryName}
            </Link>
          ))}
        </div>
      </div>

      {/* The Latest Products Section */}
      <div
        ref={sectionRef}
        className="w-full pb-6 md:pb-8 relative"
        onMouseEnter={() => handleSectionHover(true, isAtStart, isAtEnd, setShowLeftArrow, setShowRightArrow)}
        onMouseLeave={() => handleSectionHover(false, isAtStart, isAtEnd, setShowLeftArrow, setShowRightArrow)}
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

          {/* Product Cards Container - Full width with overflow */}
          <div
            ref={carouselRef}
            className="flex gap-3 md:gap-4 overflow-x-auto pb-3 md:pb-4 -mt-2 md:-mt-16 scroll-smooth"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              padding: padding.replace("0 ", ""),
              width: "100%",
              transition: "padding-left 0.3s ease-out",
            }}
            onScroll={() => {
              checkScrollPosition(
                carouselRef,
                setIsAtStart,
                setIsAtEnd,
                setShowLeftArrow,
                setShowRightArrow,
                sectionRef,
              )
            }}
          >
            {/* Card 1 - Light background */}
            <div
              className="min-w-[280px] md:min-w-[400px] h-[400px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative flex flex-col"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
                setHoveredCard(1)
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
                setHoveredCard(null)
              }}
            >
              <div className="absolute top-6 left-6 z-10">
                <h3 className="text-xl md:text-2xl font-semibold text-black">{products[0]?.name || "iPad"}</h3>
              </div>

              <div className="flex-1 flex items-center justify-center px-8 py-16">
                <div className="relative w-48 h-48 md:w-64 md:h-64">
                  <Image
                    src={getProductImage(0) || "/placeholder.svg"}
                    alt={products[0]?.name || "Product"}
                    width={256}
                    height={256}
                    className="w-full h-full object-contain"
                  />
                  {hoveredCard === 1 && (
                    <div className="absolute inset-0 flex items-center justify-center z-20 animate-in fade-in duration-200 translate-y-4">
                      <button
                        onClick={() => {
                          setSelectedProduct(products[0] || null)
                          setIsLightboxOpen(true)
                        }}
                        className="bg-black/80 backdrop-blur-sm text-white px-8 py-4 rounded-full text-base font-medium transition-all duration-300 hover:bg-blue-600 hover:scale-105 border border-white/20 transform animate-in zoom-in-95 duration-200"
                      >
                        Take a closer look
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="px-6 pb-6">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-600">
                    From ${products[0]?.price || "349"} or ${Math.round(((products[0]?.price || 349) / 12) * 100) / 100}
                    /mo. for 12 mo.*
                  </div>
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors">
                    Buy
                  </button>
                </div>
              </div>
            </div>

            {/* Card 2 - Light background */}
            <div
              className="min-w-[280px] md:min-w-[400px] h-[400px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative flex flex-col"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
                setHoveredCard(2)
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
                setHoveredCard(null)
              }}
            >
              <div className="absolute top-6 left-6 z-10">
                <h3 className="text-xl md:text-2xl font-semibold text-black">{products[1]?.name || "iPhone"}</h3>
              </div>

              <div className="flex-1 flex items-center justify-center px-8 py-16">
                <div className="relative w-48 h-48 md:w-64 md:h-64">
                  <Image
                    src={getProductImage(1) || "/placeholder.svg"}
                    alt={products[1]?.name || "Product"}
                    width={256}
                    height={256}
                    className="w-full h-full object-contain"
                  />
                  {hoveredCard === 2 && (
                    <div className="absolute inset-0 flex items-center justify-center z-20 animate-in fade-in duration-200 translate-y-4">
                      <button
                        onClick={() => {
                          setSelectedProduct(products[1] || null)
                          setIsLightboxOpen(true)
                        }}
                        className="bg-black/80 backdrop-blur-sm text-white px-8 py-4 rounded-full text-base font-medium transition-all duration-300 hover:bg-blue-600 hover:scale-105 border border-white/20 transform animate-in zoom-in-95 duration-200"
                      >
                        Take a closer look
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="px-6 pb-6">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-600">
                    From ${products[1]?.price || "799"} or ${Math.round(((products[1]?.price || 799) / 12) * 100) / 100}
                    /mo. for 12 mo.*
                  </div>
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors">
                    Buy
                  </button>
                </div>
              </div>
            </div>

            {/* Card 3 - Light background */}
            <div
              className="min-w-[280px] md:min-w-[400px] h-[400px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative flex flex-col"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
                setHoveredCard(3)
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
                setHoveredCard(null)
              }}
            >
              <div className="absolute top-6 left-6 z-10">
                <h3 className="text-xl md:text-2xl font-semibold text-black">{products[2]?.name || "MacBook"}</h3>
              </div>

              <div className="flex-1 flex items-center justify-center px-8 py-16">
                <div className="relative w-48 h-48 md:w-64 md:h-64">
                  <Image
                    src={getProductImage(2) || "/placeholder.svg"}
                    alt={products[2]?.name || "Product"}
                    width={256}
                    height={256}
                    className="w-full h-full object-contain"
                  />
                  {hoveredCard === 3 && (
                    <div className="absolute inset-0 flex items-center justify-center z-20 animate-in fade-in duration-200 translate-y-4">
                      <button
                        onClick={() => {
                          setSelectedProduct(products[2] || null)
                          setIsLightboxOpen(true)
                        }}
                        className="bg-black/80 backdrop-blur-sm text-white px-8 py-4 rounded-full text-base font-medium transition-all duration-300 hover:bg-blue-600 hover:scale-105 border border-white/20 transform animate-in zoom-in-95 duration-200"
                      >
                        Take a closer look
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="px-6 pb-6">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-600">
                    From ${products[2]?.price || "1299"} or $
                    {Math.round(((products[2]?.price || 1299) / 12) * 100) / 100}/mo. for 12 mo.*
                  </div>
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors">
                    Buy
                  </button>
                </div>
              </div>
            </div>

            {/* Card 4 - Light background */}
            <div
              className="min-w-[280px] md:min-w-[400px] h-[400px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative flex flex-col"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
                setHoveredCard(4)
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
                setHoveredCard(null)
              }}
            >
              <div className="absolute top-6 left-6 z-10">
                <h3 className="text-xl md:text-2xl font-semibold text-black">{products[3]?.name || "Apple Watch"}</h3>
              </div>

              <div className="flex-1 flex items-center justify-center px-8 py-16">
                <div className="relative w-48 h-48 md:w-64 md:h-64">
                  <Image
                    src={getProductImage(3) || "/placeholder.svg"}
                    alt={products[3]?.name || "Product"}
                    width={256}
                    height={256}
                    className="w-full h-full object-contain"
                  />
                  {hoveredCard === 4 && (
                    <div className="absolute inset-0 flex items-center justify-center z-20 animate-in fade-in duration-200 translate-y-4">
                      <button
                        onClick={() => {
                          setSelectedProduct(products[3] || null)
                          setIsLightboxOpen(true)
                        }}
                        className="bg-black/80 backdrop-blur-sm text-white px-8 py-4 rounded-full text-base font-medium transition-all duration-300 hover:bg-blue-600 hover:scale-105 border border-white/20 transform animate-in zoom-in-95 duration-200"
                      >
                        Take a closer look
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="px-6 pb-6">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-600">
                    From ${products[3]?.price || "399"} or ${Math.round(((products[3]?.price || 399) / 12) * 100) / 100}
                    /mo. for 12 mo.*
                  </div>
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors">
                    Buy
                  </button>
                </div>
              </div>
            </div>

            {/* Card 5 - Light background */}
            <div
              className="min-w-[280px] md:min-w-[400px] h-[400px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative flex flex-col"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
                setHoveredCard(5)
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
                setHoveredCard(null)
              }}
            >
              <div className="absolute top-6 left-6 z-10">
                <h3 className="text-xl md:text-2xl font-semibold text-black">{products[4]?.name || "AirPods"}</h3>
              </div>

              <div className="flex-1 flex items-center justify-center px-8 py-16">
                <div className="relative w-48 h-48 md:w-64 md:h-64">
                  <Image
                    src={getProductImage(4) || "/placeholder.svg"}
                    alt={products[4]?.name || "Product"}
                    width={256}
                    height={256}
                    className="w-full h-full object-contain"
                  />
                  {hoveredCard === 5 && (
                    <div className="absolute inset-0 flex items-center justify-center z-20 animate-in fade-in duration-200 translate-y-4">
                      <button
                        onClick={() => {
                          setSelectedProduct(products[4] || null)
                          setIsLightboxOpen(true)
                        }}
                        className="bg-black/80 backdrop-blur-sm text-white px-8 py-4 rounded-full text-base font-medium transition-all duration-300 hover:bg-blue-600 hover:scale-105 border border-white/20 transform animate-in zoom-in-95 duration-200"
                      >
                        Take a closer look
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="px-6 pb-6">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-600">
                    From ${products[4]?.price || "159"} or ${Math.round(((products[4]?.price || 159) / 12) * 100) / 100}
                    /mo. for 12 mo.*
                  </div>
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors">
                    Buy
                  </button>
                </div>
              </div>
            </div>

            {/* Card 6 - Light background */}
            <div
              className="min-w-[280px] md:min-w-[400px] h-[400px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative flex flex-col"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
                setHoveredCard(6)
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
                setHoveredCard(null)
              }}
            >
              <div className="absolute top-6 left-6 z-10">
                <h3 className="text-xl md:text-2xl font-semibold text-black">{products[5]?.name || "HomePod"}</h3>
              </div>

              <div className="flex-1 flex items-center justify-center px-8 py-16">
                <div className="relative w-48 h-48 md:w-64 md:h-64">
                  <Image
                    src={getProductImage(5) || "/placeholder.svg"}
                    alt={products[5]?.name || "Product"}
                    width={256}
                    height={256}
                    className="w-full h-full object-contain"
                  />
                  {hoveredCard === 6 && (
                    <div className="absolute inset-0 flex items-center justify-center z-20 animate-in fade-in duration-200 translate-y-4">
                      <button
                        onClick={() => {
                          setSelectedProduct(products[5] || null)
                          setIsLightboxOpen(true)
                        }}
                        className="bg-black/80 backdrop-blur-sm text-white px-8 py-4 rounded-full text-base font-medium transition-all duration-300 hover:bg-blue-600 hover:scale-105 border border-white/20 transform animate-in zoom-in-95 duration-200"
                      >
                        Take a closer look
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="px-6 pb-6">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-600">
                    From ${products[5]?.price || "299"} or ${Math.round(((products[5]?.price || 299) / 12) * 100) / 100}
                    /mo. for 12 mo.*
                  </div>
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors">
                    Buy
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Apple-style left arrow navigation */}
          <button
            onClick={() => scrollLeftFunc(carouselRef)}
            className={`hidden md:flex absolute left-4 top-1/2 transform -translate-y-8 w-16 h-16 rounded-full bg-[#e5e5e5] shadow-md items-center justify-center cursor-pointer transition-all duration-300 hover:shadow-lg ${
              showLeftArrow ? "opacity-100" : "opacity-0"
            }`}
            style={{
              boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
              zIndex: 20,
              transition: "opacity 0.3s ease-in-out, transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out",
            }}
            aria-label="Scroll left"
          >
            <div className="w-12 h-12 flex items-center justify-center">
              <svg
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="stroke-[#6e6e73]"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </div>
          </button>

          {/* Apple-style right arrow navigation */}
          <button
            onClick={() => scrollRightFunc(carouselRef)}
            className={`hidden md:flex absolute right-4 top-1/2 transform -translate-y-8 w-16 h-16 rounded-full bg-[#e5e5e5] shadow-md items-center justify-center cursor-pointer transition-all duration-300 hover:shadow-lg ${
              showRightArrow ? "opacity-100" : "opacity-0"
            }`}
            style={{
              boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
              zIndex: 20,
              transition: "opacity 0.3s ease-in-out, transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out",
            }}
            aria-label="Scroll right"
          >
            <div className="w-12 h-12 flex items-center justify-center">
              <svg
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="stroke-[#6e6e73]"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </div>
          </button>
        </div>
      </div>

      {/* Product Lightbox Modal */}
      {isLightboxOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 overflow-y-auto">
          <div className="min-h-full flex items-start justify-center p-4 py-12">
            <button
              onClick={() => setIsLightboxOpen(false)}
              className="fixed top-6 right-6 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm flex items-center justify-center z-10 transition-colors border border-white/20"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>

            <div className="max-w-6xl w-full relative">
              <div className="flex justify-center mb-6">
                <div className="bg-white/10 backdrop-blur-sm rounded-full p-1 flex border border-white/20">
                  {["iPad Pro", "iPad Air", "iPad", "iPad mini"].map((model) => (
                    <button
                      key={model}
                      onClick={() => setSelectedModel(model)}
                      className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                        selectedModel === model
                          ? "bg-white text-black"
                          : "text-white/80 hover:text-white hover:bg-white/10"
                      }`}
                    >
                      {model}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-3xl">
                <div className="grid md:grid-cols-2 gap-8 p-8">
                  {/* Left Side - Product Image and Options */}
                  <div className="space-y-6">
                    {/* Size Options */}
                    <div className="flex gap-4">
                      <button
                        onClick={() => setSelectedSize("11-inch")}
                        className={`px-6 py-3 rounded-full text-sm font-medium transition-colors ${
                          selectedSize === "11-inch"
                            ? "bg-gray-200 text-black"
                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        }`}
                      >
                        {selectedModel} 11-inch
                      </button>
                      <button
                        onClick={() => setSelectedSize("13-inch")}
                        className={`px-6 py-3 rounded-full text-sm font-medium transition-colors ${
                          selectedSize === "13-inch"
                            ? "bg-gray-200 text-black"
                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        }`}
                      >
                        {selectedModel} 13-inch
                      </button>
                    </div>

                    {/* Product Image */}
                    <div className="bg-gray-50 rounded-2xl p-8 flex items-center justify-center">
                      <div className="relative">
                        <Image
                          src={selectedProduct?.image_url || "/placeholder.svg?height=400&width=300&query=iPad Pro"}
                          alt={`${selectedModel} ${selectedSize}`}
                          width={300}
                          height={400}
                          className="object-contain"
                        />
                      </div>
                    </div>

                    {/* Color Options */}
                    <div className="text-center">
                      <p className="text-sm text-gray-600 mb-3">Available in 2 finishes</p>
                      <div className="flex justify-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-gray-800 border-2 border-gray-300"></div>
                        <div className="w-6 h-6 rounded-full bg-gray-300 border-2 border-gray-300"></div>
                      </div>
                    </div>
                  </div>

                  {/* Right Side - Product Details */}
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-4xl font-bold text-black mb-2">
                        {selectedModel} {selectedSize}
                      </h2>
                      <div className="flex items-center justify-between mb-6">
                        <p className="text-lg text-gray-600">
                          From ${selectedProduct?.price || "999"} or $
                          {Math.round(((selectedProduct?.price || 999) / 12) * 100) / 100}/mo. for 12 mo.*
                        </p>
                        <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-medium transition-colors">
                          Buy
                        </button>
                      </div>
                    </div>

                    {/* Features */}
                    <div className="space-y-6">
                      <div className="flex items-start gap-4">
                        <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            className="text-orange-600"
                          >
                            <circle cx="12" cy="12" r="3"></circle>
                            <path d="M12 1v6m0 6v6m11-7h-6m-6 0H1"></path>
                          </svg>
                        </div>
                        <div>
                          <h3 className="font-semibold text-black mb-1">
                            Apple Intelligence helps you write, express yourself, and get things done effortlessly
                          </h3>
                          <p className="text-sm text-gray-600">
                            while giving you peace of mind with groundbreaking privacy protections¹
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            className="text-blue-600"
                          >
                            <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                            <line x1="8" y1="21" x2="16" y2="21"></line>
                            <line x1="12" y1="17" x2="12" y2="21"></line>
                          </svg>
                        </div>
                        <div>
                          <h3 className="font-semibold text-black mb-1">
                            Ultra Retina XDR display² with ProMotion, P3 wide color, and True Tone.
                          </h3>
                          <p className="text-sm text-gray-600">Optional nano-texture glass.</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <span className="text-xs font-bold text-gray-700">M4</span>
                        </div>
                        <div>
                          <h3 className="font-semibold text-black mb-1">
                            Apple M4 chip delivers outrageous performance for pro workflows and all-day battery life³
                          </h3>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            className="text-purple-600"
                          >
                            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
                            <circle cx="12" cy="13" r="4"></circle>
                          </svg>
                        </div>
                        <div>
                          <h3 className="font-semibold text-black mb-1">
                            Pro camera with LiDAR Scanner, and Landscape 12MP Center Stage camera
                          </h3>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            className="text-green-600"
                          >
                            <rect x="2" y="4" width="20" height="16" rx="2"></rect>
                            <path d="M7 15h0M17 15h0M7 11h0M17 11h0M7 7h0M17 7h0"></path>
                          </svg>
                        </div>
                        <div>
                          <h3 className="font-semibold text-black mb-1">
                            Compatible with Apple Pencil Pro, Apple Pencil (USB-C), Magic Keyboard for iPad Pro, and
                            Smart Folio⁴
                          </h3>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4">
                      <Link href="#" className="text-blue-600 hover:underline font-medium">
                        Explore {selectedModel} further →
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Bottom Services Section */}
                <div className="border-t border-gray-200 p-8">
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="flex items-start gap-4">
                      <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          className="text-green-600"
                        >
                          <rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect>
                          <line x1="1" y1="10" x2="23" y2="10"></line>
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-black mb-1">Apple Card Monthly Installments</h4>
                        <p className="text-sm text-gray-600">
                          Pay over time, interest-free when you choose to check out with Apple Card Monthly
                          Installments.*
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          className="text-purple-600"
                        >
                          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                          <polyline points="17,8 12,3 7,8"></polyline>
                          <line x1="12" y1="3" x2="12" y2="15"></line>
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-black mb-1">Apple Trade In</h4>
                        <p className="text-sm text-gray-600">
                          Trade in your eligible device for credit toward your next purchase.**
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          className="text-blue-600"
                        >
                          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                          <circle cx="12" cy="7" r="4"></circle>
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-black mb-1">Add that personal touch.</h4>
                        <p className="text-sm text-gray-600">
                          Engrave a mix of emoji, names, initials, and numbers. All for free.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
