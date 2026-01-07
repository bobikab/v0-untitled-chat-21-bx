"use client"

import type React from "react"

import Image from "next/image"
import Link from "next/link"
import Navigation from "@/components/navigation"
import { useEffect, useState, useRef } from "react"
import { useParams, useRouter } from "next/navigation"
import type { Product } from "@/lib/types"

interface Category {
  id: number
  name: string
  parent_id: number | null
  product_count: number
  children?: Category[]
}

interface CategoryResponse {
  category: Category
  breadcrumbs: Category[]
  subcategories: Category[]
  productCount: number
}

interface ProductsResponse {
  products: Product[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export default function StoreCategoryPage() {
  const params = useParams()
  const router = useRouter()
  const categorySlug = Array.isArray(params.category) ? params.category.join("/") : params.category || ""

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
  const [categories, setCategories] = useState<Category[]>([])
  const [categoryData, setCategoryData] = useState<CategoryResponse | null>(null)
  const [loadingProducts, setLoadingProducts] = useState(true)
  const [loadingCategories, setLoadingCategories] = useState(true)
  const [categoryLoading, setCategoryLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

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

  // Fetch category data
  const fetchCategoryData = async () => {
    try {
      setCategoryLoading(true)
      setError(null)
      console.log("Fetching category data for:", categorySlug)
      const response = await fetch(`/api/category/${categorySlug}`)
      const data: CategoryResponse = await response.json()
      if (response.ok) {
        console.log("Category data received:", data)
        setCategoryData(data)
      } else {
        console.error("Failed to fetch category:", data)
        setError("Category not found")
        setCategoryData(null)
      }
    } catch (error) {
      console.error("Error fetching category:", error)
      setError("Failed to load category")
      setCategoryData(null)
    } finally {
      setCategoryLoading(false)
    }
  }

  // Fetch products for the category
  const fetchProductsData = async () => {
    try {
      setLoadingProducts(true)
      const categoryId = categoryData?.category?.id
      if (categoryId) {
        const response = await fetch(`/api/products?categoryId=${categoryId}&limit=60`)
        const data: ProductsResponse = await response.json()
        if (response.ok && data.products) {
          setProducts(data.products)
          console.log("Fetched Products for category:", data.products)
        } else {
          console.error("Failed to fetch products:", data)
        }
      }
    } catch (error) {
      console.error("Error fetching products:", error)
    } finally {
      setLoadingProducts(false)
    }
  }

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

  // Fetch category data when component mounts or slug changes
  useEffect(() => {
    if (categorySlug) {
      fetchCategoryData()
    }
  }, [categorySlug])

  // Fetch products when category data is available
  useEffect(() => {
    if (categoryData && !categoryLoading) {
      fetchProductsData()
    }
  }, [categoryData, categoryLoading])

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

  // Helper function to handle product click
  const handleProductClick = (productId: number) => {
    router.push(`/product/${productId}`)
  }

  // Helper function to format price
  const formatPrice = (price: number, currency = "BGN") => {
    return `${price.toFixed(2)} ${currency}`
  }

  if (categoryLoading) {
    return (
      <div className="min-h-screen bg-white dark:bg-black flex items-center justify-center">
        <div className="loading-spinner"></div>
        <span className="ml-3 text-[#1d1d1f] dark:text-white">Loading category...</span>
      </div>
    )
  }

  if (error && !categoryData) {
    return (
      <div className="min-h-screen bg-white dark:bg-black flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-[#1d1d1f] dark:text-white mb-4">Category Not Found</h1>
          <p className="text-[#86868b] mb-4">{error}</p>
          <Link href="/store" className="text-[#0071e3] hover:underline">
            Back to Store
          </Link>
        </div>
      </div>
    )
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
              <span>{categoryData?.category?.name || "Category"}.</span>{" "}
              <span className="text-3xl md:text-4xl lg:text-5xl text-[#6e6e73]">
                Открийте най-добрите продукти в тази категория.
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
                  href={`/store/${getCategorySlug(category.name)}`}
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

      {/* Category Products Section */}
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
              {categoryData?.category?.name || "Category"} продукти.{" "}
              <span className="text-[#6e6e73] font-normal text-xl md:text-3xl" style={{ fontWeight: 400 }}>
                Разгледайте нашата селекция от {categoryData?.productCount || 0} продукта.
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
            {loadingProducts ? (
              // Loading skeletons
              Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="min-w-[280px] md:min-w-[400px] h-[400px] md:h-[500px] bg-gray-200 rounded-2xl md:rounded-3xl animate-pulse"
                />
              ))
            ) : products.length === 0 ? (
              // No products message
              <div className="min-w-full flex items-center justify-center h-[400px]">
                <div className="text-center">
                  <p className="text-xl text-[#86868b]">Няма налични продукти в тази категория</p>
                  <Link href="/store" className="text-[#0071e3] hover:underline mt-2 inline-block">
                    Обратно към магазина
                  </Link>
                </div>
              </div>
            ) : (
              // Render actual products
              products
                .slice(0, 12)
                .map((product, index) => (
                  <div
                    key={product.id}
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
                    onClick={() => handleProductClick(product.id)}
                  >
                    <div className="absolute inset-0 p-8 z-10">
                      <div className="h-[80px]"></div>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Image
                        src={product.image_urls?.[0] || "/placeholder.svg"}
                        alt={product.name}
                        width={400}
                        height={500}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/50 to-transparent">
                      <h3 className="text-white text-lg font-medium mb-2">{product.name}</h3>
                      <p className="text-white/90 text-sm">
                        {formatPrice(product.original_client_price * 1.2, product.currency)}
                      </p>
                    </div>
                  </div>
                ))
            )}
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

      {/* View All Products Button */}
      {products.length > 0 && (
        <div className="w-full pb-8 flex justify-center">
          <Link
            href={`/${categorySlug}`}
            className="inline-flex items-center px-6 py-3 bg-[#0071e3] text-white rounded-full hover:bg-[#0056b3] transition-colors duration-300"
          >
            Вижте всички {categoryData?.productCount || 0} продукта
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="ml-2"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </Link>
        </div>
      )}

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
            {/* Help Cards with random products */}
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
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
                    src={getProductImage(index + 6) || "/placeholder.svg"}
                    alt="Help"
                    width={500}
                    height={500}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            ))}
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
    </main>
  )
}
