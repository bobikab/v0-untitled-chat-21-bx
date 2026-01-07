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
  // Add a new state variable for mobile additional categories
  // Add this with the other state variables at the top of the component
  const [showMobileAdditionalCategories, setShowMobileAdditionalCategories] = useState(false)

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

          // Calculate current page based on scroll position
          // For mobile (snap scroll), we need to calculate differently
          const isMobile = window.innerWidth < 768

          let newActivePage
          if (isMobile) {
            // For mobile with snap points, calculate based on scroll position
            const totalItems = 4 // Total number of items
            const itemWidth = clientWidth // Each item takes full width in mobile
            newActivePage = Math.min(Math.round(scrollLeft / itemWidth), totalItems - 1)
          } else {
            // For desktop, use the original calculation
            const cardWidth = 320 + 24 // card width + gap
            newActivePage = Math.min(Math.floor(scrollLeft / (cardWidth * 2)), 3)
          }

          // Check if at end - only if we're on the last page
          const newIsAtEnd = newActivePage >= 3 || scrollLeft + clientWidth >= scrollWidth - 10
          setIsIPhoneAtEnd(newIsAtEnd)

          // Update arrow visibility if section is being hovered (desktop only)
          if (iPhoneSectionRef.current && iPhoneSectionRef.current.matches(":hover")) {
            setShowIPhoneLeftArrow(!newIsAtStart)
            setShowIPhoneRightArrow(!newIsAtEnd)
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
          width: 12px;
          height: 12px;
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
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background-color: #d2d2d7;
          display: inline-block;
          margin: 0 3px;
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

        /* Snap scrolling for mobile product carousels */
        .snap-x {
          scroll-snap-type: x mandatory;
        }

        .snap-center {
          scroll-snap-align: center;
        }

        .snap-mandatory {
          scroll-snap-stop: always;
        }

        /* Pagination dots for mobile */
        @media (max-width: 767px) {
          .pagination-dot {
            width: 6px;
            height: 6px;
            margin: 0 3px;
          }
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

          {/* Accessories Search Section */}
          <div className="bg-white dark:bg-black py-16">
            <div className="max-w-[980px] mx-auto px-4 sm:px-6 text-center">
              {/* Mobile version */}
              <div className="md:hidden">
                <h2 className="text-[28px] font-semibold text-[#1d1d1f] dark:text-white mb-4">
                  Find the accessories you're looking for.
                </h2>

                {/* Search Input */}
                <div className="mb-6">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search accessories"
                      className="w-full py-3 px-4 pl-10 border border-[#d2d2d7] dark:border-[#424245] rounded-lg bg-white dark:bg-black text-[#1d1d1f] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#0066CC]"
                    />
                    <svg
                      className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-[#86868b]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                  </div>
                </div>

                {/* Browse Tabs */}
                <div className="border-b border-[#d2d2d7] dark:border-[#424245] mb-6">
                  <div className="flex">
                    <button className="flex-1 px-4 py-2 text-[#1d1d1f] dark:text-white font-medium border-b-2 border-[#0066CC]">
                      Browse by Product
                    </button>
                    <button className="flex-1 px-4 py-2 text-[#86868b] dark:text-[#86868b] font-medium">
                      Browse by Category
                    </button>
                  </div>
                </div>

                {/* Product Categories - Mobile List Style */}
                <div className="flex flex-col space-y-5">
                  <a href="#" className="flex items-center">
                    <div className="w-10 h-10 mr-4">
                      <svg
                        className="w-full h-full text-[#1d1d1f] dark:text-white"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <rect x="2" y="4" width="20" height="12" rx="1" stroke="currentColor" strokeWidth="1.5" />
                        <path d="M8 20H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </div>
                    <span className="text-[17px] text-[#1d1d1f] dark:text-white">Mac</span>
                  </a>

                  <a href="#" className="flex items-center">
                    <div className="w-10 h-10 mr-4">
                      <svg
                        className="w-full h-full text-[#1d1d1f] dark:text-white"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <rect x="4" y="2" width="16" height="20" rx="2" stroke="currentColor" strokeWidth="1.5" />
                        <circle cx="12" cy="18" r="1" fill="currentColor" />
                      </svg>
                    </div>
                    <span className="text-[17px] text-[#1d1d1f] dark:text-white">iPad</span>
                  </a>

                  <a href="#" className="flex items-center">
                    <div className="w-10 h-10 mr-4">
                      <svg
                        className="w-full h-full text-[#1d1d1f] dark:text-white"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <rect x="6" y="2" width="12" height="20" rx="2" stroke="currentColor" strokeWidth="1.5" />
                        <path d="M10 4H14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </div>
                    <span className="text-[17px] text-[#1d1d1f] dark:text-white">iPhone</span>
                  </a>

                  <a href="#" className="flex items-center">
                    <div className="w-10 h-10 mr-4">
                      <svg
                        className="w-full h-full text-[#1d1d1f] dark:text-white"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <rect x="7" y="4" width="10" height="16" rx="5" stroke="currentColor" strokeWidth="1.5" />
                        <path d="M7 10H17" stroke="currentColor" strokeWidth="1.5" />
                        <path d="M7 14H17" stroke="currentColor" strokeWidth="1.5" />
                        <path d="M10 2V4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        <path d="M14 2V4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        <path d="M10 20V22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        <path d="M14 20V22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </div>
                    <span className="text-[17px] text-[#1d1d1f] dark:text-white">Watch</span>
                  </a>

                  <a href="#" className="flex items-center">
                    <div className="w-10 h-10 mr-4">
                      <svg
                        className="w-full h-full text-[#1d1d1f] dark:text-white"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M2 10C2 7.79086 3.79086 6 6 6H18C20.2091 6 22 7.79086 22 10V14C22 16.2091 20.2091 18 18 18H6C3.79086 18 2 16.2091 2 14V10Z"
                          stroke="currentColor"
                          strokeWidth="1.5"
                        />
                        <path
                          d="M8 12C8 10.8954 8.89543 10 10 10H14C15.1046 10 16 10.8954 16 12C16 13.1046 15.1046 14 14 14H10C8.89543 14 8 13.1046 8 12Z"
                          stroke="currentColor"
                          strokeWidth="1.5"
                        />
                      </svg>
                    </div>
                    <span className="text-[17px] text-[#1d1d1f] dark:text-white">Apple Vision Pro</span>
                  </a>
                </div>

                {/* Additional categories for mobile */}
                <div
                  className={`flex flex-col space-y-5 overflow-hidden transition-all duration-300 ease-in-out ${
                    showMobileAdditionalCategories ? "max-h-[500px] mt-5 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <a href="#" className="flex items-center">
                    <div className="w-10 h-10 mr-4">
                      <svg
                        className="w-full h-full text-[#1d1d1f] dark:text-white"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <rect x="2" y="5" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
                        <path d="M12 19V21" stroke="currentColor" strokeWidth="1.5" />
                        <path d="M8 21H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </div>
                    <span className="text-[17px] text-[#1d1d1f] dark:text-white">TV & Home</span>
                  </a>

                  <a href="#" className="flex items-center">
                    <div className="w-10 h-10 mr-4">
                      <svg
                        className="w-full h-full text-[#1d1d1f] dark:text-white"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
                        <circle cx="12" cy="12" r="6" stroke="currentColor" strokeWidth="1.5" />
                        <circle cx="12" cy="12" r="2" fill="currentColor" />
                      </svg>
                    </div>
                    <span className="text-[17px] text-[#1d1d1f] dark:text-white">Beats by Dr. Dre</span>
                  </a>
                </div>

                {/* Show more button */}
                <button
                  className="text-[#0066CC] text-[17px] hover:underline flex items-center mx-auto mt-5"
                  onClick={() => setShowMobileAdditionalCategories(!showMobileAdditionalCategories)}
                  aria-expanded={showMobileAdditionalCategories}
                >
                  {showMobileAdditionalCategories ? "Show less" : "Show more"}
                  <ChevronDown
                    className={`ml-1 w-4 h-4 transition-transform duration-300 ${showMobileAdditionalCategories ? "rotate-180" : ""}`}
                  />
                </button>
              </div>

              {/* Desktop version - unchanged */}
              <div className="hidden md:block">
                <h2 className="text-3xl font-semibold text-[#1d1d1f] dark:text-white mb-8">
                  Find the accessories you're looking for.
                </h2>

                {/* Search Input */}
                <div className="max-w-[600px] mx-auto mb-16">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search accessories"
                      className="w-full py-3 px-4 pl-10 border border-[#1d1d1f] dark:border-[#f5f5f7] rounded-lg bg-white dark:bg-black text-[#1d1d1f] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#0066CC]"
                    />
                    <svg
                      className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-[#86868b]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                  </div>
                </div>

                {/* Browse Tabs */}
                <div className="border-b border-[#d2d2d7] dark:border-[#424245] mb-12">
                  <div className="flex justify-center">
                    <button className="px-6 py-3 text-[#1d1d1f] dark:text-white font-medium border-b-2 border-[#0066CC]">
                      Browse by Product
                    </button>
                    <button className="px-6 py-3 text-[#86868b] dark:text-[#86868b] font-medium">
                      Browse by Category
                    </button>
                  </div>
                </div>

                {/* Product Categories */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8">
                  {/* Mac */}
                  <a href="#" className="flex flex-col items-center group">
                    <div className="w-32 h-32 rounded-full bg-white dark:bg-black flex items-center justify-center mb-4 border border-[#1d1d1f] dark:border-[#f5f5f7] group-hover:border-[#0066CC] shadow-sm">
                      <svg
                        className="w-16 h-16 text-[#1d1d1f] dark:text-white"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <rect x="2" y="4" width="20" height="12" rx="1" stroke="currentColor" strokeWidth="1.5" />
                        <path d="M8 20H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </div>
                    <span className="text-[#1d1d1f] dark:text-white group-hover:text-[#0066CC]">Mac</span>
                  </a>

                  {/* iPad */}
                  <a href="#" className="flex flex-col items-center group">
                    <div className="w-32 h-32 rounded-full bg-white dark:bg-black flex items-center justify-center mb-4 border border-[#1d1d1f] dark:border-[#f5f5f7] group-hover:border-[#0066CC] shadow-sm">
                      <svg
                        className="w-14 h-14 text-[#1d1d1f] dark:text-white"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <rect x="4" y="2" width="16" height="20" rx="2" stroke="currentColor" strokeWidth="1.5" />
                        <circle cx="12" cy="18" r="1" fill="currentColor" />
                      </svg>
                    </div>
                    <span className="text-[#1d1d1f] dark:text-white group-hover:text-[#0066CC]">iPad</span>
                  </a>

                  {/* iPhone */}
                  <a href="#" className="flex flex-col items-center group">
                    <div className="w-32 h-32 rounded-full bg-white dark:bg-black flex items-center justify-center mb-4 border border-[#1d1d1f] dark:border-[#f5f5f7] group-hover:border-[#0066CC] shadow-sm">
                      <svg
                        className="w-12 h-12 text-[#1d1d1f] dark:text-white"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <rect x="6" y="2" width="12" height="20" rx="2" stroke="currentColor" strokeWidth="1.5" />
                        <path d="M10 4H14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </div>
                    <span className="text-[#1d1d1f] dark:text-white group-hover:text-[#0066CC]">iPhone</span>
                  </a>

                  {/* Watch */}
                  <a href="#" className="flex flex-col items-center group">
                    <div className="w-32 h-32 rounded-full bg-white dark:bg-black flex items-center justify-center mb-4 border border-[#1d1d1f] dark:border-[#f5f5f7] group-hover:border-[#0066CC] shadow-sm">
                      <svg
                        className="w-14 h-14 text-[#1d1d1f] dark:text-white"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <rect x="7" y="4" width="10" height="16" rx="5" stroke="currentColor" strokeWidth="1.5" />
                        <path d="M7 10H17" stroke="currentColor" strokeWidth="1.5" />
                        <path d="M7 14H17" stroke="currentColor" strokeWidth="1.5" />
                        <path d="M10 2V4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        <path d="M14 2V4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        <path d="M10 20V22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        <path d="M14 20V22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </div>
                    <span className="text-[#1d1d1f] dark:text-white group-hover:text-[#0066CC]">Watch</span>
                  </a>

                  {/* Apple Vision Pro */}
                  <a href="#" className="flex flex-col items-center group">
                    <div className="w-32 h-32 rounded-full bg-white dark:bg-black flex items-center justify-center mb-4 border border-[#1d1d1f] dark:border-[#f5f5f7] group-hover:border-[#0066CC] shadow-sm">
                      <svg
                        className="w-14 h-14 text-[#1d1d1f] dark:text-white"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M2 10C2 7.79086 3.79086 6 6 6H18C20.2091 6 22 7.79086 22 10V14C22 16.2091 20.2091 18 18 18H6C3.79086 18 2 16.2091 2 14V10Z"
                          stroke="currentColor"
                          strokeWidth="1.5"
                        />
                        <path
                          d="M8 12C8 10.8954 8.89543 10 10 10H14C15.1046 10 16 10.8954 16 12C16 13.1046 15.1046 14 14 14H10C8.89543 14 8 13.1046 8 12Z"
                          stroke="currentColor"
                          strokeWidth="1.5"
                        />
                      </svg>
                    </div>
                    <span className="text-[#1d1d1f] dark:text-white group-hover:text-[#0066CC]">Apple Vision Pro</span>
                  </a>
                </div>

                {/* Additional categories that will be shown/hidden */}
                <div
                  className={`categories-transition ${showAdditionalCategories ? "" : "hidden"}`}
                  aria-hidden={!showAdditionalCategories}
                >
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 mt-8">
                    {/* TV & Home */}
                    <a href="#" className="flex flex-col items-center group">
                      <div className="w-32 h-32 rounded-full bg-white dark:bg-black flex items-center justify-center mb-4 border border-[#1d1d1f] dark:border-[#f5f5f7] group-hover:border-[#0066CC] shadow-sm">
                        <svg
                          className="w-14 h-14 text-[#1d1d1f] dark:text-white"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <rect x="2" y="5" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
                          <path d="M12 19V21" stroke="currentColor" strokeWidth="1.5" />
                          <path d="M8 21H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                      </div>
                      <span className="text-[#1d1d1f] dark:text-white group-hover:text-[#0066CC]">TV & Home</span>
                    </a>

                    {/* Beats */}
                    <a href="#" className="flex flex-col items-center group">
                      <div className="w-32 h-32 rounded-full bg-white dark:bg-black flex items-center justify-center mb-4 border border-[#1d1d1f] dark:border-[#f5f5f7] group-hover:border-[#0066CC] shadow-sm">
                        <svg
                          className="w-14 h-14 text-[#1d1d1f] dark:text-white"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
                          <circle cx="12" cy="12" r="6" stroke="currentColor" strokeWidth="1.5" />
                          <circle cx="12" cy="12" r="2" fill="currentColor" />
                        </svg>
                      </div>
                      <span className="text-[#1d1d1f] dark:text-white group-hover:text-[#0066CC]">
                        Beats by Dr. Dre
                      </span>
                    </a>
                  </div>
                </div>

                {/* Show more/less divider */}
                <div className="w-full max-w-[700px] mx-auto flex items-center mt-8">
                  <div
                    className={`h-[1px] bg-[#d2d2d7] dark:bg-[#424245] flex-grow divider-line ${showAdditionalCategories ? "opacity-70" : "opacity-100"}`}
                  ></div>
                  <button
                    className="text-[#0066CC] text-base md:text-lg hover:underline flex items-center px-4 show-more-button"
                    onClick={() => setShowAdditionalCategories(!showAdditionalCategories)}
                    aria-expanded={showAdditionalCategories}
                    aria-controls="additional-categories"
                  >
                    {showAdditionalCategories ? "Show less" : "Show more"}
                    <ChevronDown
                      className={`ml-1 w-4 h-4 show-more-icon ${showAdditionalCategories ? "rotate-180" : ""}`}
                    />
                  </button>
                  <div
                    className={`h-[1px] bg-[#d2d2d7] dark:bg-[#424245] flex-grow divider-line ${showAdditionalCategories ? "opacity-70" : "opacity-100"}`}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {/* Featured Mac Accessories Section */}
          <div
            ref={macSectionRef}
            className="bg-white dark:bg-black py-12 relative"
            onMouseEnter={() =>
              handleSectionHover(
                true,
                isMacAtStart,
                isMacAtEnd,
                setShowMacLeftArrow,
                setShowMacRightArrow,
                macActivePage,
              )
            }
            onMouseLeave={() =>
              handleSectionHover(
                false,
                isMacAtStart,
                isMacAtEnd,
                setShowMacLeftArrow,
                setShowMacRightArrow,
                macActivePage,
              )
            }
          >
            <div className="max-w-[1080px] mx-auto md:px-4 md:px-6">
              <h2 className="text-[28px] md:text-5xl font-semibold text-[#1d1d1f] dark:text-white mb-6 md:mb-10 text-center px-4 md:px-0">
                Featured Mac Accessories
              </h2>

              {/* Mobile Product Carousel for Mac */}
              <div className="md:hidden">
                <div
                  className="overflow-x-auto snap-x snap-mandatory hide-scrollbar"
                  ref={macCarouselRef}
                  style={{
                    scrollbarWidth: "none",
                    msOverflowStyle: "none",
                    minHeight: "550px" /* Ensure consistent height for all products */,
                  }}
                >
                  <div className="flex">
                    {/* Magic Keyboard */}
                    <div className="min-w-full w-full flex-shrink-0 snap-center">
                      <div className="bg-[#f5f5f7] dark:bg-[#1d1d1f] w-full">
                        <div className="flex flex-col items-center py-6">
                          <div className="w-full h-[400px] flex items-center justify-center mb-4">
                            {/* Product image */}
                            <div className="text-[#86868b] text-sm">[Magic Keyboard with Touch ID]</div>
                          </div>

                          {/* Color options */}
                          <div className="flex justify-center mb-4 gap-2">
                            <span className="color-dot bg-[#e5e5e0]" title="White"></span>
                            <span className="color-dot bg-[#5c5c61]" title="Black"></span>
                          </div>

                          <div className="text-center px-6">
                            <h3 className="text-[#1d1d1f] dark:text-white text-base font-medium mb-1">
                              Magic Keyboard with Touch ID and Numeric Keypad
                            </h3>
                            <p className="text-[#1d1d1f] dark:text-white text-base font-medium">$199.00</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Magic Mouse */}
                    <div className="min-w-full w-full flex-shrink-0 snap-center">
                      <div className="bg-[#f5f5f7] dark:bg-[#1d1d1f] w-full">
                        <div className="flex flex-col items-center py-6">
                          <div className="w-full h-[400px] flex items-center justify-center mb-4">
                            {/* Product image */}
                            <div className="text-[#86868b] text-sm">[Magic Mouse]</div>
                          </div>

                          {/* Color options */}
                          <div className="flex justify-center mb-4 gap-2">
                            <span className="color-dot bg-[#e5e5e0]" title="White"></span>
                            <span className="color-dot bg-[#5c5c61]" title="Black"></span>
                          </div>

                          <div className="text-center px-6">
                            <h3 className="text-[#1d1d1f] dark:text-white text-base font-medium mb-1">Magic Mouse</h3>
                            <p className="text-[#1d1d1f] dark:text-white text-base font-medium">$99.00</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* USB-C to MagSafe 3 Cable */}
                    <div className="min-w-full w-full flex-shrink-0 snap-center">
                      <div className="bg-[#f5f5f7] dark:bg-[#1d1d1f] w-full">
                        <div className="flex flex-col items-center py-6">
                          <div className="w-full h-[400px] flex items-center justify-center mb-4">
                            {/* Product image */}
                            <div className="text-[#86868b] text-sm">[USB-C to MagSafe 3 Cable]</div>
                          </div>

                          {/* Color options */}
                          <div className="flex justify-center mb-4 gap-2">
                            <span className="color-dot bg-[#e5e5e0]" title="White"></span>
                            <span className="color-dot bg-[#5c5c61]" title="Black"></span>
                            <span className="color-dot bg-[#7d9bff]" title="Blue"></span>
                          </div>

                          <div className="text-center px-6">
                            <h3 className="text-[#1d1d1f] dark:text-white text-base font-medium mb-1">
                              USB-C to MagSafe 3 Cable (2 m)
                            </h3>
                            <p className="text-[#1d1d1f] dark:text-white text-base font-medium">$49.00</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Thunderbolt 4 Pro Cable */}
                    <div className="min-w-full w-full flex-shrink-0 snap-center">
                      <div className="bg-[#f5f5f7] dark:bg-[#1d1d1f] w-full">
                        <div className="flex flex-col items-center py-6">
                          <div className="w-full h-[400px] flex items-center justify-center mb-4">
                            {/* Product image */}
                            <div className="text-[#86868b] text-sm">[Thunderbolt 4 Pro Cable]</div>
                          </div>

                          {/* No color options */}
                          <div className="flex justify-center mb-4 h-[8px]">{/* Empty space to maintain layout */}</div>

                          <div className="text-center px-6">
                            <h3 className="text-[#1d1d1f] dark:text-white text-base font-medium mb-1">
                              Thunderbolt 4 Pro Cable (1 m)
                            </h3>
                            <p className="text-[#1d1d1f] dark:text-white text-base font-medium">$69.00</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Mobile Pagination Dots */}
              </div>

              {/* Desktop Product Carousel - Unchanged */}
              <div className="hidden md:block relative">
                {/* Products Grid */}
                <div
                  ref={macCarouselRef}
                  className="flex gap-6 overflow-x-auto pb-4 scroll-smooth hide-scrollbar"
                  style={{
                    scrollbarWidth: "none",
                    msOverflowStyle: "none",
                  }}
                >
                  {/* Magic Keyboard */}
                  <div className="min-w-[320px] bg-[#f5f5f7] dark:bg-[#1d1d1f] rounded-2xl p-8 flex flex-col items-center">
                    <div className="w-full h-[320px] bg-[#f5f5f7] dark:bg-[#1d1d1f] flex items-center justify-center mb-6">
                      {/* Placeholder for Magic Keyboard image */}
                      <div className="text-[#86868b] text-sm">[Magic Keyboard with Touch ID]</div>
                    </div>

                    {/* Color options */}
                    <div className="flex justify-center mb-6">
                      <span className="color-dot bg-[#e5e5e0]" title="White"></span>
                      <span className="color-dot bg-[#5c5c61]" title="Black"></span>
                    </div>

                    <div className="text-center">
                      <h3 className="text-[#1d1d1f] dark:text-white text-base font-medium mb-2">
                        Magic Keyboard with Touch ID and Numeric Keypad
                      </h3>
                      <p className="text-[#1d1d1f] dark:text-white text-base font-medium">$199.00</p>
                    </div>
                  </div>

                  {/* Magic Mouse */}
                  <div className="min-w-[320px] bg-[#f5f5f7] dark:bg-[#1d1d1f] rounded-2xl p-8 flex flex-col items-center">
                    <div className="w-full h-[320px] bg-[#f5f5f7] dark:bg-[#1d1d1f] flex items-center justify-center mb-6">
                      {/* Placeholder for Magic Mouse image */}
                      <div className="text-[#86868b] text-sm">[Magic Mouse]</div>
                    </div>

                    {/* Color options */}
                    <div className="flex justify-center mb-6">
                      <span className="color-dot bg-[#e5e5e0]" title="White"></span>
                      <span className="color-dot bg-[#5c5c61]" title="Black"></span>
                    </div>

                    <div className="text-center">
                      <h3 className="text-[#1d1d1f] dark:text-white text-base font-medium mb-2">Magic Mouse</h3>
                      <p className="text-[#1d1d1f] dark:text-white text-base font-medium">$99.00</p>
                    </div>
                  </div>

                  {/* USB-C to MagSafe 3 Cable */}
                  <div className="min-w-[320px] bg-[#f5f5f7] dark:bg-[#1d1d1f] rounded-2xl p-8 flex flex-col items-center">
                    <div className="w-full h-[320px] bg-[#f5f5f7] dark:bg-[#1d1d1f] flex items-center justify-center mb-6">
                      {/* Placeholder for USB-C to MagSafe 3 Cable image */}
                      <div className="text-[#86868b] text-sm">[USB-C to MagSafe 3 Cable]</div>
                    </div>

                    {/* Color options */}
                    <div className="flex justify-center mb-6">
                      <span className="color-dot bg-[#e5e5e0]" title="White"></span>
                      <span className="color-dot bg-[#5c5c61]" title="Black"></span>
                      <span className="color-dot bg-[#7d9bff]" title="Blue"></span>
                    </div>

                    <div className="text-center">
                      <h3 className="text-[#1d1d1f] dark:text-white text-base font-medium mb-2">
                        USB-C to MagSafe 3 Cable (2 m)
                      </h3>
                      <p className="text-[#1d1d1f] dark:text-white text-base font-medium">$49.00</p>
                    </div>
                  </div>

                  {/* Thunderbolt 4 Pro Cable */}
                  <div className="min-w-[320px] bg-[#f5f5f7] dark:bg-[#1d1d1f] rounded-2xl p-8 flex flex-col items-center">
                    <div className="w-full h-[320px] bg-[#f5f5f7] dark:bg-[#1d1d1f] flex items-center justify-center mb-6">
                      {/* Placeholder for Thunderbolt 4 Pro Cable image */}
                      <div className="text-[#86868b] text-sm">[Thunderbolt 4 Pro Cable]</div>
                    </div>

                    {/* No color options */}
                    <div className="flex justify-center mb-6 h-[8px]">{/* Empty space to maintain layout */}</div>

                    <div className="text-center">
                      <h3 className="text-[#1d1d1f] dark:text-white text-base font-medium mb-2">
                        Thunderbolt 4 Pro Cable (1 m)
                      </h3>
                      <p className="text-[#1d1d1f] dark:text-white text-base font-medium">$69.00</p>
                    </div>
                  </div>
                </div>

                {/* Apple-style left arrow navigation */}
                <button
                  onClick={() => scrollLeft(macCarouselRef, setMacActivePage, macActivePage)}
                  className={`hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-[#e5e5e5] shadow-md items-center justify-center cursor-pointer transition-all duration-300 hover:shadow-lg ${
                    showMacLeftArrow ? "opacity-100" : "opacity-0"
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
                  onClick={() => scrollRight(macCarouselRef, setMacActivePage, macActivePage)}
                  className={`hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-[#e5e5e5] shadow-md items-center justify-center cursor-pointer transition-all duration-300 hover:shadow-lg ${
                    showMacRightArrow ? "opacity-100" : "opacity-0"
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

              {/* Pagination Dots */}
              <div className="flex justify-center mt-8">
                {[0, 1, 2, 3].map((index) => (
                  <button
                    key={index}
                    onClick={() => handleMacDotClick(index)}
                    className={`pagination-dot ${macActivePage === index ? "active" : ""}`}
                    aria-label={`Page ${index + 1}`}
                    aria-current={macActivePage === index ? "true" : "false"}
                  ></button>
                ))}
              </div>

              {/* Shop All Link */}
              <div className="text-center mt-8">
                <a href="#" className="text-[#0066CC] text-sm hover:underline">
                  Shop all Mac accessories ›
                </a>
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
