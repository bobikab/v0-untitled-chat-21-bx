"use client"

import type React from "react"

import { useEffect, useState, useRef } from "react"
import Navigation from "@/components/navigation"
import CountrySelector from "@/components/country-selector"
import { ChevronDown } from "lucide-react"
import BulgareFooter from "@/components/apple-footer"
import Link from "next/link"
import { useTheme } from "@/components/theme-provider"
import ServiceBenefits from "@/components/service-benefits"

export default function AccessoriesSimplifiedPage() {
  // Add state to track "Browse all" dropdown visibility
  const [showBrowseDropdown, setShowBrowseDropdown] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  // Add this with the other state variables at the top of the component
  const [showAdditionalCategories, setShowAdditionalCategories] = useState(false)

  // Add state for product carousel navigation
  const [showProductRightArrow, setShowProductRightArrow] = useState(false)
  const [showProductLeftArrow, setShowProductLeftArrow] = useState(false)
  const [isProductAtEnd, setIsProductAtEnd] = useState(false)
  const [isProductAtStart, setIsProductAtStart] = useState(true)

  const productCarouselRef = useRef<HTMLDivElement>(null)
  const productSectionRef = useRef<HTMLDivElement>(null)

  // iPhone accessories carousel state and refs
  const [showIPhoneRightArrow, setShowIPhoneRightArrow] = useState(false)
  const [showIPhoneLeftArrow, setShowIPhoneLeftArrow] = useState(false)
  const [isIPhoneAtEnd, setIsIPhoneAtEnd] = useState(false)
  const [isIPhoneAtStart, setIsIPhoneAtStart] = useState(true)
  const [iPhoneActivePage, setIPhoneActivePage] = useState(0)
  const iPhoneCarouselRef = useRef<HTMLDivElement>(null)
  const iPhoneSectionRef = useRef<HTMLDivElement>(null)

  // Mac accessories carousel state and refs
  const [showMacRightArrow, setShowMacRightArrow] = useState(false)
  const [showMacLeftArrow, setShowMacLeftArrow] = useState(false)
  const [isMacAtEnd, setIsMacAtEnd] = useState(false)
  const [isMacAtStart, setIsMacAtStart] = useState(true)
  const [macActivePage, setMacActivePage] = useState(0)
  const macCarouselRef = useRef<HTMLDivElement>(null)
  const macSectionRef = useRef<HTMLDivElement>(null)

  const { theme } = useTheme()

  // Close country selector when page loads and make navbar non-sticky
  useEffect(() => {
    // Set the CSS variable to hide the country selector
    document.documentElement.style.setProperty("--country-selector-height", "0px")

    // Find the country selector element and completely remove it
    const selectorElement = document.querySelector("[data-country-selector]")
    if (selectorElement) {
      selectorElement.style.display = "none"
      selectorElement.style.height = "0"
    }

    // Add custom style for navbar on this page only
    const navElement = document.querySelector("nav")
    if (navElement) {
      navElement.style.backgroundColor = "#fbfbfd"
      // Make navbar non-sticky by changing position from fixed to relative
      navElement.style.position = "relative"
      navElement.style.top = "0"
      navElement.style.marginTop = "0"
    }

    // Remove any potential top margin/padding from the body and html
    document.body.style.marginTop = "0"
    document.body.style.paddingTop = "0"
    document.documentElement.style.marginTop = "0"
    document.documentElement.style.paddingTop = "0"

    // Update the handleClickOutside function to include the browse dropdown
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement
      if (!target.closest(".sort-dropdown") && !target.closest(".browse-all-dropdown")) {
        setShowBrowseDropdown(false)
      }
    }

    // Add scroll event listener to detect when user scrolls
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    window.addEventListener("scroll", handleScroll)

    // Check scroll position for product carousel
    if (productCarouselRef.current) {
      productCarouselRef.current.addEventListener("scroll", () =>
        checkScrollPosition(
          productCarouselRef,
          setIsProductAtStart,
          setIsProductAtEnd,
          setShowProductLeftArrow,
          setShowProductRightArrow,
          productSectionRef,
        ),
      )
      // Initial check
      checkScrollPosition(
        productCarouselRef,
        setIsProductAtStart,
        setIsProductAtEnd,
        setShowProductLeftArrow,
        setShowProductRightArrow,
        productSectionRef,
      )
    }

    // Check scroll position for iPhone carousel
    let handleIPhoneScroll: () => void
    if (iPhoneCarouselRef.current) {
      handleIPhoneScroll = () => {
        // Check if we're at the start or end of the carousel
        if (iPhoneCarouselRef.current) {
          const { scrollLeft, scrollWidth, clientWidth } = iPhoneCarouselRef.current

          // Check if at start
          const newIsAtStart = scrollLeft <= 10
          setIsIPhoneAtStart(newIsAtStart)

          // Calculate total pages based on content width
          const totalPages = Math.ceil(scrollWidth / clientWidth)

          // Calculate current page (0-based)
          const cardWidth = 320 + 24 // card width + gap
          const newActivePage = Math.min(Math.floor(scrollLeft / (cardWidth * 2)), 3)

          // Check if at end - only if we're on the last page
          const newIsAtEnd = newActivePage >= totalPages - 1 || scrollLeft + clientWidth >= scrollWidth - 10
          setIsIPhoneAtEnd(newIsAtEnd)

          // Update arrow visibility if section is being hovered
          if (iPhoneSectionRef.current && iPhoneSectionRef.current.matches(":hover")) {
            setShowIPhoneLeftArrow(!newIsAtStart)
            // Always show right arrow if we're not at the last page according to dots
            setShowIPhoneRightArrow(newActivePage < 3)
          }

          if (newActivePage !== iPhoneActivePage) {
            setIPhoneActivePage(newActivePage)
          }
        }
      }

      iPhoneCarouselRef.current.addEventListener("scroll", handleIPhoneScroll)

      // Initial check
      handleIPhoneScroll()
    }

    // Check scroll position for Mac carousel
    let handleMacScroll: () => void
    if (macCarouselRef.current) {
      handleMacScroll = () => {
        // Check if we're at the start or end of the carousel
        if (macCarouselRef.current) {
          const { scrollLeft, scrollWidth, clientWidth } = macCarouselRef.current

          // Check if at start
          const newIsAtStart = scrollLeft <= 10
          setIsMacAtStart(newIsAtStart)

          // Calculate total pages based on content width
          const totalPages = Math.ceil(scrollWidth / clientWidth)

          // Calculate current page (0-based)
          const cardWidth = 320 + 24 // card width + gap
          const newActivePage = Math.min(Math.floor(scrollLeft / (cardWidth * 2)), 3)

          // Check if at end - only if we're on the last page
          const newIsAtEnd = newActivePage >= totalPages - 1 || scrollLeft + clientWidth >= scrollWidth - 10
          setIsMacAtEnd(newIsAtEnd)

          // Update arrow visibility if section is being hovered
          if (macSectionRef.current && macSectionRef.current.matches(":hover")) {
            setShowMacLeftArrow(!newIsAtStart)
            // Always show right arrow if we're not at the last page according to dots
            setShowMacRightArrow(newActivePage < 3)
          }

          if (newActivePage !== macActivePage) {
            setMacActivePage(newActivePage)
          }
        }
      }

      macCarouselRef.current.addEventListener("scroll", handleMacScroll)

      // Initial check
      handleMacScroll()
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
      window.removeEventListener("scroll", handleScroll)

      // Remove scroll event listener for product carousel
      if (productCarouselRef.current) {
        productCarouselRef.current.removeEventListener("scroll", () =>
          checkScrollPosition(
            productCarouselRef,
            setIsProductAtStart,
            setIsProductAtEnd,
            setShowProductLeftArrow,
            setShowProductRightArrow,
            productSectionRef,
          ),
        )
      }

      // Add this to your cleanup function
      if (iPhoneCarouselRef.current) {
        iPhoneCarouselRef.current.removeEventListener("scroll", handleIPhoneScroll)
      }
      if (macCarouselRef.current) {
        macCarouselRef.current.removeEventListener("scroll", handleMacScroll)
      }
    }
  }, [])

  // Function to scroll carousel
  const scrollRight = (
    ref: React.RefObject<HTMLDivElement>,
    setActivePage: React.Dispatch<React.SetStateAction<number>>,
    currentPage: number,
  ) => {
    if (ref.current) {
      const scrollAmount = 400 + 16 // default card width + gap
      ref.current.scrollBy({ left: scrollAmount, behavior: "smooth" })

      // Update the active page
      const nextPage = Math.min(currentPage + 1, 3) // Limit to max 4 pages (0-3)
      setActivePage(nextPage)
    }
  }

  const scrollLeft = (
    ref: React.RefObject<HTMLDivElement>,
    setActivePage: React.Dispatch<React.SetStateAction<number>>,
    currentPage: number,
  ) => {
    if (ref.current) {
      const scrollAmount = 400 + 16 // default card width + gap
      ref.current.scrollBy({ left: -scrollAmount, behavior: "smooth" })

      // Update the active page
      const prevPage = Math.max(currentPage - 1, 0) // Prevent negative pages
      setActivePage(prevPage)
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

  // Update arrow visibility based on section hover and scroll position
  const handleSectionHover = (
    isHovering: boolean,
    isAtStart: boolean,
    isAtEnd: boolean,
    setShowLeftArrow: React.Dispatch<React.SetStateAction<boolean>>,
    setShowRightArrow: React.Dispatch<React.SetStateAction<boolean>>,
    currentPage: number,
    totalPages = 4,
  ) => {
    if (isHovering) {
      setShowLeftArrow(!isAtStart)
      // Show right arrow if not on the last page according to pagination dots
      setShowRightArrow(currentPage < totalPages - 1)
    } else {
      setShowLeftArrow(false)
      setShowRightArrow(false)
    }
  }

  // Function to handle pagination dot clicks
  const handleIPhoneDotClick = (index: number) => {
    if (iPhoneCarouselRef.current) {
      const cardWidth = 320 + 24 // card width + gap
      const scrollPosition = index * cardWidth * 4 // 4 cards per page
      iPhoneCarouselRef.current.scrollTo({ left: scrollPosition, behavior: "smooth" })
      setIPhoneActivePage(index)
    }
  }

  const handleMacDotClick = (index: number) => {
    if (macCarouselRef.current) {
      const cardWidth = 320 + 24 // card width + gap
      const scrollPosition = index * cardWidth * 4 // 4 cards per page
      macCarouselRef.current.scrollTo({ left: scrollPosition, behavior: "smooth" })
      setMacActivePage(index)
    }
  }

  return (
    <>
      {/* Custom style for navbar on accessories page */}
      <style jsx global>{`
        body, html {
          margin-top: 0 !important;
          padding-top: 0 !important;
        }
        .accessories-page nav {
          background-color: #fbfbfd !important;
          position: relative !important;
          top: auto !important;
          margin-top: 0 !important;
        }
        .accessories-page nav:before {
          background-color: #fbfbfd !important;
        }
        [data-country-selector] {
          display: none !important;
          height: 0 !important;
        }

        /* Add this to the existing styles */
        .accessories-page {
          position: relative;
          z-index: 10; /* Lower z-index than navigation */
        }
        
        /* Navigation typically has z-index of 50 or higher, so we need to ensure our page content stays below */
        nav, .navigation-dropdown {
          z-index: 50 !important;
        }
        
        /* Ensure the blur overlay doesn't interfere with navigation */
        .blur-overlay {
          z-index: 20 !important; /* Higher than page content but lower than navigation */
        }
        
        /* Fixed header styles - using fixed instead of sticky for more reliable behavior */
        .header-container {
          position: relative;
          height: auto;
          width: 100%;
        }
        
        .fixed-header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          width: 100%;
          z-index: 40;
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          background-color: rgba(251, 251, 253, 0.8) !important;
        }
        
        .fixed-header.scrolled {
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        }
        
        .dark .fixed-header {
          background-color: rgba(29, 29, 31, 0.8) !important;
        }
        
        /* Add padding to prevent content jump when header becomes fixed */
        .header-spacer {
          height: 0;
        }
        
        .header-spacer.active {
          height: 44px; /* Match the height of your header */
        }
        
        /* Fixed dropdown styles */
        .dropdown-container {
          position: relative;
        }
        
        .fixed-dropdown {
          position: fixed;
          top: 44px; /* Height of the header */
          left: 0;
          right: 0;
          width: 100%;
          z-index: 39;
        }
        
        /* Color dot styles */
        .color-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          display: inline-block;
          margin: 0 2px;
        }
        
        /* Carousel navigation */
        .carousel-nav {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background-color: rgba(210, 210, 215, 0.64);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }
        
        .carousel-nav:hover {
          background-color: rgba(210, 210, 215, 0.8);
        }
        
        /* Pagination dots */
        .pagination-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background-color: #d2d2d7;
          display: inline-block;
          margin: 0 4px;
          cursor: pointer;
          transition: background-color 0.3s ease, transform 0.2s ease;
          border: none;
          padding: 0;
        }

        .pagination-dot:hover {
          transform: scale(1.2);
        }
        
        .pagination-dot.active {
          background-color: #1d1d1f;
          transform: scale(1.2);
        }
        
        .dark .pagination-dot.active {
          background-color: #f5f5f7;
        }
        
        /* Hide scrollbar for WebKit browsers */
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        
        /* Hide scrollbar for IE, Edge, and Firefox */
        .hide-scrollbar {
          -ms-overflow-style: none;  /* IE and Edge */
          scrollbar-width: none;  /* Firefox */
        }

        /* Add these animation styles to the existing style jsx global block */
        .categories-transition {
          transition: all 0.5s cubic-bezier(0.33, 1, 0.68, 1);
          overflow: hidden;
          opacity: 1;
          max-height: 500px; /* Large enough to contain content */
          transform-origin: top center;
          transform: translateY(0);
        }

        .categories-transition.hidden {
          max-height: 0;
          opacity: 0;
          margin-top: 0;
          padding-top: 0;
          transform: translateY(-10px);
          pointer-events: none;
        }

        .show-more-button {
          transition: all 0.3s ease-out;
        }

        .show-more-icon {
          transition: transform 0.5s cubic-bezier(0.33, 1, 0.68, 1);
        }

        .divider-line {
          transition: opacity 0.3s ease-out;
        }
        
        /* Service benefits section styles */
        .service-benefits {
          background-color: #f5f5f7;
          padding: 60px 0;
        }
        
        .dark .service-benefits {
          background-color: #151516;
        }
        
        .service-benefits-container {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
          max-width: 980px;
          margin: 0 auto;
          padding: 0 20px;
        }
        
        @media (max-width: 990px) {
          .service-benefits-container {
            grid-template-columns: repeat(2, 1fr);
            gap: 40px 20px;
          }
        }
        
        @media (max-width: 640px) {
          .service-benefits-container {
            grid-template-columns: 1fr;
            gap: 40px;
          }
        }
        
        .service-benefit {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }
        
        .service-benefit-icon {
          width: 52px;
          height: 52px;
          margin-bottom: 16px;
        }
        
        .service-benefit-title {
          font-size: 21px;
          font-weight: 600;
          margin-bottom: 8px;
          color: #1d1d1f;
        }
        
        .dark .service-benefit-title {
          color: #f5f5f7;
        }
        
        .service-benefit-description {
          font-size: 14px;
          line-height: 1.4;
          color: #1d1d1f;
          margin-bottom: 12px;
        }
        
        .dark .service-benefit-description {
          color: #f5f5f7;
        }
        
        .service-benefit-link {
          font-size: 14px;
          color: #0066cc;
          text-decoration: none;
        }
        
        .service-benefit-link:hover {
          text-decoration: underline;
        }
      `}</style>
      <main className="accessories-page min-h-screen bg-white dark:bg-black mt-0 pt-0">
        {/* Country Selector (will be completely removed) */}
        <div data-country-selector className="hidden h-0">
          <CountrySelector />
        </div>

        {/* Navigation */}
        <Navigation />

        {/* Main content with NO spacing */}
        <div className="pt-0 mt-0">
          {/* Header container */}
          <div className="header-container">
            {/* Category Header - updated with fixed positioning */}
            <div
              className={`border-b border-[#d2d2d7] dark:border-[#424245] bg-[#fbfbfd] dark:bg-[#fbfbfd] accessories-header ${
                isScrolled ? "fixed-header scrolled" : ""
              }`}
            >
              <div className="max-w-[980px] mx-auto px-4 sm:px-6 py-2 flex justify-between items-center">
                <div
                  className={`${
                    showBrowseDropdown ? "border border-[#0066CC]" : ""
                  } rounded-md px-3 py-1 flex justify-between items-center w-full`}
                >
                  <h1 className="text-[24px] font-semibold text-[#1d1d1f] dark:text-white">Accessories</h1>
                  <div className="relative browse-all-dropdown">
                    <button
                      className="text-[12px] text-[#49494c] dark:text-[#49494c] hover:underline flex items-center"
                      onClick={() => setShowBrowseDropdown(!showBrowseDropdown)}
                    >
                      Browse all <ChevronDown className={`ml-1 w-3 h-3 ${showBrowseDropdown ? "rotate-180" : ""}`} />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Spacer div to prevent content jump when header becomes fixed */}
            <div className={`header-spacer ${isScrolled ? "active" : ""}`}></div>
          </div>

          {/* Dropdown container */}
          <div className="dropdown-container">
            {/* Browse All Dropdown Menu - updated to work with fixed header */}
            <div
              className={`${isScrolled ? "fixed-dropdown" : "absolute left-0 right-0 w-full"} z-40 ${
                showBrowseDropdown ? "block" : "hidden"
              }`}
              style={{
                backgroundColor: theme === "dark" ? "#1d1d1f" : "#fbfbfd",
                boxShadow: theme === "dark" ? "none" : "0 4px 10px rgba(0, 0, 0, 0.05)",
              }}
            >
              <div className="max-w-[980px] mx-auto px-4 sm:px-6 py-6">
                <div className="grid grid-cols-2 gap-x-12">
                  {/* Shop by Product */}
                  <div>
                    <h3 className="text-[11px] text-[#86868b] font-normal mb-3">Shop by Product</h3>
                    <ul className="space-y-[8px]">
                      <li>
                        <Link
                          href="#"
                          className="text-[14px] font-normal text-[#1d1d1f] dark:text-[#f5f5f7] hover:text-[#0071e3] dark:hover:text-white"
                        >
                          Mac
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="#"
                          className="text-[14px] font-normal text-[#1d1d1f] dark:text-[#f5f5f7] hover:text-[#0071e3] dark:hover:text-white"
                        >
                          iPad
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="#"
                          className="text-[14px] font-normal text-[#1d1d1f] dark:text-[#f5f5f7] hover:text-[#0071e3] dark:hover:text-white"
                        >
                          iPhone
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="#"
                          className="text-[14px] font-normal text-[#1d1d1f] dark:text-[#f5f5f7] hover:text-[#0071e3] dark:hover:text-white"
                        >
                          Watch
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="#"
                          className="text-[14px] font-normal text-[#1d1d1f] dark:text-[#f5f5f7] hover:text-[#0071e3] dark:hover:text-white"
                        >
                          Apple Vision Pro
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="#"
                          className="text-[14px] font-normal text-[#1d1d1f] dark:text-[#f5f5f7] hover:text-[#0071e3] dark:hover:text-white"
                        >
                          TV & Home
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="#"
                          className="text-[14px] font-normal text-[#1d1d1f] dark:text-[#f5f5f7] hover:text-[#0071e3] dark:hover:text-white"
                        >
                          All products
                        </Link>
                      </li>
                    </ul>
                  </div>

                  {/* Shop by Category */}
                  <div>
                    <h3 className="text-[11px] text-[#86868b] font-normal mb-3">Shop by Category</h3>
                    <div className="grid grid-cols-2 gap-x-6">
                      <ul className="space-y-[8px]">
                        <li>
                          <Link
                            href="#"
                            className="text-[14px] font-normal text-[#1d1d1f] dark:text-[#f5f5f7] hover:text-[#0071e3] dark:hover:text-white"
                          >
                            AirTag and Accessories
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="#"
                            className="text-[14px] font-normal text-[#1d1d1f] dark:text-[#f5f5f7] hover:text-[#0071e3] dark:hover:text-white"
                          >
                            Apple Vision Pro
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="#"
                            className="text-[14px] font-normal text-[#1d1d1f] dark:text-[#f5f5f7] hover:text-[#0071e3] dark:hover:text-white"
                          >
                            Apple Watch Bands
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="#"
                            className="text-[14px] font-normal text-[#1d1d1f] dark:text-[#f5f5f7] hover:text-[#0071e3] dark:hover:text-white"
                          >
                            Cases & Protection
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="#"
                            className="text-[14px] font-normal text-[#1d1d1f] dark:text-[#f5f5f7] hover:text-[#0071e3] dark:hover:text-white"
                          >
                            Charging Essentials
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="#"
                            className="text-[14px] font-normal text-[#1d1d1f] dark:text-[#f5f5f7] hover:text-[#0071e3] dark:hover:text-white"
                          >
                            Creative Tools
                          </Link>
                        </li>
                      </ul>
                      <ul className="space-y-[8px]">
                        <li>
                          <Link
                            href="#"
                            className="text-[14px] font-normal text-[#1d1d1f] dark:text-[#f5f5f7] hover:text-[#0071e3] dark:hover:text-white"
                          >
                            Gaming
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="#"
                            className="text-[14px] font-normal text-[#1d1d1f] dark:text-[#f5f5f7] hover:text-[#0071e3] dark:hover:text-white"
                          >
                            Headphones & Speakers
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="#"
                            className="text-[14px] font-normal text-[#1d1d1f] dark:text-[#f5f5f7] hover:text-[#0071e3] dark:hover:text-white"
                          >
                            Health & Fitness
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="#"
                            className="text-[14px] font-normal text-[#1d1d1f] dark:text-[#f5f5f7] hover:text-[#0071e3] dark:hover:text-white"
                          >
                            Home Office
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="#"
                            className="text-[14px] font-normal text-[#1d1d1f] dark:text-[#f5f5f7] hover:text-[#0071e3] dark:hover:text-white"
                          >
                            MagSafe
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="#"
                            className="text-[14px] font-normal text-[#1d1d1f] dark:text-[#f5f5f7] hover:text-[#0071e3] dark:hover:text-white"
                          >
                            Mice & Keyboards
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Blur overlay for Browse All dropdown */}
          {showBrowseDropdown && (
            <div
              className="fixed inset-0 blur-overlay pointer-events-none"
              style={{
                top: isScrolled ? "44px" : "120px", // Position below the header
                backdropFilter: "blur(10px)",
                WebkitBackdropFilter: "blur(10px)",
                backgroundColor: theme === "dark" ? "rgba(0, 0, 0, 0.3)" : "rgba(255, 255, 255, 0.5)",
                zIndex: 30,
              }}
              aria-hidden="true"
            />
          )}

          {/* MagSafe Hero Section */}
          <div className="bg-[#f5f5f7] dark:bg-[#1d1d1f] w-full py-4 md:py-24">
            <div className="max-w-[980px] mx-auto px-4 sm:px-6">
              {/* Mobile version */}
              <div className="flex flex-col items-center text-center md:hidden">
                <h2 className="text-[32px] font-semibold text-[#1d1d1f] dark:text-white mb-1">
                  Accessorize in a snap.
                </h2>
                <p className="text-[18px] text-[#1d1d1f] dark:text-[#f5f5f7] mb-1 max-w-[300px]">
                  Find a MagSafe case, wallet, or charger that's right for you.
                </p>
                <a href="#" className="text-[#0066CC] text-[18px] hover:underline flex items-center mb-2">
                  Shop MagSafe <span className="ml-1">›</span>
                </a>
                <div className="w-full max-w-[250px]">
                  <img
                    src="/images/design-mode/Screenshot%20%28338%29.png"
                    alt="MagSafe accessories including cases and chargers"
                    className="w-full"
                  />
                </div>
              </div>

              {/* Desktop version (unchanged) */}
              <div className="hidden md:flex md:flex-row items-center justify-between">
                <div className="md:w-1/2 mb-8 md:mb-0">
                  <h2 className="text-4xl md:text-5xl font-semibold text-[#1d1d1f] dark:text-white mb-6">
                    Accessorize
                    <br />
                    in a snap.
                  </h2>
                  <p className="text-[#1d1d1f] dark:text-[#f5f5f7] text-lg mb-6">
                    Find a MagSafe case, wallet, or
                    <br />
                    charger that's right for you.
                  </p>
                  <a href="#" className="text-[#0066CC] text-lg hover:underline flex items-center">
                    Shop MagSafe <span className="ml-1">›</span>
                  </a>
                </div>
                <div className="md:w-1/2 flex items-center justify-center">
                  <div className="w-full h-[300px] bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-gray-500 dark:text-gray-400">
                    [MagSafe Accessories Image Placeholder]
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Featured iPhone Accessories Section */}
          <div className="bg-white dark:bg-black py-16">
            <div className="max-w-[980px] mx-auto md:px-4 md:px-6">
              <h2 className="text-[32px] md:text-5xl font-semibold text-[#1d1d1f] dark:text-white mb-8 md:mb-12 text-center">
                Featured iPhone Accessories
              </h2>

              {/* Mobile version */}
              <div className="md:hidden">
                {/* Featured product - iPhone 16 Plus Silicone Case */}
                <div className="bg-[#f5f5f7] dark:bg-[#1d1d1f] rounded-xl p-6 px-0 mb-4">
                  <div className="w-full flex justify-center mb-6">
                    <img
                      src="/images/design-mode/Screenshot%20%28355%29.png"
                      alt="iPhone 16 Plus Silicone Case with MagSafe - Peony"
                      className="h-[220px] object-contain"
                    />
                  </div>

                  {/* Color options */}
                  <div className="flex justify-center mb-4">
                    <span className="color-dot bg-[#7d9bff] mx-1" title="Blue"></span>
                    <span className="color-dot bg-[#f8a7c3] mx-1" title="Peony"></span>
                    <span className="color-dot bg-[#e5e5e0] mx-1" title="White"></span>
                    <span className="color-dot bg-[#f9e357] mx-1" title="Yellow"></span>
                    <span className="color-dot bg-[#fd6847] mx-1" title="Orange"></span>
                    <span className="color-dot bg-[#1d4ed8] mx-1" title="Deep Blue"></span>
                    <span className="text-[#86868b] text-xs ml-1">+</span>
                  </div>

                  <div className="text-center">
                    <p className="text-xs text-[#bf4800] mb-2">New</p>
                    <h3 className="text-[#1d1d1f] dark:text-white text-base font-medium mb-2">
                      iPhone 16 Plus Silicone Case with MagSafe – Peony
                    </h3>
                    <p className="text-[#1d1d1f] dark:text-white text-base font-medium">$49.00</p>
                  </div>
                </div>

                {/* 2x2 Grid for other products */}
                <div className="grid grid-cols-2 gap-4 px-0">
                  {/* iPhone 16 Pro Max Clear Case */}
                  <div className="bg-[#f5f5f7] dark:bg-[#1d1d1f] rounded-xl p-4">
                    <div className="w-full aspect-square mb-4 flex items-center justify-center">
                      <img
                        src="/images/design-mode/Screenshot%20%28336%29.png"
                        alt="iPhone 16 Pro Max Clear Case with MagSafe"
                        className="h-[100px] object-contain"
                      />
                    </div>
                    <div className="text-center">
                      <h3 className="text-[#1d1d1f] dark:text-white text-sm font-medium mb-2">
                        iPhone 16 Pro Max Clear Case with MagSafe
                      </h3>
                      <p className="text-[#1d1d1f] dark:text-white text-sm font-medium">$49.00</p>
                    </div>
                  </div>

                  {/* iPhone FineWoven Wallet */}
                  <div className="bg-[#f5f5f7] dark:bg-[#1d1d1f] rounded-xl p-4">
                    <div className="w-full aspect-square mb-4 flex items-center justify-center">
                      <img
                        src="/images/design-mode/Screenshot%20%28336%29.png"
                        alt="iPhone FineWoven Wallet with MagSafe - Deep Blue"
                        className="h-[100px] object-contain"
                      />
                    </div>

                    {/* Color options */}
                    <div className="flex justify-center mb-2">
                      <span className="color-dot bg-[#67c0a3] mx-1" title="Green"></span>
                      <span className="color-dot bg-[#5c5c61] mx-1" title="Black"></span>
                      <span className="color-dot bg-[#1d4ed8] mx-1" title="Deep Blue"></span>
                      <span className="color-dot bg-[#8a6151] mx-1" title="Brown"></span>
                    </div>

                    <div className="text-center">
                      <h3 className="text-[#1d1d1f] dark:text-white text-sm font-medium mb-2">
                        iPhone FineWoven Wallet with MagSafe – Deep Blue
                      </h3>
                      <p className="text-[#1d1d1f] dark:text-white text-sm font-medium">$59.00</p>
                    </div>
                  </div>

                  {/* AirPods Pro 2 */}
                  <div className="bg-[#f5f5f7] dark:bg-[#1d1d1f] rounded-xl p-4">
                    <div className="w-full aspect-square mb-4 flex items-center justify-center">
                      <img
                        src="/images/design-mode/Screenshot%20%28336%29.png"
                        alt="AirPods Pro 2"
                        className="h-[100px] object-contain"
                      />
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-[#bf4800] mb-2">Free Engraving</p>
                      <h3 className="text-[#1d1d1f] dark:text-white text-sm font-medium mb-2">AirPods Pro 2</h3>
                      <p className="text-[#1d1d1f] dark:text-white text-sm font-medium">$249.00</p>
                    </div>
                  </div>

                  {/* iPhone 16e Silicone Case */}
                  <div className="bg-[#f5f5f7] dark:bg-[#1d1d1f] rounded-xl p-4">
                    <div className="w-full aspect-square mb-4 flex items-center justify-center">
                      <img
                        src="/images/design-mode/Screenshot%20%28336%29.png"
                        alt="iPhone 16e Silicone Case - Winter Blue"
                        className="h-[100px] object-contain"
                      />
                    </div>

                    {/* Color options */}
                    <div className="flex justify-center mb-2">
                      <span className="color-dot bg-[#67c0a3] mx-1" title="Green"></span>
                      <span className="color-dot bg-[#f8a7c3] mx-1" title="Pink"></span>
                      <span className="color-dot bg-[#6b7280] mx-1" title="Winter Blue"></span>
                      <span className="color-dot bg-[#5c5c61] mx-1" title="Black"></span>
                    </div>

                    <div className="text-center">
                      <h3 className="text-[#1d1d1f] dark:text-white text-sm font-medium mb-2">
                        iPhone 16e Silicone Case – Winter Blue
                      </h3>
                      <p className="text-[#1d1d1f] dark:text-white text-sm font-medium">$39.00</p>
                    </div>
                  </div>
                </div>

                {/* Shop All Link */}
                <div className="text-center mt-8">
                  <a href="#" className="text-[#0066CC] text-base hover:underline">
                    Shop all iPhone accessories ›
                  </a>
                </div>
              </div>

              {/* Desktop version - UNCHANGED */}
              <div className="hidden md:block">
                {/* Products Grid - Top Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mb-2">
                  {/* iPhone 16 Pro Max Clear Case - Takes 1/3 width */}
                  <div className="bg-[#f5f5f7] dark:bg-[#1d1d1f] rounded-xl p-6 flex flex-col items-center">
                    <div className="w-full aspect-square mb-6 flex items-center justify-center">
                      <img
                        src="/images/design-mode/Screenshot%20%28336%29.png"
                        alt="iPhone 16 Pro Max Clear Case with MagSafe"
                        className="h-[200px] object-contain"
                      />
                    </div>
                    <div className="text-center">
                      <h3 className="text-[#1d1d1f] dark:text-white text-base font-medium mb-2">
                        iPhone 16 Pro Max Clear Case with MagSafe
                      </h3>
                      <p className="text-[#1d1d1f] dark:text-white text-base font-medium">$49.00</p>
                    </div>
                  </div>

                  {/* iPhone 16 Plus Silicone Case - Takes 2/3 width */}
                  <div className="bg-[#f5f5f7] dark:bg-[#1d1d1f] rounded-xl p-6 flex flex-col items-center md:col-span-2">
                    <div className="w-full aspect-square mb-6 flex items-center justify-center">
                      <img
                        src="/images/design-mode/Screenshot%20%28336%29.png"
                        alt="iPhone 16 Plus Silicone Case with MagSafe - Peony"
                        className="h-[250px] object-contain"
                      />
                    </div>

                    {/* Color options */}
                    <div className="flex justify-center mb-4">
                      <span className="color-dot bg-[#f8a7c3] mx-1" title="Peony"></span>
                      <span className="color-dot bg-[#7d9bff] mx-1" title="Blue"></span>
                      <span className="color-dot bg-[#f9e357] mx-1" title="Yellow"></span>
                      <span className="color-dot bg-[#fd6847] mx-1" title="Orange"></span>
                      <span className="color-dot bg-[#67c0a3] mx-1" title="Green"></span>
                      <span className="color-dot bg-[#5c5c61] mx-1" title="Black"></span>
                    </div>

                    <div className="text-center">
                      <p className="text-xs text-[#bf4800] mb-2">New</p>
                      <h3 className="text-[#1d1d1f] dark:text-white text-base font-medium mb-2">
                        iPhone 16 Plus Silicone Case with MagSafe – Peony
                      </h3>
                      <p className="text-[#1d1d1f] dark:text-white text-base font-medium">$49.00</p>
                    </div>
                  </div>
                </div>

                {/* Products Grid - Bottom Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                  {/* iPhone FineWoven Wallet */}
                  <div className="bg-[#f5f5f7] dark:bg-[#1d1d1f] rounded-xl p-6 flex flex-col items-center">
                    <div className="w-full aspect-square mb-6 flex items-center justify-center">
                      <img
                        src="/images/design-mode/Screenshot%20%28336%29.png"
                        alt="iPhone FineWoven Wallet with MagSafe - Deep Blue"
                        className="h-[200px] object-contain"
                      />
                    </div>

                    {/* Color options */}
                    <div className="flex justify-center mb-4">
                      <span className="color-dot bg-[#1d4ed8] mx-1" title="Deep Blue"></span>
                      <span className="color-dot bg-[#5c5c61] mx-1" title="Black"></span>
                      <span className="color-dot bg-[#8a6151] mx-1" title="Brown"></span>
                      <span className="color-dot bg-[#e5e5e0] mx-1" title="White"></span>
                    </div>

                    <div className="text-center">
                      <h3 className="text-[#1d1d1f] dark:text-white text-base font-medium mb-2">
                        iPhone FineWoven Wallet with MagSafe – Deep Blue
                      </h3>
                      <p className="text-[#1d1d1f] dark:text-white text-base font-medium">$59.00</p>
                    </div>
                  </div>

                  {/* AirPods Pro 2 */}
                  <div className="bg-[#f5f5f7] dark:bg-[#1d1d1f] rounded-xl p-6 flex flex-col items-center">
                    <div className="w-full aspect-square mb-6 flex items-center justify-center">
                      <img
                        src="/images/design-mode/Screenshot%20%28336%29.png"
                        alt="AirPods Pro 2"
                        className="h-[200px] object-contain"
                      />
                    </div>

                    <div className="text-center">
                      <p className="text-xs text-[#bf4800] mb-2">Free Engraving</p>
                      <h3 className="text-[#1d1d1f] dark:text-white text-base font-medium mb-2">AirPods Pro 2</h3>
                      <p className="text-[#1d1d1f] dark:text-white text-base font-medium">$249.00</p>
                    </div>
                  </div>

                  {/* iPhone 16e Silicone Case - Winter Blue */}
                  <div className="bg-[#f5f5f7] dark:bg-[#1d1d1f] rounded-xl p-6 flex flex-col items-center">
                    <div className="w-full aspect-square mb-6 flex items-center justify-center">
                      <img
                        src="/images/design-mode/Screenshot%20%28336%29.png"
                        alt="iPhone 16e Silicone Case - Winter Blue"
                        className="h-[200px] object-contain"
                      />
                    </div>

                    {/* Color options */}
                    <div className="flex justify-center mb-4">
                      <span className="color-dot bg-[#6b7280] mx-1" title="Winter Blue"></span>
                      <span className="color-dot bg-[#f8a7c3] mx-1" title="Pink"></span>
                      <span className="color-dot bg-[#67c0a3] mx-1" title="Green"></span>
                      <span className="color-dot bg-[#5c5c61] mx-1" title="Black"></span>
                    </div>

                    <div className="text-center">
                      <h3 className="text-[#1d1d1f] dark:text-white text-base font-medium mb-2">
                        iPhone 16e Silicone Case – Winter Blue
                      </h3>
                      <p className="text-[#1d1d1f] dark:text-white text-base font-medium">$39.00</p>
                    </div>
                  </div>
                </div>

                {/* Shop All Link */}
                <div className="text-center mt-12">
                  <a href="#" className="text-[#0066CC] text-base hover:underline">
                    Shop all iPhone accessories ›
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* HomePod Mini Section */}
          <div className="bg-[#f5f5f7] dark:bg-[#1d1d1f] py-16">
            <div className="max-w-[980px] mx-auto px-4 sm:px-6">
              {/* Mobile version */}
              <div className="md:hidden">
                <div className="text-center">
                  <h2 className="text-[32px] font-semibold text-[#1d1d1f] dark:text-white mb-4">
                    You've never heard color like this.
                  </h2>
                  <p className="text-[17px] text-[#1d1d1f] dark:text-[#f5f5f7] mb-1">
                    Made to fill every room with rich 360-degree audio. Available in five colors.
                  </p>
                  <a
                    href="#"
                    className="text-[#0066CC] text-[17px] hover:underline inline-flex items-center justify-center mt-2 mb-6"
                  >
                    Shop HomePod mini <span className="ml-1">›</span>
                  </a>
                </div>

                <div className="flex justify-center">
                  <img
                    src="/images/design-mode/Screenshot%20%28337%29.png"
                    alt="HomePod mini in five colors: white, blue, orange, yellow, and black"
                    className="w-full max-w-[300px]"
                  />
                </div>
              </div>

              {/* Desktop version (unchanged) */}
              <div className="hidden md:block">
                <div className="text-center">
                  <h2 className="text-[40px] md:text-[48px] font-semibold text-[#1d1d1f] dark:text-white mb-4">
                    You've never heard color like this.
                  </h2>
                  <p className="text-[17px] text-[#1d1d1f] dark:text-[#f5f5f7] mb-1">
                    Made to fill every room with rich 360-degree audio.
                  </p>
                  <p className="text-[17px] text-[#1d1d1f] dark:text-[#f5f5f7] mb-4">Available in five colors.</p>
                  <a href="#" className="text-[#0066CC] text-[17px] hover:underline inline-flex items-center">
                    Shop HomePod mini <span className="ml-1">›</span>
                  </a>
                </div>

                <div className="flex justify-center mt-8">
                  <img
                    src="/images/design-mode/Screenshot%20%28337%29.png"
                    alt="HomePod mini in five colors: white, blue, orange, yellow, and black"
                    className="w-full max-w-[800px]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Shop by Category Section */}
          <div className="bg-white dark:bg-black py-16">
            <div className="max-w-[980px] mx-auto px-4 sm:px-6">
              {/* Mobile version */}
              <div className="md:hidden">
                <div className="text-center mb-8">
                  <h2 className="text-[32px] font-semibold text-[#1d1d1f] dark:text-white mb-2">Shop by Category</h2>
                  <p className="text-[17px] text-[#1d1d1f] dark:text-[#f5f5f7]">Discover the perfect accessories.</p>
                </div>

                <div className="flex flex-col space-y-6 max-w-[300px] mx-auto">
                  {/* AirTag and Accessories */}
                  <a href="#" className="flex items-center">
                    <div className="w-10 h-10 mr-4 flex items-center justify-center">
                      <svg viewBox="0 0 36 36" className="w-full h-full text-[#1d1d1f] dark:text-white">
                        <circle cx="18" cy="18" r="16" fill="none" stroke="currentColor" strokeWidth="1.2" />
                        <circle cx="18" cy="18" r="6" fill="currentColor" />
                      </svg>
                    </div>
                    <span className="text-[17px] text-[#1d1d1f] dark:text-white">AirTag and Accessories</span>
                  </a>

                  {/* Cases & Protection */}
                  <a href="#" className="flex items-center">
                    <div className="w-10 h-10 mr-4 flex items-center justify-center">
                      <svg viewBox="0 0 36 36" className="w-full h-full text-[#1d1d1f] dark:text-white">
                        <rect
                          x="9"
                          y="6"
                          width="18"
                          height="24"
                          rx="3"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.2"
                        />
                        <line x1="15" y1="10" x2="21" y2="10" stroke="currentColor" strokeWidth="1.2" />
                      </svg>
                    </div>
                    <span className="text-[17px] text-[#1d1d1f] dark:text-white">Cases & Protection</span>
                  </a>

                  {/* Creative Tools */}
                  <a href="#" className="flex items-center">
                    <div className="w-10 h-10 mr-4 flex items-center justify-center">
                      <svg viewBox="0 0 36 36" className="w-full h-full text-[#1d1d1f] dark:text-white">
                        <path
                          d="M10,20 C10,14 14,10 18,10 C22,10 26,14 26,20"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.2"
                          strokeLinecap="round"
                        />
                        <path d="M18,20 L18,28" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                        <path d="M14,24 L22,24" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                      </svg>
                    </div>
                    <span className="text-[17px] text-[#1d1d1f] dark:text-white">Creative Tools</span>
                  </a>

                  {/* Gaming */}
                  <a href="#" className="flex items-center">
                    <div className="w-10 h-10 mr-4 flex items-center justify-center">
                      <svg viewBox="0 0 36 36" className="w-full h-full text-[#1d1d1f] dark:text-white">
                        <rect
                          x="6"
                          y="12"
                          width="24"
                          height="12"
                          rx="6"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.2"
                        />
                        <circle cx="12" cy="18" r="2" fill="currentColor" />
                        <circle cx="24" cy="18" r="2" fill="currentColor" />
                        <line x1="16" y1="15" x2="16" y2="21" stroke="currentColor" strokeWidth="1.2" />
                        <line x1="13" y1="18" x2="19" y2="18" stroke="currentColor" strokeWidth="1.2" />
                      </svg>
                    </div>
                    <span className="text-[17px] text-[#1d1d1f] dark:text-white">Gaming</span>
                  </a>

                  {/* Headphones & Speakers */}
                  <a href="#" className="flex items-center">
                    <div className="w-10 h-10 mr-4 flex items-center justify-center">
                      <svg viewBox="0 0 36 36" className="w-full h-full text-[#1d1d1f] dark:text-white">
                        <path
                          d="M12,18 L12,12 C12,8.7 14.7,6 18,6 C21.3,6 24,8.7 24,12 L24,18"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.2"
                        />
                        <rect
                          x="8"
                          y="18"
                          width="4"
                          height="10"
                          rx="2"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.2"
                        />
                        <rect
                          x="24"
                          y="18"
                          width="4"
                          height="10"
                          rx="2"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.2"
                        />
                      </svg>
                    </div>
                    <span className="text-[17px] text-[#1d1d1f] dark:text-white">Headphones & Speakers</span>
                  </a>

                  {/* Health & Fitness */}
                  <a href="#" className="flex items-center">
                    <div className="w-10 h-10 mr-4 flex items-center justify-center">
                      <svg viewBox="0 0 36 36" className="w-full h-full text-[#1d1d1f] dark:text-white">
                        <circle cx="18" cy="18" r="10" fill="none" stroke="currentColor" strokeWidth="1.2" />
                        <path d="M14,18 L22,18" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                        <path d="M18,14 L18,22" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                      </svg>
                    </div>
                    <span className="text-[17px] text-[#1d1d1f] dark:text-white">Health & Fitness</span>
                  </a>

                  {/* Smart Home Accessories */}
                  <a href="#" className="flex items-center">
                    <div className="w-10 h-10 mr-4 flex items-center justify-center">
                      <svg viewBox="0 0 36 36" className="w-full h-full text-[#1d1d1f] dark:text-white">
                        <path
                          d="M8,18 L8,28 L28,28 L28,18"
                          stroke="currentColor"
                          strokeWidth="1.2"
                          strokeLinecap="round"
                        />
                        <path d="M6,18 L30,18" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                        <path d="M18,8 L18,18" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                        <path d="M12,8 L24,8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                      </svg>
                    </div>
                    <span className="text-[17px] text-[#1d1d1f] dark:text-white">Smart Home Accessories</span>
                  </a>

                  {/* MagSafe */}
                  <a href="#" className="flex items-center">
                    <div className="w-10 h-10 mr-4 flex items-center justify-center">
                      <svg viewBox="0 0 36 36" className="w-full h-full text-[#1d1d1f] dark:text-white">
                        <circle cx="18" cy="18" r="10" fill="none" stroke="currentColor" strokeWidth="1.2" />
                        <circle cx="18" cy="18" r="5" fill="none" stroke="currentColor" strokeWidth="1.2" />
                        <path d="M18,8 L18,12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                        <path d="M18,24 L18,28" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                        <path d="M8,18 L12,18" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                        <path d="M24,18 L28,18" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                      </svg>
                    </div>
                    <span className="text-[17px] text-[#1d1d1f] dark:text-white">MagSafe</span>
                  </a>

                  {/* Photography */}
                  <a href="#" className="flex items-center">
                    <div className="w-10 h-10 mr-4 flex items-center justify-center">
                      <svg viewBox="0 0 36 36" className="w-full h-full text-[#1d1d1f] dark:text-white">
                        <rect
                          x="6"
                          y="10"
                          width="24"
                          height="16"
                          rx="2"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.2"
                        />
                        <circle cx="18" cy="18" r="5" fill="none" stroke="currentColor" strokeWidth="1.2" />
                        <circle cx="26" cy="13" r="1" fill="currentColor" />
                      </svg>
                    </div>
                    <span className="text-[17px] text-[#1d1d1f] dark:text-white">Photography</span>
                  </a>
                </div>
              </div>

              {/* Desktop version (unchanged) */}
              <div className="hidden md:block">
                <div className="text-center mb-8">
                  <h2 className="text-[32px] font-semibold text-[#1d1d1f] dark:text-white mb-2">Shop by Category</h2>
                  <p className="text-[17px] text-[#1d1d1f] dark:text-[#f5f5f7]">Discover the perfect accessories.</p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-y-12 gap-x-6 max-w-[800px] mx-auto">
                  {/* AirTag and Accessories */}
                  <a href="#" className="flex flex-col items-center group">
                    <div className="w-12 h-12 mb-3 flex items-center justify-center">
                      <svg viewBox="0 0 36 36" className="w-full h-full text-[#1d1d1f] dark:text-white">
                        <circle cx="18" cy="18" r="16" fill="none" stroke="currentColor" strokeWidth="1.2" />
                        <circle cx="18" cy="18" r="6" fill="currentColor" />
                      </svg>
                    </div>
                    <span className="text-[14px] text-[#1d1d1f] dark:text-white text-center group-hover:text-[#0066CC]">
                      AirTag and Accessories
                    </span>
                  </a>

                  {/* Cases & Protection */}
                  <a href="#" className="flex flex-col items-center group">
                    <div className="w-12 h-12 mb-3 flex items-center justify-center">
                      <svg viewBox="0 0 36 36" className="w-full h-full text-[#1d1d1f] dark:text-white">
                        <rect
                          x="9"
                          y="6"
                          width="18"
                          height="24"
                          rx="3"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.2"
                        />
                        <line x1="15" y1="10" x2="21" y2="10" stroke="currentColor" strokeWidth="1.2" />
                      </svg>
                    </div>
                    <span className="text-[14px] text-[#1d1d1f] dark:text-white text-center group-hover:text-[#0066CC]">
                      Cases & Protection
                    </span>
                  </a>

                  {/* Creative Tools */}
                  <a href="#" className="flex flex-col items-center group">
                    <div className="w-12 h-12 mb-3 flex items-center justify-center">
                      <svg viewBox="0 0 36 36" className="w-full h-full text-[#1d1d1f] dark:text-white">
                        <path
                          d="M10,20 C10,14 14,10 18,10 C22,10 26,14 26,20"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.2"
                          strokeLinecap="round"
                        />
                        <path d="M18,20 L18,28" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                        <path d="M14,24 L22,24" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                      </svg>
                    </div>
                    <span className="text-[14px] text-[#1d1d1f] dark:text-white text-center group-hover:text-[#0066CC]">
                      Creative Tools
                    </span>
                  </a>

                  {/* Gaming */}
                  <a href="#" className="flex flex-col items-center group">
                    <div className="w-12 h-12 mb-3 flex items-center justify-center">
                      <svg viewBox="0 0 36 36" className="w-full h-full text-[#1d1d1f] dark:text-white">
                        <rect
                          x="6"
                          y="12"
                          width="24"
                          height="12"
                          rx="6"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.2"
                        />
                        <circle cx="12" cy="18" r="2" fill="currentColor" />
                        <circle cx="24" cy="18" r="2" fill="currentColor" />
                        <line x1="16" y1="15" x2="16" y2="21" stroke="currentColor" strokeWidth="1.2" />
                        <line x1="13" y1="18" x2="19" y2="18" stroke="currentColor" strokeWidth="1.2" />
                      </svg>
                    </div>
                    <span className="text-[14px] text-[#1d1d1f] dark:text-white text-center group-hover:text-[#0066CC]">
                      Gaming
                    </span>
                  </a>

                  {/* Headphones & Speakers */}
                  <a href="#" className="flex flex-col items-center group">
                    <div className="w-12 h-12 mb-3 flex items-center justify-center">
                      <svg viewBox="0 0 36 36" className="w-full h-full text-[#1d1d1f] dark:text-white">
                        <path
                          d="M12,18 L12,12 C12,8.7 14.7,6 18,6 C21.3,6 24,8.7 24,12 L24,18"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.2"
                        />
                        <rect
                          x="8"
                          y="18"
                          width="4"
                          height="10"
                          rx="2"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.2"
                        />
                        <rect
                          x="24"
                          y="18"
                          width="4"
                          height="10"
                          rx="2"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.2"
                        />
                      </svg>
                    </div>
                    <span className="text-[14px] text-[#1d1d1f] dark:text-white text-center group-hover:text-[#0066CC]">
                      Headphones & Speakers
                    </span>
                  </a>

                  {/* Health & Fitness */}
                  <a href="#" className="flex flex-col items-center group">
                    <div className="w-12 h-12 mb-3 flex items-center justify-center">
                      <svg viewBox="0 0 36 36" className="w-full h-full text-[#1d1d1f] dark:text-white">
                        <circle cx="18" cy="18" r="10" fill="none" stroke="currentColor" strokeWidth="1.2" />
                        <path d="M14,18 L22,18" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                        <path d="M18,14 L18,22" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                      </svg>
                    </div>
                    <span className="text-[14px] text-[#1d1d1f] dark:text-white text-center group-hover:text-[#0066CC]">
                      Health & Fitness
                    </span>
                  </a>

                  {/* Photography */}
                  <a href="#" className="flex flex-col items-center group">
                    <div className="w-12 h-12 mb-3 flex items-center justify-center">
                      <svg viewBox="0 0 36 36" className="w-full h-full text-[#1d1d1f] dark:text-white">
                        <rect
                          x="6"
                          y="10"
                          width="24"
                          height="16"
                          rx="2"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.2"
                        />
                        <circle cx="18" cy="18" r="5" fill="none" stroke="currentColor" strokeWidth="1.2" />
                        <circle cx="26" cy="13" r="1" fill="currentColor" />
                      </svg>
                    </div>
                    <span className="text-[14px] text-[#1d1d1f] dark:text-white text-center group-hover:text-[#0066CC]">
                      Photography
                    </span>
                  </a>

                  {/* MagSafe */}
                  <a href="#" className="flex flex-col items-center group">
                    <div className="w-12 h-12 mb-3 flex items-center justify-center">
                      <svg viewBox="0 0 36 36" className="w-full h-full text-[#1d1d1f] dark:text-white">
                        <circle cx="18" cy="18" r="10" fill="none" stroke="currentColor" strokeWidth="1.2" />
                        <circle cx="18" cy="18" r="5" fill="none" stroke="currentColor" strokeWidth="1.2" />
                        <path d="M18,8 L18,12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                        <path d="M18,24 L18,28" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                        <path d="M8,18 L12,18" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                        <path d="M24,18 L28,18" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                      </svg>
                    </div>
                    <span className="text-[14px] text-[#1d1d1f] dark:text-white text-center group-hover:text-[#0066CC]">
                      MagSafe
                    </span>
                  </a>

                  {/* Smart Home Accessories */}
                  <a href="#" className="flex flex-col items-center group">
                    <div className="w-12 h-12 mb-3 flex items-center justify-center">
                      <svg viewBox="0 0 36 36" className="w-full h-full text-[#1d1d1f] dark:text-white">
                        <path
                          d="M8,18 L8,28 L28,28 L28,18"
                          stroke="currentColor"
                          strokeWidth="1.2"
                          strokeLinecap="round"
                        />
                        <path d="M6,18 L30,18" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                        <path d="M18,8 L18,18" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                        <path d="M12,8 L24,8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                      </svg>
                    </div>
                    <span className="text-[14px] text-[#1d1d1f] dark:text-white text-center group-hover:text-[#0066CC]">
                      Smart Home Accessories
                    </span>
                  </a>

                  {/* Charging Essentials */}
                  <a href="#" className="flex flex-col items-center group">
                    <div className="w-12 h-12 mb-3 flex items-center justify-center">
                      <svg viewBox="0 0 36 36" className="w-full h-full text-[#1d1d1f] dark:text-white">
                        <path d="M14,10 L14,26" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                        <path d="M18,10 L18,26" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                        <path d="M22,10 L22,26" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                        <rect
                          x="10"
                          y="10"
                          width="16"
                          height="16"
                          rx="2"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.2"
                        />
                        <path d="M16,6 L20,6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                      </svg>
                    </div>
                    <span className="text-[14px] text-[#1d1d1f] dark:text-white text-center group-hover:text-[#0066CC]">
                      Charging Essentials
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Service Benefits Section */}
          <ServiceBenefits />
        </div>
      </main>

      {/* Footer */}
      <BulgareFooter />
    </>
  )
}
