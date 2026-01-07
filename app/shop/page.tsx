"use client"

import Image from "next/image"
import Link from "next/link"
import { ChevronRight } from "lucide-react"
import Navigation from "@/components/navigation"
import CountrySelector from "@/components/country-selector"
import { useEffect, useRef, useState } from "react"
import AppleFooter from "@/components/apple-footer"

export default function ShopPage() {
  const observerRef = useRef(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const videoContainerRef = useRef<HTMLDivElement>(null)
  const carouselRef = useRef(null)
  const benefitsCarouselRef = useRef(null)
  const [videoScale, setVideoScale] = useState(1)
  const [selectedCategory, setSelectedCategory] = useState("laptops")
  const [openSection, setOpenSection] = useState("mac-iphone")
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)

    // More comprehensive blocking of third-party requests that cause CORB errors
    const originalFetch = window.fetch
    const originalXHROpen = XMLHttpRequest.prototype.open
    const originalXHRSend = XMLHttpRequest.prototype.send

    // Block problematic domains that cause CORB errors
    const blockedDomains = [
      "launchdarkly.com",
      "datadoghq.com",
      "browser-intake-datadoghq.com",
      "logs.browser-intake-datadoghq.com",
      "analytics.google.com",
      "googletagmanager.com",
      "google-analytics.com",
      "doubleclick.net",
      "googlesyndication.com",
    ]

    // Block fetch requests
    window.fetch = function (...args) {
      const url = args[0]
      if (typeof url === "string") {
        const shouldBlock = blockedDomains.some((domain) => url.includes(domain))
        if (shouldBlock) {
          console.warn(`Blocked fetch request to prevent CORB: ${url}`)
          return Promise.reject(new Error(`Request blocked to prevent CORB: ${url}`))
        }
      }
      return originalFetch.apply(this, args)
    }

    // Block XMLHttpRequest
    XMLHttpRequest.prototype.open = function (method, url, ...rest) {
      if (typeof url === "string") {
        const shouldBlock = blockedDomains.some((domain) => url.includes(domain))
        if (shouldBlock) {
          console.warn(`Blocked XHR request to prevent CORB: ${url}`)
          return
        }
      }
      return originalXHROpen.call(this, method, url, ...rest)
    }

    // Block XMLHttpRequest send
    XMLHttpRequest.prototype.send = function (data) {
      // Check if this request should be blocked based on the URL
      if (this._url && typeof this._url === "string") {
        const shouldBlock = blockedDomains.some((domain) => this._url.includes(domain))
        if (shouldBlock) {
          console.warn(`Blocked XHR send to prevent CORB: ${this._url}`)
          return
        }
      }
      return originalXHRSend.call(this, data)
    }

    // Override the open method to store URL for later checking in send
    const originalOpen = XMLHttpRequest.prototype.open
    XMLHttpRequest.prototype.open = function (method, url, ...rest) {
      this._url = url
      if (typeof url === "string") {
        const shouldBlock = blockedDomains.some((domain) => url.includes(domain))
        if (shouldBlock) {
          console.warn(`Blocked XHR open to prevent CORB: ${url}`)
          return
        }
      }
      return originalOpen.call(this, method, url, ...rest)
    }

    // Block image requests that might cause CORB
    const originalImageSrc = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, "src")
    Object.defineProperty(HTMLImageElement.prototype, "src", {
      set: function (value) {
        if (typeof value === "string") {
          const shouldBlock = blockedDomains.some((domain) => value.includes(domain))
          if (shouldBlock) {
            console.warn(`Blocked image request to prevent CORB: ${value}`)
            return
          }
        }
        originalImageSrc.set.call(this, value)
      },
      get: originalImageSrc.get,
    })

    return () => {
      // Restore original functions
      window.fetch = originalFetch
      XMLHttpRequest.prototype.open = originalXHROpen
      XMLHttpRequest.prototype.send = originalXHRSend
      Object.defineProperty(HTMLImageElement.prototype, "src", originalImageSrc)
    }
  }, [])

  useEffect(() => {
    if (!isMounted) return

    // Auto-close the country selector when the store page loads
    const closeCountrySelector = () => {
      // Set the CSS variable to hide the country selector
      document.documentElement.style.setProperty("--country-selector-height", "0px")

      // Find the country selector element and completely remove it
      const selectorElement = document.querySelector("[data-country-selector]")
      if (selectorElement) {
        selectorElement.style.display = "none"
        selectorElement.style.height = "0"
      }
    }

    // Close the country selector immediately when the page loads
    closeCountrySelector()

    // Function to style the navbar
    const styleNavbar = () => {
      const navbarElement = document.querySelector("nav")
      if (navbarElement) {
        // Set solid background color to #fafafc instead of #f5f5f7
        navbarElement.style.backgroundColor = "#fafafc"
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
      navbarElement.style.backgroundColor = "#fafafc"

      const currentScrollY = window.scrollY
      const isMobile = window.innerWidth < 768

      // If scrolled down more than 100px, hide the navbar
      if (currentScrollY > 100) {
        navbarElement.style.transform = "translateY(-100%)"
      } else {
        // Otherwise show it
        navbarElement.style.transform = "translateY(0)"
      }

      // Handle video scaling on scroll (desktop only)
      if (videoContainerRef.current && !isMobile) {
        const maxScroll = 450 // Adjusted for smoother scaling
        const minScale = 0.85 // Increased from 0.7 to 0.85 so the video shrinks less

        // Calculate scale based on scroll position
        const newScale = Math.max(minScale, 1 - (currentScrollY / maxScroll) * (1 - minScale))
        setVideoScale(newScale)
      }
    }

    // Set up an interval to periodically check and reapply the navbar style
    // This is a fallback to ensure the style is maintained
    const styleInterval = setInterval(styleNavbar, 1000)

    window.addEventListener("scroll", handleScroll)

    return () => {
      window.removeEventListener("scroll", handleScroll)
      clearInterval(styleInterval)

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
        navbarElement.style.transition = "none"
        navbarElement.style.backgroundColor = ""
        navbarElement.style.backdropFilter = ""
        navbarElement.style.WebkitBackdropFilter = ""
      }
    }
  }, [isMounted])

  // Function to scroll the carousel left
  const scrollLeft = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({
        left: -400,
        behavior: "smooth",
      })
    }
  }

  // Function to scroll the carousel right
  const scrollRight = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({
        left: 400,
        behavior: "smooth",
      })
    }
  }

  // Function to scroll the benefits carousel left
  const scrollBenefitsLeft = () => {
    if (benefitsCarouselRef.current) {
      benefitsCarouselRef.current.scrollBy({
        left: -400,
        behavior: "smooth",
      })
    }
  }

  // Function to scroll the benefits carousel right
  const scrollBenefitsRight = () => {
    if (benefitsCarouselRef.current) {
      benefitsCarouselRef.current.scrollBy({
        left: 400,
        behavior: "smooth",
      })
    }
  }

  // Define product data for each category
  const productData = {
    laptops: [
      {
        name: 'MacBook Air 13" and 15"',
        image: "/placeholder.svg?height=240&width=300&text=MacBook+Air+13+and+15",
        chip: "M4 chip",
        description: "Strikingly thin and fast so you can work, play, or create anywhere.",
        price: "From $999 or $83.25/mo. for 12 mo.",
        isNew: true,
        learnMoreLink: "/mac/macbook-air",
        buyLink: "/shop/buy-mac/macbook-air",
        displaySize: '13.6" or 15.3"',
        displayDescription: "Liquid Retina display with 500 nits of brightness and support for 1 billion colors",
        chips: ["M4"],
        chipDescription: "Apple M4 chip",
      },
      {
        name: 'MacBook Pro 14" and 16"',
        image: "/placeholder.svg?height=240&width=300&text=MacBook+Pro+14+and+16",
        chip: "M4, M4 Pro, or M4 Max chip",
        description: "The most advanced Mac laptops for demanding workflows.",
        price: "From $1599 or $133.25/mo. for 12 mo.",
        isNew: false,
        learnMoreLink: "/mac/macbook-pro",
        buyLink: "/shop/buy-mac/macbook-pro",
        displaySize: '14.2" or 16.2"',
        displayDescription:
          "Liquid Retina XDR display with up to 1600 nits peak brightness, 1,000,000:1 contrast ratio",
        chips: ["M4", "M4 Pro", "M4 Max"],
        chipDescription: "Apple M4, M4 Pro, or M4 Max chip",
      },
    ],
    desktops: [
      {
        name: "iMac",
        image: "/placeholder.svg?height=240&width=240&text=iMac",
        chip: "M4 chip",
        description: "A stunning all-in-one desktop for creativity and productivity.",
        price: "From $1299 or $108.25/mo. for 12 mo.",
        isNew: false,
        learnMoreLink: "/mac/imac",
        buyLink: "/shop/buy-mac/imac",
        displaySize: '24"',
        displayDescription: "4.5K Retina display with 500 nits of brightness delivers sharp and vibrant detail",
        chips: ["M4"],
        chipDescription: "Apple M4 chip",
        hasColorOptions: true,
      },
      {
        name: "Mac mini",
        image: "/placeholder.svg?height=180&width=180&text=Mac+mini",
        chip: "M4 or M4 Pro chip",
        description: "The mini-est, most affordable Mac with mighty performance.",
        price: "From $599 or $49.91/mo. for 12 mo.",
        isNew: false,
        learnMoreLink: "/mac/mac-mini",
        buyLink: "/shop/buy-mac/mac-mini",
        displaySize: "—",
        displayDescription: "",
        chips: ["M4", "M4 Pro"],
        chipDescription: "Apple M4 or M4 Pro chip",
      },
      {
        name: "Mac Studio",
        image: "/placeholder.svg?height=180&width=180&text=Mac+Studio",
        chip: "M4 Max or M3 Ultra chip",
        description: "Powerful performance and extensive connectivity for pro workflows.",
        price: "From $1999 or $166.58/mo. for 12 mo.",
        isNew: true,
        learnMoreLink: "/mac/mac-studio",
        buyLink: "/shop/buy-mac/mac-studio",
        displaySize: "—",
        displayDescription: "",
        chips: ["M4 Max", "M3 Ultra"],
        chipDescription: "Apple M4 Max or M3 Ultra chip",
      },
      {
        name: "Mac Pro",
        image: "/placeholder.svg?height=240&width=180&text=Mac+Pro",
        chip: "M2 Ultra chip",
        description: "A pro workstation with PCIe expansion for demanding workflows.",
        price: "From $6999 or $583.25/mo. for 12 mo.",
        isNew: false,
        learnMoreLink: "/mac/mac-pro",
        buyLink: "/shop/buy-mac/mac-pro",
        displaySize: "—",
        displayDescription: "",
        chips: ["M2 Ultra"],
        chipDescription: "Apple M2 Ultra chip",
      },
    ],
    displays: [
      {
        name: "Studio Display",
        image: "/placeholder.svg?height=240&width=240&text=Studio+Display",
        chip: "A15 Bionic chip",
        description: "The 27-inch 5K Retina display with an advanced camera and audio.",
        price: "From $1599 or $133.25/mo. for 12 mo.",
        isNew: false,
        learnMoreLink: "/mac/studio-display",
        buyLink: "/shop/buy-mac/studio-display",
        displaySize: '27"',
        displayDescription: "5K Retina display with 600 nits of brightness and P3 wide color",
        chips: ["A15"],
        chipDescription: "A15 Bionic chip",
      },
      {
        name: "Pro Display XDR",
        image: "/placeholder.svg?height=240&width=240&text=Pro+Display+XDR",
        chip: "",
        description: "The ultimate display for professionals with Extreme Dynamic Range.",
        price: "From $4999 or $416.58/mo. for 12 mo.",
        isNew: false,
        learnMoreLink: "/mac/pro-display-xdr",
        buyLink: "/shop/buy-mac/pro-display-xdr",
        displaySize: '32"',
        displayDescription:
          "6K Retina display with 1600 nits peak brightness, 1,000,000:1 contrast ratio, and Extreme Dynamic Range",
        chips: [],
        chipDescription: "",
      },
    ],
  }

  // Get current products based on selected category
  const currentProducts = productData[selectedCategory as keyof typeof productData]

  // Get window width safely for style calculations - use fixed value for SSR
  const getWindowWidth = () => {
    return isMounted ? window.innerWidth : 1024
  }

  // Don't render dynamic content until mounted to prevent hydration mismatch
  if (!isMounted) {
    return (
      <main className="min-h-screen bg-[#f5f5f7] text-[#1d1d1f]">
        <div data-country-selector className="hidden h-0">
          <CountrySelector />
        </div>
        <Navigation />
        <div className="w-full h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[#f5f5f7] text-[#1d1d1f]">
      {/* Country Selector (will be completely removed) */}
      <div data-country-selector className="hidden h-0">
        <CountrySelector />
      </div>

      <Navigation />

      {/* Mac navigation */}
      <section className="w-full bg-[#fafafc] py-4 overflow-x-auto">
        <div className="max-w-[980px] mx-auto px-4 sm:px-6">
          <div className="flex justify-start md:justify-center space-x-8 sm:space-x-12 min-w-max">
            <Link href="/mac/macbook-air" className="flex flex-col items-center group">
              <div className="w-[54px] h-[54px] mb-2">
                <Image
                  src="/placeholder.svg?height=54&width=54"
                  alt="MacBook Air icon"
                  width={54}
                  height={54}
                  className="w-full h-auto"
                />
              </div>
              <span className="text-xs text-center">MacBook Air</span>
              <span className="text-xs text-[#bf4800] mt-0.5">New</span>
            </Link>

            <Link href="/mac/macbook-pro" className="flex flex-col items-center group">
              <div className="w-[54px] h-[54px] mb-2">
                <Image
                  src="/placeholder.svg?height=54&width=54"
                  alt="MacBook Pro icon"
                  width={54}
                  height={54}
                  className="w-full h-auto"
                />
              </div>
              <span className="text-xs text-center">MacBook Pro</span>
            </Link>

            <Link href="/mac/imac" className="flex flex-col items-center group">
              <div className="w-[54px] h-[54px] mb-2">
                <Image
                  src="/placeholder.svg?height=54&width=54"
                  alt="iMac icon"
                  width={54}
                  height={54}
                  className="w-full h-auto"
                />
              </div>
              <span className="text-xs text-center">iMac</span>
            </Link>

            <Link href="/mac/mac-mini" className="flex flex-col items-center group">
              <div className="w-[54px] h-[54px] mb-2">
                <Image
                  src="/placeholder.svg?height=54&width=54"
                  alt="Mac mini icon"
                  width={54}
                  height={54}
                  className="w-full h-auto"
                />
              </div>
              <span className="text-xs text-center">Mac mini</span>
            </Link>

            <Link href="/mac/mac-studio" className="flex flex-col items-center group">
              <div className="w-[54px] h-[54px] mb-2">
                <Image
                  src="/placeholder.svg?height=54&width=54"
                  alt="Mac Studio icon"
                  width={54}
                  height={54}
                  className="w-full h-auto"
                />
              </div>
              <span className="text-xs text-center">Mac Studio</span>
              <span className="text-xs text-[#bf4800] mt-0.5">New</span>
            </Link>

            <Link href="/mac/mac-pro" className="flex flex-col items-center group">
              <div className="w-[54px] h-[54px] mb-2">
                <Image
                  src="/placeholder.svg?height=54&width=54"
                  alt="Mac Pro icon"
                  width={54}
                  height={54}
                  className="w-full h-auto"
                />
              </div>
              <span className="text-xs text-center">Mac Pro</span>
            </Link>

            <Link href="/mac/help-me-choose" className="flex flex-col items-center group">
              <div className="w-[54px] h-[54px] mb-2">
                <Image
                  src="/placeholder.svg?height=54&width=54"
                  alt="Help Me Choose icon"
                  width={54}
                  height={54}
                  className="w-full h-auto"
                />
              </div>
              <span className="text-xs text-center">Help Me Choose</span>
            </Link>

            <Link href="/mac/compare" className="flex flex-col items-center group">
              <div className="w-[54px] h-[54px] mb-2">
                <Image
                  src="/placeholder.svg?height=54&width=54"
                  alt="Compare icon"
                  width={54}
                  height={54}
                  className="w-full h-auto"
                />
              </div>
              <span className="text-xs text-center">Compare</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Trade-in banner */}
      <section className="w-full bg-[#f5f5f7] py-3 text-center text-sm">
        <p className="px-4">
          Buy Mac with education savings.*
          <Link href="/shop/mac" className="text-[#0066cc] hover:underline ml-1">
            Shop <ChevronRight className="inline h-3 w-3" />
          </Link>
        </p>
      </section>

      {/* Mac header and video - with responsive handling */}
      <section className="w-full bg-white py-6 md:py-10">
        <div className="relative">
          <div className="max-w-[1920px] mx-auto px-4 md:px-0">
            <div className="flex flex-col justify-between items-start mb-4 md:mb-8 md:flex-row md:items-center max-w-[1600px] mx-auto">
              <h1 className="text-4xl md:text-6xl font-semibold tracking-tight">Mac</h1>
              <p className="text-xl md:text-3xl mt-2 md:mt-0">
                If you can dream it,
                <br />
                Mac can do it.
              </p>
            </div>

            {/* Video container with conditional styling for mobile */}
            <div
              ref={videoContainerRef}
              className="relative w-full overflow-hidden bg-black transition-all duration-300 ease-out"
              style={{
                transform: getWindowWidth() >= 768 ? `scale(${videoScale})` : "none",
                transformOrigin: "center top",
                height: "calc(100vh - 160px)",
                minHeight: "740px",
                maxHeight: "940px",
                width: "calc(100% - 2rem)",
                marginLeft: "auto",
                marginRight: "auto",
                borderRadius: "12px 12px 32px 32px", // Always apply rounded corners on both mobile and desktop
                transition: getWindowWidth() >= 768 ? "all 0.3s ease-out" : "none",
              }}
            >
              <video
                ref={videoRef}
                className="w-full h-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                poster="/placeholder-kid9r.png"
              >
                <source src="/placeholder.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>

              {/* Pause/Play button */}
              <button
                className="absolute bottom-6 right-6 bg-white/20 backdrop-blur-md rounded-full p-3 hover:bg-white/30 transition-colors"
                onClick={() => {
                  if (videoRef.current) {
                    if (videoRef.current.paused) {
                      videoRef.current.play()
                    } else {
                      videoRef.current.pause()
                    }
                  }
                }}
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M10 9V15M14 9V15M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Get to know Mac feature carousel - mobile responsive */}
      <section className="w-full bg-white py-8 md:py-16 overflow-visible relative">
        <div className="w-full max-w-none mx-auto px-0 overflow-visible">
          {/* Heading positioned for mobile and desktop */}
          <div className="flex justify-start px-4 md:pl-[10%] mb-4 md:mb-8">
            <h2 className="text-3xl md:text-5xl font-semibold">Get to know Mac.</h2>
          </div>

          <div className="relative overflow-visible">
            {/* Carousel container with mobile adjustments */}
            <div
              ref={carouselRef}
              className="flex space-x-4 md:space-x-8 pb-8 overflow-x-auto hide-scrollbar scroll-smooth pl-4 md:pl-[5%] carousel-container"
              style={{
                scrollbarWidth: "none",
                msOverflowStyle: "none",
                paddingRight: getWindowWidth() >= 768 ? "5%" : "1rem",
              }}
            >
              {/* Card 1 - Apple Intelligence - smaller on mobile */}
              <div className="w-[300px] md:w-[400px] h-[400px] md:h-[800px] flex-shrink-0 rounded-2xl md:rounded-3xl overflow-hidden shadow-sm carousel-card relative">
                <Image
                  src="/placeholder.svg?height=800&width=400&text=Apple Intelligence"
                  alt="Apple Intelligence"
                  width={400}
                  height={800}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 md:bottom-8 right-4 md:right-8 bg-white/20 backdrop-blur-md rounded-full p-2 md:p-3 hover:bg-white/30 transition-colors">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M12 5V19M5 12H19"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>

              {/* Card 2 - Performance */}
              <div className="w-[300px] md:w-[400px] h-[400px] md:h-[800px] flex-shrink-0 rounded-2xl md:rounded-3xl overflow-hidden shadow-sm carousel-card relative">
                <Image
                  src="/placeholder.svg?height=800&width=400&text=Performance"
                  alt="Performance"
                  width={400}
                  height={800}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 md:bottom-8 right-4 md:right-8 bg-white/20 backdrop-blur-md rounded-full p-2 md:p-3 hover:bg-white/30 transition-colors">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M12 5V19M5 12H19"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>

              {/* Card 3 - Mac and iPhone */}
              <div className="w-[300px] md:w-[400px] h-[400px] md:h-[800px] flex-shrink-0 rounded-2xl md:rounded-3xl overflow-hidden shadow-sm carousel-card relative">
                <Image
                  src="/placeholder.svg?height=800&width=400&text=Mac and iPhone"
                  alt="Mac and iPhone"
                  width={400}
                  height={800}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 md:bottom-8 right-4 md:right-8 bg-white/20 backdrop-blur-md rounded-full p-2 md:p-3 hover:bg-white/30 transition-colors">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 5V19M5 12H19" stroke="white" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>

              {/* Card 4 - Compatibility */}
              <div className="w-[300px] md:w-[400px] h-[400px] md:h-[800px] flex-shrink-0 rounded-2xl md:rounded-3xl overflow-hidden shadow-sm carousel-card relative">
                <Image
                  src="/placeholder.svg?height=800&width=400&text=Compatibility"
                  alt="Compatibility"
                  width={400}
                  height={800}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 md:bottom-8 right-4 md:right-8 bg-white/20 backdrop-blur-md rounded-full p-2 md:p-3 hover:bg-white/30 transition-colors">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M12 5V19M5 12H19"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>

              {/* Card 5 - Privacy */}
              <div className="w-[300px] md:w-[400px] h-[400px] md:h-[800px] flex-shrink-0 rounded-2xl md:rounded-3xl overflow-hidden shadow-sm carousel-card relative">
                <Image
                  src="/placeholder.svg?height=800&width=400&text=Privacy and Security"
                  alt="Privacy and Security"
                  width={400}
                  height={800}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 md:bottom-8 right-4 md:right-8 bg-white/20 backdrop-blur-md rounded-full p-2 md:p-3 hover:bg-white/30 transition-colors">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M12 5V19M5 12H19"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>

              {/* Card 6 - Accessibility */}
              <div className="w-[300px] md:w-[400px] h-[400px] md:h-[800px] flex-shrink-0 rounded-2xl md:rounded-3xl overflow-hidden shadow-sm carousel-card relative">
                <Image
                  src="/placeholder.svg?height=800&width=400&text=Accessibility"
                  alt="Accessibility"
                  width={400}
                  height={800}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 md:bottom-8 right-4 md:right-8 bg-white/20 backdrop-blur-md rounded-full p-2 md:p-3 hover:bg-white/30 transition-colors">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M12 5V19M5 12H19"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>

              {/* Card 7 - Environment */}
              <div className="w-[300px] md:w-[400px] h-[400px] md:h-[800px] flex-shrink-0 rounded-2xl md:rounded-3xl overflow-hidden shadow-sm carousel-card relative">
                <Image
                  src="/placeholder.svg?height=800&width=400&text=Environment"
                  alt="Environment"
                  width={400}
                  height={800}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 md:bottom-8 right-4 md:right-8 bg-white/20 backdrop-blur-md rounded-full p-2 md:p-3 hover:bg-white/30 transition-colors">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M12 5V19M5 12H19"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>

              {/* Card 8 - Education */}
              <div className="w-[300px] md:w-[400px] h-[400px] md:h-[800px] flex-shrink-0 rounded-2xl md:rounded-3xl overflow-hidden shadow-sm carousel-card relative">
                <Image
                  src="/placeholder.svg?height=800&width=400&text=Education"
                  alt="Education"
                  width={400}
                  height={800}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 md:bottom-8 right-4 md:right-8 bg-white/20 backdrop-blur-md rounded-full p-2 md:p-3 hover:bg-white/30 transition-colors">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M12 5V19M5 12H19"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>

              {/* Card 9 - Business */}
              <div className="w-[300px] md:w-[400px] h-[400px] md:h-[800px] flex-shrink-0 rounded-2xl md:rounded-3xl overflow-hidden shadow-sm carousel-card relative">
                <Image
                  src="/placeholder.svg?height=800&width=400&text=Business"
                  alt="Business"
                  width={400}
                  height={800}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 md:bottom-8 right-4 md:right-8 bg-white/20 backdrop-blur-md rounded-full p-2 md:p-3 hover:bg-white/30 transition-colors">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M12 5V19M5 12H19"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>

              {/* Card 10 - Creativity */}
              <div className="w-[300px] md:w-[400px] h-[400px] md:h-[800px] flex-shrink-0 rounded-2xl md:rounded-3xl overflow-hidden shadow-sm carousel-card relative">
                <Image
                  src="/placeholder.svg?height=800&width=400&text=Creativity"
                  alt="Creativity"
                  width={400}
                  height={800}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 md:bottom-8 right-4 md:right-8 bg-white/20 backdrop-blur-md rounded-full p-2 md:p-3 hover:bg-white/30 transition-colors">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 5V19M5 12H19" stroke="white" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Navigation arrows - visible on both mobile and desktop */}
            <div className="flex justify-end mt-8 pr-10 md:pr-20 xl:pr-32">
              <button
                onClick={scrollLeft}
                className="w-12 h-12 rounded-full flex items-center justify-center bg-[#f5f5f7] hover:bg-[#e5e5e5] transition-colors mx-2 border-2 border-[#d1d1d6]"
                aria-label="Scroll left"
              >
                <svg width="12" height="20" viewBox="0 0 12 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M11 1L2 10L11 19"
                    stroke="#1d1d1f"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <button
                onClick={scrollRight}
                className="w-12 h-12 rounded-full flex items-center justify-center bg-[#f5f5f7] hover:bg-[#e5e5e5] transition-colors mx-2 border-2 border-[#d1d1d6]"
                aria-label="Scroll right"
              >
                <svg width="12" height="20" viewBox="0 0 12 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M1 1L10 10L1 19"
                    stroke="#1d1d1f"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Add custom CSS to hide scrollbar and adjust for mobile */}
        <style jsx>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .carousel-container {
          padding-top: 20px;
          padding-bottom: 20px;
          margin-top: -20px;
          margin-bottom: -20px;
        }
        .carousel-card {
          transition: transform 0.3s ease;
          transform-origin: center center;
        }
        @media (min-width: 768px) {
          .carousel-card:hover {
            transform: scale(1.02);
            z-index: 10;
          }
        }
        @media (max-width: 767px) {
          .carousel-card {
            transition: none;
          }
        }
      `}</style>
      </section>

      {/* Mobile-specific feature cards that match the screenshots */}
      <div className="md:hidden mt-8 px-4">
        <div className="bg-[#f5f5f7] rounded-2xl overflow-hidden p-4 mb-4">
          <h3 className="text-sm text-gray-600 mb-1">Apple Intelligence and macOS</h3>
          <h4 className="text-2xl font-semibold mb-2">
            Easy to use.
            <br />
            Easy to love.
          </h4>
          <div className="mt-4">
            <Image
              src="/placeholder.svg?height=400&width=300&text=macOS+with+Siri"
              alt="macOS with Siri"
              width={300}
              height={400}
              className="w-full h-auto rounded-xl"
            />
          </div>
        </div>

        <div className="bg-[#000000] text-white rounded-2xl overflow-hidden p-4 mb-4">
          <h3 className="text-sm text-gray-400 mb-1">Performance and power</h3>
          <h4 className="text-2xl font-semibold mb-2">Go fast. Go far.</h4>
          <div className="mt-4">
            <Image
              src="/placeholder.svg?height=400&width=300&text=MacBook+Performance"
              alt="MacBook Performance"
              width={300}
              height={400}
              className="w-full h-auto rounded-xl"
            />
          </div>
        </div>

        {/* Navigation dots for mobile cards */}
        <div className="flex justify-center mt-8 space-x-2">
          <button className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
            <span className="w-2 h-2 bg-gray-500 rounded-full"></span>
          </button>
          <button className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
            <span className="w-2 h-2 bg-gray-500 rounded-full"></span>
          </button>
        </div>
      </div>

      {/* Help me choose section */}
      <section className="w-full bg-white py-32">
        <div className="max-w-[1920px] mx-auto px-4 sm:px-6">
          <div className="max-w-[1600px] mx-auto">
            <h2 className="text-6xl font-semibold mb-16 pl-4">Help me choose.</h2>

            <div className="bg-[#f5f5f7] rounded-3xl overflow-hidden shadow-sm" style={{ borderRadius: "30px" }}>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-0">
                <div className="md:col-span-3 p-16 md:p-24 flex flex-col justify-center">
                  <h3 className="text-3xl font-semibold mb-6">
                    Answer a few questions to
                    <br />
                    find the best Mac for you.
                  </h3>
                  <Link
                    href="/mac/help-me-choose"
                    className="bg-[#0071e3] text-white rounded-full px-6 py-3 text-base font-normal hover:bg-[#0077ed] transition-colors duration-200 inline-block w-fit mt-8"
                  >
                    Get started
                  </Link>
                </div>

                <div className="md:col-span-2 p-12 md:p-16 flex items-center justify-center">
                  <Image
                    src="/placeholder.svg?height=600&width=700&text=Mac+devices+with+colorful+hello"
                    alt="Mac devices with colorful hello text"
                    width={700}
                    height={600}
                    className="w-full h-auto"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Explore the lineup section */}
      <section className="w-full bg-[#fafafa] pt-20 pb-32">
        <div className="w-full max-w-[1800px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start mb-16 px-10 md:px-6 relative">
            <h2 className="text-6xl font-semibold">Explore the lineup.</h2>
            <div className="absolute right-6 top-2 flex space-x-8">
              <Link
                href="/mac/help-me-choose"
                className="text-[#0066cc] font-normal hover:underline flex items-center text-xl"
              >
                Help me choose <ChevronRight className="h-5 w-5 ml-1" />
              </Link>
              <Link
                href="/mac/compare"
                className="text-[#0066cc] font-normal hover:underline flex items-center text-xl"
              >
                Compare all models <ChevronRight className="h-5 w-5 ml-1" />
              </Link>
            </div>
          </div>

          {/* Category tabs with white background - more compact */}
          <div className="flex mb-12 bg-white rounded-full p-1 mx-10 w-fit">
            <button
              className={`px-8 py-3 ${selectedCategory === "laptops" ? "bg-[#1d1d1f] text-white" : "bg-white text-[#1d1d1f] hover:bg-gray-100"} rounded-full font-medium transition-colors`}
              onClick={() => setSelectedCategory("laptops")}
            >
              Laptops
            </button>
            <button
              className={`px-8 py-3 ${selectedCategory === "desktops" ? "bg-[#1d1d1f] text-white" : "bg-white text-[#1d1d1f] hover:bg-gray-100"} rounded-full font-medium transition-colors`}
              onClick={() => setSelectedCategory("desktops")}
            >
              Desktops
            </button>
            <button
              className={`px-8 py-3 ${selectedCategory === "displays" ? "bg-[#1d1d1f] text-white" : "bg-white text-[#1d1d1f] hover:bg-gray-100"} rounded-full font-medium transition-colors`}
              onClick={() => setSelectedCategory("displays")}
            >
              Displays
            </button>
          </div>

          {/* Product grid - using a consistent grid layout with equal width columns */}
          <div className="px-10">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {/* Map through products and render each with identical structure */}
              {currentProducts.map((product, index) => (
                <div key={index} className="product-card flex flex-col items-center">
                  {/* Product Image - Fixed height container */}
                  <div className="mb-6 flex justify-center items-center h-[220px] w-full">
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      width={240}
                      height={240}
                      className="max-h-[220px] w-auto object-contain"
                    />
                  </div>

                  {/* Color options or indicator dots */}
                  <div className="flex justify-center space-x-2 mb-6 h-2">
                    {product.hasColorOptions ? (
                      <>
                        <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                        <span className="w-2 h-2 rounded-full bg-green-500"></span>
                        <span className="w-2 h-2 rounded-full bg-pink-500"></span>
                        <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                        <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
                        <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                        <span className="w-2 h-2 rounded-full bg-gray-300"></span>
                      </>
                    ) : null}
                  </div>

                  {/* Product Info - All with fixed heights */}
                  <div className="text-center w-full px-4">
                    <div className="h-6">{product.isNew && <span className="text-[#bf4800] text-sm">New</span>}</div>
                    <h3 className="text-3xl font-semibold mt-1 h-10 line-clamp-1">{product.name}</h3>
                    <p className="text-xl mt-1 h-6 line-clamp-1">{product.chip}</p>

                    <p className="mt-3 text-[#1d1d1f] text-base h-12 line-clamp-2">{product.description}</p>

                    <p className="mt-3 text-[#1d1d1f] text-base h-6 line-clamp-1">{product.price}</p>

                    <div className="mt-6 flex justify-center space-x-6 h-12">
                      <a
                        href={product.learnMoreLink}
                        className="bg-[#0071e3] text-white rounded-full px-6 py-3 text-base font-medium hover:bg-[#0077ed] transition-colors duration-200"
                      >
                        Learn more
                      </a>
                      <a
                        href={product.buyLink}
                        className="text-[#0066cc] hover:underline text-base font-medium flex items-center"
                      >
                        Buy <ChevronRight className="h-5 w-5 ml-1" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}

              {/* Add empty placeholder cards to maintain grid layout if needed */}
              {currentProducts.length < 4 &&
                Array(4 - currentProducts.length)
                  .fill(0)
                  .map((_, index) => <div key={`empty-${index}`} className="product-card invisible"></div>)}
            </div>

            {/* Single continuous divider line */}
            <div className="border-t border-[#d2d2d7] my-8 w-full"></div>

            {/* Specs section - using the same grid layout */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {/* Map through products and render specs with identical structure */}
              {currentProducts.map((product, index) => (
                <div key={`specs-${index}`} className="text-center px-4">
                  <h4 className="text-xl font-semibold h-6">{product.displaySize}</h4>
                  <p className="mt-2 text-xs text-[#1d1d1f] h-12 line-clamp-3">{product.displayDescription}</p>

                  <div className="mt-6 flex justify-center space-x-2 h-12">
                    {product.chips.map((chip, chipIndex) => (
                      <div key={chipIndex} className="w-12 h-12 bg-black rounded-lg flex items-center justify-center">
                        <span className="text-white text-xs font-semibold">{chip}</span>
                      </div>
                    ))}
                  </div>

                  <p className="mt-2 text-[#1d1d1f] text-xs h-4">{product.chipDescription}</p>
                </div>
              ))}

              {/* Add empty placeholder specs to maintain grid layout if needed */}
              {currentProducts.length < 4 &&
                Array(4 - currentProducts.length)
                  .fill(0)
                  .map((_, index) => <div key={`empty-specs-${index}`} className="invisible"></div>)}
            </div>
          </div>
        </div>
      </section>

      {/* Switch to Mac section */}
      <section className="w-full bg-[#fafafa] pt-32 pb-20">
        <div className="max-w-[1800px] mx-auto px-10">
          <h2 className="text-5xl font-semibold mb-10">Switch to Mac.</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left card */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm p-7">
              <h3 className="text-3xl font-semibold mb-3">Give us the old. Save on the new.</h3>
              <p className="text-base mb-5">
                With Apple Trade In, you can get a great value for your current device and apply it toward a new one. If
                your device isn't eligible for credit, we'll recycle it for free.
              </p>
              <a href="/trade-in" className="text-[#0066cc] hover:underline flex items-center text-base">
                See what your device is worth <ChevronRight className="h-5 w-5 ml-1" />
              </a>

              <div className="flex mt-6 space-x-3">
                <div className="w-1/2">
                  <Image
                    src="/placeholder.svg?height=200&width=200&text=MacBook+with+stickers"
                    alt="MacBook with stickers"
                    width={200}
                    height={200}
                    className="w-full h-auto rounded-xl"
                  />
                </div>
                <div className="w-1/2">
                  <Image
                    src="/placeholder.svg?height=200&width=200&text=New+MacBook"
                    alt="New MacBook"
                    width={200}
                    height={200}
                    className="w-full h-auto rounded-xl"
                  />
                </div>
              </div>
            </div>

            {/* Right card */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm p-7">
              <h3 className="text-3xl font-semibold mb-3">
                Mac does <span className="bg-black text-white px-2">that</span>.
              </h3>
              <p className="text-base mb-5">See how easy it is to switch to Mac.</p>
              <a href="/switch-to-mac" className="text-[#0066cc] hover:underline flex items-center text-base">
                Learn more <ChevronRight className="h-5 w-5 ml-1" />
              </a>

              <div className="mt-6 flex justify-center">
                <Image
                  src="/placeholder.svg?height=200&width=400&text=Mac+devices+lineup"
                  alt="Mac devices lineup"
                  width={400}
                  height={200}
                  className="w-full max-w-[400px] h-auto rounded-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Apple is the best place to buy Mac section */}
      <section className="w-full bg-[#fafafa] py-20 overflow-visible relative">
        <div className="w-full max-w-none mx-auto px-0 overflow-visible">
          <div className="flex justify-between items-center mb-16 pl-[10%] pr-[10%]">
            <h2 className="text-5xl font-semibold">
              Why Apple is the best
              <br />
              place to buy Mac.
            </h2>
            <Link href="/shop/mac" className="text-[#0066cc] hover:underline flex items-center">
              Shop Mac <ChevronRight className="h-5 w-5 ml-1" />
            </Link>
          </div>
          <div className="relative overflow-visible">
            {/* Cards container with horizontal scrolling */}
            <div
              ref={benefitsCarouselRef}
              className="flex space-x-8 pb-8 overflow-x-auto hide-scrollbar scroll-smooth pl-[5%] carousel-container"
              style={{
                scrollbarWidth: "none",
                msOverflowStyle: "none",
                paddingRight: "5%", // Reduced padding for larger screens
              }}
            >
              {/* Card 1 - Pay over time */}
              <div className="w-[400px] flex-shrink-0 rounded-3xl overflow-hidden shadow-sm carousel-card bg-white p-8 flex flex-col">
                <div className="mb-4">
                  <svg width="44" height="44" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="3" y="5" width="18" height="14" rx="2" stroke="#1d1d1f" strokeWidth="1.5" />
                    <path d="M7 15h4" stroke="#1d1d1f" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">Pay over time, interest-free.</h3>
                <p className="text-sm mb-4">When you choose to check out with Apple Card Monthly Installments.*</p>
                <div className="mt-auto">
                  <button className="w-8 h-8 rounded-full bg-[#f5f5f7] flex items-center justify-center border border-gray-300">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 5v14M5 12h14" stroke="#1d1d1f" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Card 2 - Save with Apple Trade In */}
              <div className="w-[400px] flex-shrink-0 rounded-3xl overflow-hidden shadow-sm carousel-card bg-white p-8 flex flex-col">
                <div className="mb-4">
                  <svg width="44" height="44" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="4" y="4" width="16" height="12" rx="2" stroke="#1d1d1f" strokeWidth="1.5" />
                    <path d="M8 20h8M12 16v4" stroke="#1d1d1f" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">Save with Apple Trade In.</h3>
                <p className="text-sm mb-4">Get credit toward your next Mac when you trade in an eligible device.*</p>
                <div className="mt-auto">
                  <button className="w-8 h-8 rounded-full bg-[#f5f5f7] flex items-center justify-center border border-gray-300">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 5v14M5 12h14" stroke="#1d1d1f" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Card 3 - Save with education pricing */}
              <div className="w-[400px] flex-shrink-0 rounded-3xl overflow-hidden shadow-sm carousel-card bg-white p-8 flex flex-col">
                <div className="mb-4">
                  <svg width="44" height="44" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 4l10 5-10 5-10-5 10-5z" stroke="#1d1d1f" strokeWidth="1.5" />
                    <path
                      d="M19 12v4M5 9v6.5c0 1.5 3 3 7 3s7-1.5 7-3V9"
                      stroke="#1d1d1f"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">Save with education pricing.</h3>
                <p className="text-sm mb-4">Students and educators can save exclusively through the Apple Store.*</p>
                <div className="mt-auto">
                  <button className="w-8 h-8 rounded-full bg-[#f5f5f7] flex items-center justify-center border border-gray-300">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 5v14M5 12h14" stroke="#1d1d1f" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Card 4 - Customize your Mac */}
              <div className="w-[400px] flex-shrink-0 rounded-3xl overflow-hidden shadow-sm carousel-card bg-white p-8 flex flex-col">
                <div className="mb-4">
                  <svg width="44" height="44" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="3" y="4" width="18" height="12" rx="2" stroke="#1d1d1f" strokeWidth="1.5" />
                    <path d="M8 20h8M12 16v4" stroke="#1d1d1f" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">Customize your Mac.</h3>
                <p className="text-sm mb-4">Choose your chip, memory, storage, even color.</p>
                <div className="mt-auto">
                  <button className="w-8 h-8 rounded-full bg-[#f5f5f7] flex items-center justify-center border border-gray-300">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 5v14M5 12h14" stroke="#1d1d1f" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Card 5 - Get flexible delivery */}
              <div className="w-[400px] flex-shrink-0 rounded-3xl overflow-hidden shadow-sm carousel-card bg-white p-8 flex flex-col">
                <div className="mb-4">
                  <svg width="44" height="44" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M16 16v-4h4l2 4v4h-2M2 16h14M5 20a2 2 0 100-4 2 2 0 000 4zM19 20a2 2 0 100-4 2 2 0 000 4z"
                      stroke="#1d1d1f"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <path d="M2 8h8v8H2V8z" stroke="#1d1d1f" strokeWidth="1.5" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">Get flexible delivery and easy pickup.</h3>
                <p className="text-sm mb-4">
                  Choose from two-hour delivery from an Apple Store, free delivery, or easy pickup options.
                </p>
                <div className="mt-auto">
                  <button className="w-8 h-8 rounded-full bg-[#f5f5f7] flex items-center justify-center border border-gray-300">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 5v14M5 12h14" stroke="#1d1d1f" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Card 6 - Free personal setup */}
              <div className="w-[400px] flex-shrink-0 rounded-3xl overflow-hidden shadow-sm carousel-card bg-white p-8 flex flex-col">
                <div className="mb-4">
                  <svg width="44" height="44" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"
                      stroke="#1d1d1f"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <circle cx="8.5" cy="7" r="4" stroke="#1d1d1f" strokeWidth="1.5" strokeLinecap="round" />
                    <path d="M20 8v6M17 11h6" stroke="#1d1d1f" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">Free personal setup.</h3>
                <p className="text-sm mb-4">We'll help you set up your new Mac and transfer your data.</p>
                <div className="mt-auto">
                  <button className="w-8 h-8 rounded-full bg-[#f5f5f7] flex items-center justify-center border border-gray-300">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 5v14M5 12h14" stroke="#1d1d1f" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Card 7 - Free online personal sessions */}
              <div className="w-[400px] flex-shrink-0 rounded-3xl overflow-hidden shadow-sm carousel-card bg-white p-8 flex flex-col">
                <div className="mb-4">
                  <svg width="44" height="44" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="2" y="4" width="20" height="16" rx="2" stroke="#1d1d1f" strokeWidth="1.5" />
                    <path d="M10 10l4 2-4 2v-4z" fill="#1d1d1f" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">Free online personal sessions.</h3>
                <p className="text-sm mb-4">
                  Learn the basics or take your skills to the next level with a free personal session.
                </p>
                <div className="mt-auto">
                  <button className="w-8 h-8 rounded-full bg-[#f5f5f7] flex items-center justify-center border border-gray-300">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 5v14M5 12h14" stroke="#1d1d1f" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Card 8 - AppleCare+ protection */}
              <div className="w-[400px] flex-shrink-0 rounded-3xl overflow-hidden shadow-sm carousel-card bg-white p-8 flex flex-col">
                <div className="mb-4">
                  <svg width="44" height="44" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
                      stroke="#1d1d1f"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9 12l2 2 4-4"
                      stroke="#1d1d1f"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">AppleCare+ protection.</h3>
                <p className="text-sm mb-4">
                  Add AppleCare+ for Mac to extend your coverage and include accidental damage protection.
                </p>
                <div className="mt-auto">
                  <button className="w-8 h-8 rounded-full bg-[#f5f5f7] flex items-center justify-center border border-gray-300">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 5v14M5 12h14" stroke="#1d1d1f" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Card 9 - Flexible payment options */}
              <div className="w-[400px] flex-shrink-0 rounded-3xl overflow-hidden shadow-sm carousel-card bg-white p-8 flex flex-col">
                <div className="mb-4">
                  <svg width="44" height="44" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2 8.5h20M6 16.5h2M10.5 16.5h4" stroke="#1d1d1f" strokeWidth="1.5" strokeLinecap="round" />
                    <rect x="2" y="4.5" width="20" height="15" rx="2" stroke="#1d1d1f" strokeWidth="1.5" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">Flexible payment options.</h3>
                <p className="text-sm mb-4">
                  Choose from various payment methods including Apple Card, credit or debit cards, and more.
                </p>
                <div className="mt-auto">
                  <button className="w-8 h-8 rounded-full bg-[#f5f5f7] flex items-center justify-center border border-gray-300">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 5v14M5 12h14" stroke="#1d1d1f" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Card 10 - Expert advice */}
              <div className="w-[400px] flex-shrink-0 rounded-3xl overflow-hidden shadow-sm carousel-card bg-white p-8 flex flex-col">
                <div className="mb-4">
                  <svg width="44" height="44" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"
                      stroke="#1d1d1f"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3M12 17h.01"
                      stroke="#1d1d1f"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">Expert advice.</h3>
                <p className="text-sm mb-4">
                  Get personalized shopping help from Apple Specialists in-store or online.
                </p>
                <div className="mt-auto">
                  <button className="w-8 h-8 rounded-full bg-[#f5f5f7] flex items-center justify-center border border-gray-300">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 5v14M5 12h14" stroke="#1d1d1f" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Navigation arrows - moved to match the Get to know Mac section */}
            <div className="flex justify-end mt-8 pr-10 md:pr-20 xl:pr-32">
              <button
                onClick={scrollBenefitsLeft}
                className="w-12 h-12 rounded-full flex items-center justify-center bg-[#f5f5f7] hover:bg-[#e5e5e5] transition-colors mx-2 border-2 border-[#d1d1d6]"
                aria-label="Scroll left"
              >
                <svg width="12" height="20" viewBox="0 0 12 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M11 1L2 10L11 19"
                    stroke="#1d1d1f"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <button
                onClick={scrollBenefitsRight}
                className="w-12 h-12 rounded-full flex items-center justify-center bg-[#f5f5f7] hover:bg-[#e5e5e5] transition-colors mx-2 border-2 border-[#d1d1d6]"
                aria-label="Scroll right"
              >
                <svg width="12" height="20" viewBox="0 0 12 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M1 1L10 10L1 19"
                    stroke="#1d1d1f"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Significant others section */}
      <section className="w-full bg-white py-24">
        <div className="max-w-[1800px] mx-auto px-10 xl:px-20">
          <div className="max-w-[1400px] mx-auto">
            <h2 className="text-6xl font-semibold mb-20 pl-12">Significant others.</h2>

            <div className="bg-[#fafafa] rounded-3xl overflow-hidden p-12 shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="flex flex-col space-y-10">
                  {/* Mac and iPhone - Open by default */}
                  <div className="border-b border-[#d2d2d7] pb-10">
                    <button
                      onClick={() => {
                        setOpenSection(openSection === "mac-iphone" ? "" : "mac-iphone")
                      }}
                      className="flex items-center justify-between w-full text-left mb-6 group"
                    >
                      <h3 className="text-3xl font-semibold">Mac and iPhone</h3>
                      <div className="w-8 h-8 rounded-full bg-[#e8e8ed] flex items-center justify-center group-hover:bg-[#d1d1d6] transition-colors">
                        <svg
                          id="mac-iphone-icon"
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d={openSection === "mac-iphone" ? "M18 15l-6-6-6 6" : "M6 9l6 6 6-6"}
                            stroke="#1d1d1f"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    </button>
                    <div id="mac-iphone-content" className={openSection === "mac-iphone" ? "" : "hidden"}>
                      <p className="text-base leading-relaxed text-[#1d1d1f]">
                        Answer calls or messages from your iPhone directly on your Mac. See and control what's on your
                        iPhone from your Mac with iPhone Mirroring. Use Universal Clipboard to copy images, video, or
                        text from your iPhone, then paste into another app on your nearby Mac. And thanks to iCloud, you
                        can access your files from either your iPhone or your Mac. And so much more.
                      </p>
                      <div className="mt-6">
                        <a href="/mac-iphone" className="text-[#0066cc] hover:underline flex items-center text-base">
                          Learn more about Mac and iPhone <ChevronRight className="h-5 w-5 ml-1" />
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Mac and iPad - Closed by default */}
                  <div className="border-b border-[#d2d2d7] pb-10">
                    <button
                      onClick={() => {
                        setOpenSection(openSection === "mac-ipad" ? "" : "mac-ipad")
                      }}
                      className="flex items-center justify-between w-full text-left mb-6 group"
                    >
                      <h3 className="text-3xl font-semibold">Mac and iPad</h3>
                      <div className="w-8 h-8 rounded-full bg-[#e8e8ed] flex items-center justify-center group-hover:bg-[#d1d1d6] transition-colors">
                        <svg
                          id="mac-ipad-icon"
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d={openSection === "mac-ipad" ? "M18 15l-6-6-6 6" : "M6 9l6 6 6-6"}
                            stroke="#1d1d1f"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    </button>
                    <div id="mac-ipad-content" className={openSection === "mac-ipad" ? "" : "hidden"}>
                      <p className="text-base leading-relaxed text-[#1d1d1f]">
                        Use your iPad as a second display for your Mac with Sidecar. Draw with Apple Pencil on your iPad
                        and insert your creations into apps on your Mac. Copy and paste content between devices. And
                        with Universal Control, you can use a single keyboard and mouse or trackpad to move between Mac
                        and iPad.
                      </p>
                      <div className="mt-6">
                        <a href="/mac-ipad" className="text-[#0066cc] hover:underline flex items-center text-base">
                          Learn more about Mac and iPad <ChevronRight className="h-5 w-5 ml-1" />
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Mac and Apple Watch - Closed by default */}
                  <div>
                    <button
                      onClick={() => {
                        setOpenSection(openSection === "mac-watch" ? "" : "mac-watch")
                      }}
                      className="flex items-center justify-between w-full text-left mb-6 group"
                    >
                      <h3 className="text-3xl font-semibold">Mac and Apple Watch</h3>
                      <div className="w-8 h-8 rounded-full bg-[#e8e8ed] flex items-center justify-center group-hover:bg-[#d1d1d6] transition-colors">
                        <svg
                          id="mac-watch-icon"
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d={openSection === "mac-watch" ? "M18 15l-6-6-6 6" : "M6 9l6 6 6-6"}
                            stroke="#1d1d1f"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    </button>
                    <div id="mac-watch-content" className={openSection === "mac-watch" ? "" : "hidden"}>
                      <p className="text-base leading-relaxed text-[#1d1d1f]">
                        Unlock your Mac automatically when you're wearing your Apple Watch. Use Apple Pay on your Mac
                        without having to authenticate with your fingerprint. And quickly access controls for apps like
                        Keynote, Music, and Podcasts right from your wrist.
                      </p>
                      <div className="mt-6">
                        <a href="/mac-watch" className="text-[#0066cc] hover:underline flex items-center text-base">
                          Learn more about Mac and Apple Watch <ChevronRight className="h-5 w-5 ml-1" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-center">
                  <div className="relative w-full">
                    <Image
                      src="/images/design-mode/Screenshot%20%28373%29.png"
                      alt="Mac and iPhone integration showing content sharing between devices"
                      width={800}
                      height={600}
                      className="w-full rounded-xl shadow-lg object-cover"
                      style={{ maxHeight: "1000px" }}
                    />
                    <div className="absolute -bottom-4 -right-4 bg-white rounded-full p-3 shadow-md">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M15 3h6v6M21 3L9 15M10 5H5a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002-2v-5"
                          stroke="#1d1d1f"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-12 text-center">
                <a href="/mac-ecosystem" className="text-[#0066cc] hover:underline inline-flex items-center text-lg">
                  Explore the entire Apple ecosystem <ChevronRight className="h-5 w-5 ml-1" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Mac essentials section */}
      <section className="w-full bg-white py-24">
        <div className="max-w-[1800px] mx-auto px-10 xl:px-20">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-5xl font-semibold">Mac essentials.</h2>
            <Link href="/mac/accessories" className="text-[#0066cc] hover:underline flex items-center">
              All Mac accessories <ChevronRight className="inline h-4 w-4 ml-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Mac accessories tile */}
            <div className="bg-[#fafafa] rounded-3xl p-12 flex flex-col">
              <div className="mb-auto">
                <h3 className="text-3xl font-semibold text-center mb-2">Mac accessories</h3>
                <p className="text-center text-base mb-4">Explore keyboards, mice, and other essentials.</p>
                <div className="flex justify-center">
                  <Link href="/mac/accessories" className="text-[#0066cc] hover:underline flex items-center text-sm">
                    Shop Mac accessories <ChevronRight className="inline h-4 w-4 ml-1" />
                  </Link>
                </div>
              </div>
              <div className="flex justify-center items-end mt-8 space-x-6">
                <Image
                  src="/placeholder.svg?height=150&width=220&text=Magic+Keyboard"
                  alt="Magic Keyboard"
                  width={220}
                  height={150}
                  className="object-contain"
                />
                <Image
                  src="/placeholder.svg?height=120&width=100&text=Magic+Mouse"
                  alt="Magic Mouse"
                  width={100}
                  height={120}
                  className="object-contain"
                />
                <Image
                  src="/placeholder.svg?height=150&width=200&text=Magic+Trackpad"
                  alt="Magic Trackpad"
                  width={200}
                  height={150}
                  className="object-contain"
                />
              </div>
              <div className="flex justify-center mt-6">
                <Image
                  src="/placeholder.svg?height=100&width=120&text=AirPods"
                  alt="AirPods"
                  width={120}
                  height={100}
                  className="object-contain"
                />
              </div>
            </div>

            {/* Studio Display tile */}
            <div className="bg-[#fafafa] rounded-3xl p-12 flex flex-col">
              <div className="mb-auto">
                <h3 className="text-3xl font-semibold text-center mb-2">Studio Display</h3>
                <p className="text-center text-base mb-4">
                  The 27-inch 5K Retina display pairs beautifully with any Mac.
                </p>
                <div className="flex justify-center">
                  <Link href="/mac/studio-display" className="text-[#0066cc] hover:underline flex items-center text-sm">
                    Learn more <ChevronRight className="inline h-4 w-4 ml-1" />
                  </Link>
                </div>
              </div>
              <div className="flex justify-center mt-8">
                <Image
                  src="/placeholder.svg?height=300&width=400&text=Studio+Display+with+colorful+content"
                  alt="Studio Display with colorful content"
                  width={400}
                  height={300}
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mac navigation footer */}
      <section className="w-full bg-[#fafafc] py-10">
        <div className="max-w-[1400px] mx-auto px-4">
          <h2 className="text-6xl font-semibold mb-4 pl-2">Mac</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-0 gap-y-2 pl-2">
            {/* Explore Mac column */}
            <div>
              <h3 className="text-2xl text-gray-500 font-semibold mb-1">Explore Mac</h3>
              <ul className="space-y-0.5">
                <li>
                  <Link
                    href="/mac"
                    className="text-[#1d1d1f] text-2xl hover:text-[#0066cc] hover:underline transition-colors duration-200"
                  >
                    Explore All Mac
                  </Link>
                </li>
                <li>
                  <Link
                    href="/mac/macbook-air"
                    className="text-[#1d1d1f] text-2xl hover:text-[#0066cc] hover:underline transition-colors duration-200"
                  >
                    MacBook Air
                  </Link>
                </li>
                <li>
                  <Link
                    href="/mac/macbook-pro"
                    className="text-[#1d1d1f] text-2xl hover:text-[#0066cc] hover:underline transition-colors duration-200"
                  >
                    MacBook Pro
                  </Link>
                </li>
                <li>
                  <Link
                    href="/mac/imac"
                    className="text-[#1d1d1f] text-2xl hover:text-[#0066cc] hover:underline transition-colors duration-200"
                  >
                    iMac
                  </Link>
                </li>
                <li>
                  <Link
                    href="/mac/mac-mini"
                    className="text-[#1d1d1f] text-2xl hover:text-[#0066cc] hover:underline transition-colors duration-200"
                  >
                    Mac mini
                  </Link>
                </li>
                <li>
                  <Link
                    href="/mac/mac-studio"
                    className="text-[#1d1d1f] text-2xl hover:text-[#0066cc] hover:underline transition-colors duration-200"
                  >
                    Mac Studio
                  </Link>
                </li>
                <li>
                  <Link
                    href="/mac/mac-pro"
                    className="text-[#1d1d1f] text-2xl hover:text-[#0066cc] hover:underline transition-colors duration-200"
                  >
                    Mac Pro
                  </Link>
                </li>
                <li>
                  <Link
                    href="/mac/displays"
                    className="text-[#1d1d1f] text-2xl hover:text-[#0066cc] hover:underline transition-colors duration-200"
                  >
                    Displays
                  </Link>
                </li>
                <li>
                  <Link
                    href="/mac/compare"
                    className="text-[#1d1d1f] text-2xl hover:text-[#0066cc] hover:underline transition-colors duration-200"
                  >
                    Compare Mac
                  </Link>
                </li>
                <li>
                  <Link
                    href="/mac/switch-from-pc"
                    className="text-[#1d1d1f] text-2xl hover:text-[#0066cc] hover:underline transition-colors duration-200"
                  >
                    Switch from PC to Mac
                  </Link>
                </li>
              </ul>
            </div>

            {/* Shop Mac column */}
            <div>
              <h3 className="text-2xl text-gray-500 font-semibold mb-1">Shop Mac</h3>
              <ul className="space-y-0.5">
                <li>
                  <Link
                    href="/shop/mac"
                    className="text-[#1d1d1f] text-2xl hover:text-[#0066cc] hover:underline transition-colors duration-200"
                  >
                    Shop Mac
                  </Link>
                </li>
                <li>
                  <Link
                    href="/mac/help-me-choose"
                    className="text-[#1d1d1f] text-2xl hover:text-[#0066cc] hover:underline transition-colors duration-200"
                  >
                    Help Me Choose
                  </Link>
                </li>
                <li>
                  <Link
                    href="/shop/mac/accessories"
                    className="text-[#1d1d1f] text-2xl hover:text-[#0066cc] hover:underline transition-colors duration-200"
                  >
                    Mac Accessories
                  </Link>
                </li>
                <li>
                  <Link
                    href="/shop/trade-in"
                    className="text-[#1d1d1f] text-2xl hover:text-[#0066cc] hover:underline transition-colors duration-200"
                  >
                    Apple Trade In
                  </Link>
                </li>
                <li>
                  <Link
                    href="/shop/financing"
                    className="text-[#1d1d1f] text-2xl hover:text-[#0066cc] hover:underline transition-colors duration-200"
                  >
                    Financing
                  </Link>
                </li>
              </ul>
            </div>

            {/* More from Mac column */}
            <div>
              <h3 className="text-2xl text-gray-500 font-semibold mb-1">More from Mac</h3>
              <ul className="space-y-0.5">
                <li>
                  <Link
                    href="/support/mac"
                    className="text-[#1d1d1f] text-2xl hover:text-[#0066cc] hover:underline transition-colors duration-200"
                  >
                    Mac Support
                  </Link>
                </li>
                <li>
                  <Link
                    href="/support/applecare"
                    className="text-[#1d1d1f] text-2xl hover:text-[#0066cc] hover:underline transition-colors duration-200"
                  >
                    AppleCare+ for Mac
                  </Link>
                </li>
                <li>
                  <Link
                    href="/macos/sequoia"
                    className="text-[#1d1d1f] text-2xl hover:text-[#0066cc] hover:underline transition-colors duration-200"
                  >
                    macOS Sequoia
                  </Link>
                </li>
                <li>
                  <Link
                    href="/apple-intelligence"
                    className="text-[#1d1d1f] text-2xl hover:text-[#0066cc] hover:underline transition-colors duration-200"
                  >
                    Apple Intelligence
                  </Link>
                </li>
                <li>
                  <Link
                    href="/apps"
                    className="text-[#1d1d1f] text-2xl hover:text-[#0066cc] hover:underline transition-colors duration-200"
                  >
                    Apps by Apple
                  </Link>
                </li>
                <li>
                  <Link
                    href="/continuity"
                    className="text-[#1d1d1f] text-2xl hover:text-[#0066cc] hover:underline transition-colors duration-200"
                  >
                    Continuity
                  </Link>
                </li>
                <li>
                  <Link
                    href="/icloud"
                    className="text-[#1d1d1f] text-2xl hover:text-[#0066cc] hover:underline transition-colors duration-200"
                  >
                    iCloud+
                  </Link>
                </li>
                <li>
                  <Link
                    href="/business/mac"
                    className="text-[#1d1d1f] text-2xl hover:text-[#0066cc] hover:underline transition-colors duration-200"
                  >
                    Mac for Business
                  </Link>
                </li>
                <li>
                  <Link
                    href="/education"
                    className="text-[#1d1d1f] text-2xl hover:text-[#0066cc] hover:underline transition-colors duration-200"
                  >
                    Education
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <AppleFooter />
    </main>
  )
}
