"use client"

import type React from "react"

import Image from "next/image"
import Link from "next/link"
import Navigation from "@/components/navigation"
import { useEffect, useState, useRef } from "react"
import type { Product } from "@/lib/types" // Import Product type
import AppleFooter from "@/components/apple-footer"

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
  const [categories, setCategories] = useState<Category[]>([]) // New state for categories
  const [loadingProducts, setLoadingProducts] = useState(true)
  const [loadingCategories, setLoadingCategories] = useState(true) // New state for loading categories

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

  // Fetch categories for product navigation
  useEffect(() => {
    const fetchCategoriesData = async () => {
      try {
        setLoadingCategories(true)
        const response = await fetch("/api/categories")
        const data = await response.json()
        if (response.ok && data.categories) {
          // Filter for root categories (parent_id is null) and sort them
          const rootCategories = data.categories
            .filter((cat: Category) => cat.parent_id === null)
            .sort((a: Category, b: Category) => a.name.localeCompare(b.name)) // Sort alphabetically
          setCategories(rootCategories)
          console.log("Fetched Categories:", rootCategories)
        } else {
          console.error("Failed to fetch categories:", data)
        }
      } catch (error) {
        console.error("Error fetching categories:", error)
      } finally {
        setLoadingCategories(false)
      }
    }
    fetchCategoriesData()
  }, [])

  useEffect(() => {
    if (typeof window === "undefined") return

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
      if (typeof window === "undefined") return // Add client-side check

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
      if (typeof window === "undefined") return // Add client-side check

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
    if (typeof window === "undefined") return // Add client-side check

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
    if (typeof window === "undefined") return // Add client-side check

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

  // Set interval to apply styles every 100ms
  const styleInterval = setInterval(applyNavbarStyles, 100)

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
                    src="/images/store-chat-specialist-icon-202506_AV4 (1).jpeg"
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
          className="flex space-x-4 md:space-x-0 px-2 md:px-0"
          style={{
            padding,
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
          {loadingCategories
            ? // Render skeletons while loading categories
              Array.from({ length: 11 }).map((_, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center animate-pulse"
                  style={{ width: "calc(20% - 16px)", minWidth: "70px", maxWidth: "150px" }}
                >
                  <div className="w-[80px] h-[80px] md:w-[110px] md:h-[110px] mb-1 md:mb-2 bg-gray-200 rounded-full"></div>
                  <div className="h-3 w-16 bg-gray-200 rounded"></div>
                </div>
              ))
            : // Render categories once loaded
              categories.map((category) => (
                <Link
                  key={category.id}
                  href={`/${getCategorySlug(category.name)}`}
                  className="flex flex-col items-center"
                  style={{ width: "calc(20% - 16px)", minWidth: "70px", maxWidth: "150px" }}
                >
                  <div className="w-[80px] h-[80px] md:w-[110px] md:h-[110px] mb-1 md:mb-2 flex items-center justify-center">
                    <div className="w-full h-full relative">
                      <Image
                        src="/placeholder.svg?height=110&width=110"
                        alt={category.name}
                        width={110}
                        height={110}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                  <span className="text-[10px] md:text-xs text-center">{category.name}</span>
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
              className="min-w-[280px] md:min-w-[400px] h-[400px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-8 z-10">
                <div className="h-[80px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(0) || "/placeholder.svg"}
                  alt={products[0]?.name || "Product"}
                  width={400}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Card 2 - Light background */}
            <div
              className="min-w-[280px] md:min-w-[400px] h-[400px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-8 z-10">
                <div className="h-[80px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(1) || "/placeholder.svg"}
                  alt={products[1]?.name || "Product"}
                  width={400}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Card 3 - Light background */}
            <div
              className="min-w-[280px] md:min-w-[400px] h-[400px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-8 z-10">
                <div className="h-[80px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(2) || "/placeholder.svg"}
                  alt={products[2]?.name || "Product"}
                  width={400}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Card 4 - Light background */}
            <div
              className="min-w-[280px] md:min-w-[400px] h-[400px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-8 z-10">
                <div className="h-[80px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(3) || "/placeholder.svg"}
                  alt={products[3]?.name || "Product"}
                  width={400}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Card 5 - Light background */}
            <div
              className="min-w-[280px] md:min-w-[400px] h-[400px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-8 z-10">
                <div className="h-[80px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(4) || "/placeholder.svg"}
                  alt={products[4]?.name || "Product"}
                  width={400}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Card 6 - Light background */}
            <div
              className="min-w-[280px] md:min-w-[400px] h-[400px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-8 z-10">
                <div className="h-[80px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(5) || "/placeholder.svg"}
                  alt={products[5]?.name || "Product"}
                  width={400}
                  height={500}
                  className="w-full h-full object-cover"
                />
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

      {/* Help is here Section */}
      <div
        ref={helpSectionRef}
        className="w-full pb-4 relative -mt-4 md:-mt-12"
        onMouseEnter={() =>
          handleSectionHover(true, isHelpAtStart, isHelpAtEnd, setShowHelpLeftArrow, setShowHelpRightArrow)
        }
        onMouseLeave={() =>
          handleSectionHover(false, isHelpAtStart, isHelpAtEnd, setShowHelpLeftArrow, setShowHelpRightArrow)
        }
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
              Помощта е тук.{" "}
              <span className="text-[#6e6e73] font-normal text-xl md:text-3xl" style={{ fontWeight: 400 }}>
                Когато и както имате нужда.
              </span>
            </h2>
          </div>

          {/* Help Cards Container - Full width with overflow */}
          <div
            ref={helpCarouselRef}
            className="flex gap-4 overflow-x-auto pb-4 -mt-3 md:-mt-16 scroll-smooth"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              padding: padding.replace("0 ", ""),
              width: "100%",
              transition: "padding-left 0.3s ease-out",
            }}
            onScroll={() => {
              checkScrollPosition(
                helpCarouselRef,
                setIsHelpAtStart,
                setIsHelpAtEnd,
                setShowHelpLeftArrow,
                setShowHelpRightArrow,
                helpSectionRef,
              )
            }}
          >
            {/* Card 1 - Light background */}
            <div
              className="min-w-[300px] md:min-w-[500px] h-[350px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-8 z-10">
                <div className="h-[80px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(6) || "/placeholder.svg"}
                  alt={products[6]?.name || "Product"}
                  width={500}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Card 3 - Light background */}
            <div
              className="min-w-[300px] md:min-w-[500px] h-[350px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-8 z-10">
                <div className="h-[80px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(7) || "/placeholder.svg"}
                  alt={products[7]?.name || "Product"}
                  width={500}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Card 4 - Light background */}
            <div
              className="min-w-[300px] md:min-w-[500px] h-[350px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-8 z-10">
                <div className="h-[80px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(8) || "/placeholder.svg"}
                  alt={products[8]?.name || "Product"}
                  width={500}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Card 5 - Light background */}
            <div
              className="min-w-[300px] md:min-w-[500px] h-[350px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-8 z-10">
                <div className="h-[80px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(9) || "/placeholder.svg"}
                  alt={products[9]?.name || "Product"}
                  width={500}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Apple-style left arrow navigation for Help section */}
          <button
            onClick={() => scrollLeftFunc(helpCarouselRef)}
            className={`hidden md:flex absolute left-4 top-1/2 transform -translate-y-8 w-16 h-16 rounded-full bg-[#e5e5e5] shadow-md items-center justify-center cursor-pointer transition-all duration-300 hover:shadow-lg ${
              showHelpLeftArrow ? "opacity-100" : "opacity-0"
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

          {/* Apple-style right arrow navigation for Help section */}
          <button
            onClick={() => scrollRightFunc(helpCarouselRef)}
            className={`hidden md:flex absolute right-4 top-1/2 transform -translate-y-8 w-16 h-16 rounded-full bg-[#e5e5e5] shadow-md items-center justify-center cursor-pointer transition-all duration-300 hover:shadow-lg ${
              showHelpRightArrow ? "opacity-100" : "opacity-0"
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

      {/* The Bulgare Section */}
      <div
        ref={diffSectionRef}
        className="w-full pb-4 relative -mt-4 md:-mt-12"
        onMouseEnter={() =>
          handleSectionHover(true, isDiffAtStart, isDiffAtEnd, setShowDiffLeftArrow, setShowDiffRightArrow)
        }
        onMouseLeave={() =>
          handleSectionHover(false, isDiffAtStart, isDiffAtEnd, setShowDiffLeftArrow, setShowDiffRightArrow)
        }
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
              Булгаре.{" "}
              <span className="text-[#6e6e73] font-normal text-xl md:text-3xl" style={{ fontWeight: 400 }}>
                Още повече причини да пазарувате при нас.
              </span>
            </h2>
          </div>

          {/* Difference Cards Container - Full width with overflow */}
          <div
            ref={diffCarouselRef}
            className="flex gap-4 overflow-x-auto pb-4 -mt-3 md:-mt-16 scroll-smooth"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              padding: padding.replace("0 ", ""),
              width: "100%",
              transition: "padding-left 0.3s ease-out",
            }}
            onScroll={() => {
              checkScrollPosition(
                diffCarouselRef,
                setIsDiffAtStart,
                setIsDiffAtEnd,
                setShowDiffLeftArrow,
                setShowDiffRightArrow,
                diffSectionRef,
              )
            }}
          >
            {/* Card 1 - Light background */}
            <div
              className="min-w-[220px] md:min-w-[300px] h-[180px] md:h-[250px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-6 z-10">
                <div className="h-[60px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(11) || "/placeholder.svg"}
                  alt={products[11]?.name || "Product"}
                  width={300}
                  height={250}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Card 2 - Light background */}
            <div
              className="min-w-[220px] md:min-w-[300px] h-[180px] md:h-[250px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-6 z-10">
                <div className="h-[60px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(12) || "/placeholder.svg"}
                  alt={products[12]?.name || "Product"}
                  width={300}
                  height={250}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Card 3 - Light background */}
            <div
              className="min-w-[220px] md:min-w-[300px] h-[180px] md:h-[250px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-6 z-10">
                <div className="h-[60px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(13) || "/placeholder.svg"}
                  alt={products[13]?.name || "Product"}
                  width={300}
                  height={250}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Card 4 - Light background */}
            <div
              className="min-w-[220px] md:min-w-[300px] h-[180px] md:h-[250px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-6 z-10">
                <div className="h-[60px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(14) || "/placeholder.svg"}
                  alt={products[14]?.name || "Product"}
                  width={300}
                  height={250}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Card 5 - Light background */}
            <div
              className="min-w-[220px] md:min-w-[300px] h-[180px] md:h-[250px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-6 z-10">
                <div className="h-[60px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(15) || "/placeholder.svg"}
                  alt={products[15]?.name || "Product"}
                  width={300}
                  height={250}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Card 6 - Light background */}
            <div
              className="min-w-[220px] md:min-w-[300px] h-[180px] md:h-[250px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-6 z-10">
                <div className="h-[60px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(16) || "/placeholder.svg"}
                  alt={products[16]?.name || "Product"}
                  width={300}
                  height={250}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Apple-style left arrow navigation for Difference section */}
          <button
            onClick={() => scrollLeftFunc(diffCarouselRef)}
            className={`hidden md:flex absolute left-4 top-1/2 transform -translate-y-8 w-16 h-16 rounded-full bg-[#e5e5e5] shadow-md items-center justify-center cursor-pointer transition-all duration-300 hover:shadow-lg ${
              showDiffLeftArrow ? "opacity-100" : "opacity-0"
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

          {/* Apple-style right arrow navigation for Difference section */}
          <button
            onClick={() => scrollRightFunc(diffCarouselRef)}
            className={`hidden md:flex absolute right-4 top-1/2 transform -translate-y-8 w-16 h-16 rounded-full bg-[#e5e5e5] shadow-md items-center justify-center cursor-pointer transition-all duration-300 hover:shadow-lg ${
              showDiffRightArrow ? "opacity-100" : "opacity-0"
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

      {/* Accessories Section */}
      <div
        ref={accSectionRef}
        className="w-full pb-8 relative -mt-4 md:-mt-12"
        onMouseEnter={() =>
          handleSectionHover(true, isAccAtStart, isAccAtEnd, setShowAccLeftArrow, setShowAccRightArrow)
        }
        onMouseLeave={() =>
          handleSectionHover(false, isAccAtStart, isAccAtEnd, setShowAccLeftArrow, setShowAccRightArrow)
        }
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
              Аксесоари.{" "}
              <span className="text-[#6e6e73] font-normal text-xl md:text-3xl" style={{ fontWeight: 400 }}>
                Основни неща, които се съчетават идеално с любимите ви устройства.
              </span>
            </h2>
          </div>

          {/* Accessories Cards Container - Full width with overflow */}
          <div
            ref={accCarouselRef}
            className="flex gap-4 overflow-x-auto pb-4 -mt-3 md:-mt-16 scroll-smooth"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              padding: padding.replace("0 ", ""),
              width: "100%",
              transition: "padding-left 0.3s ease-out",
            }}
            onScroll={() => {
              checkScrollPosition(
                accCarouselRef,
                setIsAccAtStart,
                setIsAccAtEnd,
                setShowAccLeftArrow,
                setShowAccRightArrow,
                accSectionRef,
              )
            }}
          >
            {/* Card 1 - Wider Light background */}
            <div
              className="min-w-[280px] md:min-w-[450px] h-[350px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-6 z-10">
                <div className="h-[60px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(17) || "/placeholder.svg"}
                  alt={products[17]?.name || "Product"}
                  width={450}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Card 2 - Light background */}
            <div
              className="min-w-[240px] md:min-w-[380px] h-[350px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-6 z-10">
                <div className="h-[60px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(18) || "/placeholder.svg"}
                  alt={products[18]?.name || "Product"}
                  width={300}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Card 3 - Light background */}
            <div
              className="min-w-[240px] md:min-w-[380px] h-[350px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-6 z-10">
                <div className="h-[60px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(19) || "/placeholder.svg"}
                  alt={products[19]?.name || "Product"}
                  width={300}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Card 4 - Light background */}
            <div
              className="min-w-[240px] md:min-w-[380px] h-[350px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-6 z-10">
                <div className="h-[60px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(20) || "/placeholder.svg"}
                  alt={products[20]?.name || "Product"}
                  width={300}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Card 5 - Light background */}
            <div
              className="min-w-[240px] md:min-w-[380px] h-[350px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-6 z-10">
                <div className="h-[60px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(21) || "/placeholder.svg"}
                  alt={products[21]?.name || "Product"}
                  width={300}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Card 6 - Light background */}
            <div
              className="min-w-[240px] md:min-w-[380px] h-[350px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-6 z-10">
                <div className="h-[60px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(22) || "/placeholder.svg"}
                  alt={products[22]?.name || "Product"}
                  width={300}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Card 7 - Light background */}
            <div
              className="min-w-[240px] md:min-w-[380px] h-[350px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-6 z-10">
                <div className="h-[60px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(23) || "/placeholder.svg"}
                  alt={products[23]?.name || "Product"}
                  width={300}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Card 8 - Light background */}
            <div
              className="min-w-[240px] md:min-w-[380px] h-[350px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-6 z-10">
                <div className="h-[60px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(24) || "/placeholder.svg"}
                  alt={products[24]?.name || "Product"}
                  width={300}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Card 9 - Light background */}
            <div
              className="min-w-[240px] md:min-w-[380px] h-[350px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-6 z-10">
                <div className="h-[60px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(25) || "/placeholder.svg"}
                  alt={products[25]?.name || "Product"}
                  width={300}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Card 10 - Light background */}
            <div
              className="min-w-[240px] md:min-w-[380px] h-[350px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-6 z-10">
                <div className="h-[60px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(26) || "/placeholder.svg"}
                  alt={products[26]?.name || "Product"}
                  width={300}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Card 11 - Light background */}
            <div
              className="min-w-[240px] md:min-w-[380px] h-[350px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-6 z-10">
                <div className="h-[60px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(27) || "/placeholder.svg"}
                  alt={products[27]?.name || "Product"}
                  width={300}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Card 12 - Light background */}
            <div
              className="min-w-[240px] md:min-w-[380px] h-[350px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-6 z-10">
                <div className="h-[60px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(28) || "/placeholder.svg"}
                  alt={products[28]?.name || "Product"}
                  width={300}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Apple-style left arrow navigation for Accessories section */}
          <button
            onClick={() => scrollLeftFunc(accCarouselRef)}
            className={`hidden md:flex absolute left-4 top-1/2 transform -translate-y-8 w-16 h-16 rounded-full bg-[#e5e5e5] shadow-md items-center justify-center cursor-pointer transition-all duration-300 hover:shadow-lg ${
              showAccLeftArrow ? "opacity-100" : "opacity-0"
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

          {/* Apple-style right arrow navigation for Accessories section */}
          <button
            onClick={() => scrollRightFunc(accCarouselRef)}
            className={`hidden md:flex absolute right-4 top-1/2 transform -translate-y-8 w-16 h-16 rounded-full bg-[#e5e5e5] shadow-md items-center justify-center cursor-pointer transition-all duration-300 hover:shadow-lg ${
              showAccRightArrow ? "opacity-100" : "opacity-0"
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

      {/* Audio Products Section */}
      <div
        ref={audioSectionRef}
        className="w-full pb-8 relative -mt-4 md:-mt-12"
        onMouseEnter={() =>
          handleSectionHover(true, isAudioAtStart, isAudioAtEnd, setShowAudioLeftArrow, setShowAudioRightArrow)
        }
        onMouseLeave={() =>
          handleSectionHover(false, isAudioAtStart, isAudioAtEnd, setShowAudioLeftArrow, setShowAudioRightArrow)
        }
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
              Силен и ясен.{" "}
              <span className="text-[#6e6e73] font-normal text-xl md:text-3xl" style={{ fontWeight: 400 }}>
                Несравними възможности за богат, висококачествен звук.
              </span>
            </h2>
          </div>

          {/* Audio Cards Container - Full width with overflow */}
          <div
            ref={audioCarouselRef}
            className="flex gap-4 overflow-x-auto pb-4 -mt-3 md:-mt-16 scroll-smooth"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              padding: padding.replace("0 ", ""),
              width: "100%",
              transition: "padding-left 0.3s ease-out",
            }}
            onScroll={() => {
              checkScrollPosition(
                audioCarouselRef,
                setIsAudioAtStart,
                setIsAudioAtEnd,
                setShowAudioLeftArrow,
                setShowAudioRightArrow,
                audioSectionRef,
              )
            }}
          >
            {/* Card 1 - Wider Light background */}
            <div
              className="min-w-[280px] md:min-w-[450px] h-[350px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-6 z-10">
                <div className="h-[60px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(29) || "/placeholder.svg"}
                  alt={products[29]?.name || "Product"}
                  width={450}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Card 2 - Light background */}
            <div
              className="min-w-[240px] md:min-w-[380px] h-[350px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-6 z-10">
                <div className="h-[60px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(30) || "/placeholder.svg"}
                  alt={products[30]?.name || "Product"}
                  width={300}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Card 3 - Light background */}
            <div
              className="min-w-[240px] md:min-w-[380px] h-[350px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-6 z-10">
                <div className="h-[60px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(31) || "/placeholder.svg"}
                  alt={products[31]?.name || "Product"}
                  width={300}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Card 4 - Light background */}
            <div
              className="min-w-[240px] md:min-w-[380px] h-[350px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-6 z-10">
                <div className="h-[60px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(32) || "/placeholder.svg"}
                  alt={products[32]?.name || "Product"}
                  width={300}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Card 5 - Light background */}
            <div
              className="min-w-[240px] md:min-w-[380px] h-[350px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-6 z-10">
                <div className="h-[60px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(33) || "/placeholder.svg"}
                  alt={products[33]?.name || "Product"}
                  width={300}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Card 6 - Light background */}
            <div
              className="min-w-[240px] md:min-w-[380px] h-[350px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-6 z-10">
                <div className="h-[60px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(34) || "/placeholder.svg"}
                  alt={products[34]?.name || "Product"}
                  width={300}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Card 7 - Light background */}
            <div
              className="min-w-[240px] md:min-w-[380px] h-[350px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-6 z-10">
                <div className="h-[60px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(35) || "/placeholder.svg"}
                  alt={products[35]?.name || "Product"}
                  width={300}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Card 8 - Light background */}
            <div
              className="min-w-[240px] md:min-w-[380px] h-[350px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-6 z-10">
                <div className="h-[60px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(36) || "/placeholder.svg"}
                  alt={products[36]?.name || "Product"}
                  width={300}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Card 9 - Light background */}
            <div
              className="min-w-[240px] md:min-w-[380px] h-[350px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-6 z-10">
                <div className="h-[60px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(37) || "/placeholder.svg"}
                  alt={products[37]?.name || "Product"}
                  width={300}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Card 10 - Light background */}
            <div
              className="min-w-[240px] md:min-w-[380px] h-[350px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-6 z-10">
                <div className="h-[60px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(38) || "/placeholder.svg"}
                  alt={products[38]?.name || "Product"}
                  width={300}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Card 11 - Light background */}
            <div
              className="min-w-[240px] md:min-w-[380px] h-[350px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-6 z-10">
                <div className="h-[60px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(39) || "/placeholder.svg"}
                  alt={products[39]?.name || "Product"}
                  width={300}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Card 12 - Light background */}
            <div
              className="min-w-[240px] md:min-w-[380px] h-[350px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-6 z-10">
                <div className="h-[60px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(40) || "/placeholder.svg"}
                  alt={products[40]?.name || "Product"}
                  width={300}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Apple-style left arrow navigation for Audio section */}
          <button
            onClick={() => scrollLeftFunc(audioCarouselRef)}
            className={`hidden md:flex absolute left-4 top-1/2 transform -translate-y-8 w-16 h-16 rounded-full bg-[#e5e5e5] shadow-md items-center justify-center cursor-pointer transition-all duration-300 hover:shadow-lg ${
              showAudioLeftArrow ? "opacity-100" : "opacity-0"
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

          {/* Apple-style right arrow navigation for Audio section */}
          <button
            onClick={() => scrollRightFunc(audioCarouselRef)}
            className={`hidden md:flex absolute right-4 top-1/2 transform -translate-y-8 w-16 h-16 rounded-full bg-[#e5e5e5] shadow-md items-center justify-center cursor-pointer transition-all duration-300 hover:shadow-lg ${
              showAudioRightArrow ? "opacity-100" : "opacity-0"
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

      {/* The Bulgare Experience Section */}
      <div
        ref={expSectionRef}
        className="w-full pb-8 relative -mt-4 md:-mt-12"
        onMouseEnter={() =>
          handleSectionHover(true, isExpAtStart, isExpAtEnd, setShowExpLeftArrow, setShowExpRightArrow)
        }
        onMouseLeave={() =>
          handleSectionHover(false, isExpAtStart, isExpAtEnd, setShowExpLeftArrow, setShowExpRightArrow)
        }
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
              Изживяването Булгаре.{" "}
              <span className="text-[#6e6e73] font-normal text-xl md:text-3xl" style={{ fontWeight: 400 }}>
                Правете още повече с продуктите и услугите на Булгаре.
              </span>
            </h2>
          </div>

          {/* Bulgare Experience Cards Container - Full width with overflow */}
          <div
            ref={expCarouselRef}
            className="flex gap-4 overflow-x-auto pb-4 -mt-3 md:-mt-16 scroll-smooth"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              padding: padding.replace("0 ", ""),
              width: "100%",
              transition: "padding-left 0.3s ease-out",
            }}
            onScroll={() => {
              checkScrollPosition(
                expCarouselRef,
                setIsExpAtStart,
                setIsExpAtEnd,
                setShowExpLeftArrow,
                setShowExpRightArrow,
                expSectionRef,
              )
            }}
          >
            {/* Card 1 - Light background */}
            <div
              className="min-w-[300px] md:min-w-[500px] h-[350px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-8 z-10">
                <div className="h-[80px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(41) || "/placeholder.svg"}
                  alt={products[41]?.name || "Product"}
                  width={500}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Card 3 - Light background */}
            <div
              className="min-w-[300px] md:min-w-[500px] h-[350px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-8 z-10">
                <div className="h-[80px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(42) || "/placeholder.svg"}
                  alt={products[42]?.name || "Product"}
                  width={500}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Card 4 - Light background */}
            <div
              className="min-w-[300px] md:min-w-[500px] h-[350px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-8 z-10">
                <div className="h-[80px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(43) || "/placeholder.svg"}
                  alt={products[43]?.name || "Product"}
                  width={500}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Card 4 - Light background */}
            <div
              className="min-w-[300px] md:min-w-[500px] h-[350px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-8 z-10">
                <div className="h-[80px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(44) || "/placeholder.svg"}
                  alt={products[44]?.name || "Product"}
                  width={500}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Card 5 - Light background */}
            <div
              className="min-w-[300px] md:min-w-[500px] h-[350px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-8 z-10">
                <div className="h-[80px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(45) || "/placeholder.svg"}
                  alt={products[45]?.name || "Product"}
                  width={500}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Apple-style left arrow navigation for Bulgare Experience section */}
          <button
            onClick={() => scrollLeftFunc(expCarouselRef)}
            className={`hidden md:flex absolute left-4 top-1/2 transform -translate-y-8 w-16 h-16 rounded-full bg-[#e5e5e5] shadow-md items-center justify-center cursor-pointer transition-all duration-300 hover:shadow-lg ${
              showExpLeftArrow ? "opacity-100" : "opacity-0"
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

          {/* Apple-style right arrow navigation for Bulgare Experience section */}
          <button
            onClick={() => scrollRightFunc(expCarouselRef)}
            className={`hidden md:flex absolute right-4 top-1/2 transform -translate-y-8 w-16 h-16 rounded-full bg-[#e5e5e5] shadow-md items-center justify-center cursor-pointer transition-all duration-300 hover:shadow-lg ${
              showExpRightArrow ? "opacity-100" : "opacity-0"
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

      {/* Special Savings Section */}
      <div
        ref={savingsSectionRef}
        className="w-full pb-8 relative -mt-4 md:-mt-12"
        onMouseEnter={() =>
          handleSectionHover(true, isSavingsAtStart, isSavingsAtEnd, setShowSavingsLeftArrow, setShowSavingsRightArrow)
        }
        onMouseLeave={() =>
          handleSectionHover(false, isSavingsAtStart, isSavingsAtEnd, setShowSavingsLeftArrow, setShowSavingsRightArrow)
        }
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
              Специални спестявания.{" "}
              <span className="text-[#6e6e73] font-normal text-xl md:text-3xl" style={{ fontWeight: 400 }}>
                Оферти от оператори на Булгаре и ексклузивни спестявания за училище, бизнес и други.
              </span>
            </h2>
          </div>

          {/* Special Savings Cards Container - Full width with overflow */}
          <div
            ref={savingsCarouselRef}
            className="flex gap-4 overflow-x-auto pb-4 -mt-3 md:-mt-16 scroll-smooth"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              padding: padding.replace("0 ", ""),
              width: "100%",
              transition: "padding-left 0.3s ease-out",
            }}
            onScroll={() => {
              checkScrollPosition(
                savingsCarouselRef,
                setIsSavingsAtStart,
                setIsSavingsAtEnd,
                setShowSavingsLeftArrow,
                setShowSavingsRightArrow,
                savingsSectionRef,
              )
            }}
          >
            {/* Card 1 - Light background */}
            <div
              className="min-w-[300px] md:min-w-[500px] h-[350px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-8 z-10">
                <div className="h-[80px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(46) || "/placeholder.svg"}
                  alt={products[46]?.name || "Product"}
                  width={500}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Card 3 - Light background */}
            <div
              className="min-w-[300px] md:min-w-[500px] h-[350px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-8 z-10">
                <div className="h-[80px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(47) || "/placeholder.svg"}
                  alt={products[47]?.name || "Product"}
                  width={500}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Card 4 - Light background */}
            <div
              className="min-w-[300px] md:min-w-[500px] h-[350px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-8 z-10">
                <div className="h-[80px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(48) || "/placeholder.svg"}
                  alt={products[48]?.name || "Product"}
                  width={500}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Card 5 - Light background */}
            <div
              className="min-w-[300px] md:min-w-[500px] h-[350px] md:h-[500px] bg-[#f5f5f7] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 ease-in-out cursor-pointer relative"
              style={{
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                transform: "scale(1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01) translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)"
              }}
            >
              <div className="absolute inset-0 p-8 z-10">
                <div className="h-[80px]"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={getProductImage(49) || "/placeholder.svg"}
                  alt={products[49]?.name || "Product"}
                  width={500}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Apple-style left arrow navigation for Special Savings section */}
          <button
            onClick={() => scrollLeftFunc(savingsCarouselRef)}
            className={`hidden md:flex absolute left-4 top-1/2 transform -translate-y-8 w-16 h-16 rounded-full bg-[#e5e5e5] shadow-md items-center justify-center cursor-pointer transition-all duration-300 hover:shadow-lg ${
              showSavingsLeftArrow ? "opacity-100" : "opacity-0"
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

          {/* Apple-style right arrow navigation for Special Savings section */}
          <button
            onClick={() => scrollRightFunc(savingsCarouselRef)}
            className={`hidden md:flex absolute right-4 top-1/2 transform -translate-y-8 w-16 h-16 rounded-full bg-[#e5e5e5] shadow-md items-center justify-center cursor-pointer transition-all duration-300 hover:shadow-lg ${
              showSavingsRightArrow ? "opacity-100" : "opacity-0"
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

      {/* Quick Links Section */}
      <div className="w-full pb-6 md:pb-8 -mt-4 md:-mt-12">
        <div
          style={{
            padding,
            fontFamily:
              '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Helvetica Neue", Helvetica, Arial, sans-serif',
          }}
        >
          <h2 className="text-xl md:text-2xl font-semibold pt-2 md:pt-4 pb-2 md:pb-4" style={{ fontWeight: 600 }}>
            Бързи връзки
          </h2>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/store/find"
              className="inline-flex items-center px-3 md:px-4 py-1.5 md:py-2 rounded-full border border-black text-xs md:text-sm transition-all duration-300 hover:bg-black hover:text-white group"
            >
              Намерете магазин
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="ml-1 transition-colors duration-300 group-hover:stroke-white"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="9 6 15 12 9 18" transform="rotate(70, 12, 12)"></polyline>
              </svg>
            </Link>
            <Link
              href="/store/order-status"
              className="inline-flex items-center px-3 md:px-4 py-1.5 md:py-2 rounded-full border border-black text-xs md:text-sm transition-all duration-300 hover:bg-black hover:text-white group"
            >
              Статус на поръчка
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="ml-1 transition-colors duration-300 group-hover:stroke-white"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="9 6 15 12 9 18" transform="rotate(70, 12, 12)"></polyline>
              </svg>
            </Link>
            <Link
              href="/store/help"
              className="inline-flex items-center px-3 md:px-4 py-1.5 md:py-2 rounded-full border border-black text-xs md:text-sm transition-all duration-300 hover:bg-black hover:text-white group"
            >
              Помощ при пазаруване
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="ml-1 transition-colors duration-300 group-hover:stroke-white"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="9 6 15 12 9 18" transform="rotate(70, 12, 12)"></polyline>
              </svg>
            </Link>
            <Link
              href="/store/returns"
              className="inline-flex items-center px-3 md:px-4 py-1.5 md:py-2 rounded-full border border-black text-xs md:text-sm transition-all duration-300 hover:bg-black hover:text-white group"
            >
              Връщания
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="ml-1 transition-colors duration-300 group-hover:stroke-white"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="9 6 15 12 9 18" transform="rotate(70, 12, 12)"></polyline>
              </svg>
            </Link>
            <Link
              href="/store/saved-items"
              className="inline-flex items-center px-3 md:px-4 py-1.5 md:py-2 rounded-full border border-black text-xs md:text-sm transition-all duration-300 hover:bg-black hover:text-white group"
            >
              Вашите запазени
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="ml-1 transition-colors duration-300 group-hover:stroke-white"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="9 6 15 12 9 18" transform="rotate(70, 12, 12)"></polyline>
              </svg>
            </Link>
          </div>
        </div>
      </div>
      <AppleFooter />
    </main>
  )
}
