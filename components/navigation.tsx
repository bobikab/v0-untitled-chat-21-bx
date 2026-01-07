"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { useTheme } from "@/components/theme-provider"
import Image from "next/image"
import { useCart } from "@/contexts/cart-context"
import { useAppData } from "@/contexts/app-data-context"
import { useRouter } from "next/navigation"
import { ScrollArea } from "@/components/ui/scroll-area"
import { ProfileIcon } from "./profile-icon"
import { AnimatePresence, motion } from "framer-motion"
import { QuickLinksDropdown } from "./search/quick-links-dropdown"

interface NavigationProps {
  forceBlack?: boolean
  forceWhite?: boolean
  sticky?: boolean
  customBgColor?: string
  solidWhite?: boolean
  navBg?: string
}

export default function Navigation({
  forceBlack = false,
  forceWhite = false,
  sticky = true,
  customBgColor,
  solidWhite = false,
  navBg,
}: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [mobileSubmenuOpen, setMobileSubmenuOpen] = useState(false)
  const [currentMobileSubmenu, setCurrentMobileSubmenu] = useState<string | null>(null)
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false)
  const [mobileCartOpen, setMobileCartOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [mobileSearchQuery, setMobileSearchQuery] = useState("")
  const [mobileSearchProducts, setMobileSearchProducts] = useState<any[]>([])
  const [mobileLoadingProducts, setMobileLoadingProducts] = useState(false)
  const [expandedNestedItems, setExpandedNestedItems] = useState<{ [key: string]: boolean }>({})
  const [searchQuickLinks, setSearchQuickLinks] = useState<Array<{ name: string; href: string }>>([])
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [mobileSearchFocused, setMobileSearchFocused] = useState(false)
  const [mobileSuggestions, setMobileSuggestions] = useState<string[]>([])
  const [mobileLoadingSuggestions, setMobileLoadingSuggestions] = useState(false)
  const [searchClosing, setSearchClosing] = useState(false)
  const [searchProducts, setSearchProducts] = useState<any[]>([])
  const [loadingSearchProducts, setLoadingSearchProducts] = useState(false)
  const searchIconRef = useRef<HTMLButtonElement>(null)
  const searchIconBounds = useRef({ x: 0, y: 0, width: 0, height: 0 })

  const dropdownRef = useRef<HTMLDivElement>(null)
  const searchRef = useRef<HTMLDivElement>(null)
  const cartRef = useRef<HTMLDivElement>(null)
  const searchInputRef = useRef<HTMLInputElement>(null)
  const mobileSearchInputRef = useRef<HTMLInputElement>(null)
  const navRef = useRef<HTMLElement>(null)
  const hoverTimerRef = useRef<NodeJS.Timeout | null>(null)
  const [blurPosition, setBlurPosition] = useState(0)
  const [isScrolling, setIsScrolling] = useState(false)
  const { theme } = useTheme()
  const { state: cartState, removeItem, updateQuantity, clearCart } = useCart()
  const router = useRouter()
  const { navigationData, isLoading } = useAppData()

  const clearHoverTimer = () => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current)
      hoverTimerRef.current = null
    }
  }

  const toggleNestedItem = (itemKey: string) => {
    setExpandedNestedItems((prev) => ({
      ...prev,
      [itemKey]: !prev[itemKey],
    }))
  }

  const handleMouseEnter = (name: string) => {
    if (isScrolling) return

    clearHoverTimer()
    hoverTimerRef.current = setTimeout(() => {
      setActiveDropdown(name)
      setSearchOpen(false)
      setCartOpen(false)
    }, 100)
  }

  const handleMouseLeave = () => {
    clearHoverTimer()
    hoverTimerRef.current = setTimeout(() => {
      if (!dropdownRef.current?.contains(document.activeElement)) {
        setActiveDropdown(null)
      }
    }, 200)
  }

  const handleSearchMouseLeave = () => {
    clearHoverTimer()
    hoverTimerRef.current = setTimeout(() => {
      if (!searchRef.current?.contains(document.activeElement)) {
        setSearchOpen(false)
      }
    }, 200)
  }

  const handleCartMouseLeave = () => {
    clearHoverTimer()
    hoverTimerRef.current = setTimeout(() => {
      if (!cartRef.current?.contains(document.activeElement)) {
        setCartOpen(false)
      }
    }, 200)
  }

  const toggleSearch = () => {
    if (window.innerWidth < 768) {
      setMobileSearchOpen(!mobileSearchOpen)
      setMobileMenuOpen(false)
    } else {
      // Capture search icon position before opening
      if (searchIconRef.current && !searchOpen) {
        const rect = searchIconRef.current.getBoundingClientRect()
        searchIconBounds.current = {
          x: rect.left,
          y: rect.top,
          width: rect.width,
          height: rect.height,
        }
      }

      setSearchOpen(!searchOpen)
      setActiveDropdown(null)
      setCartOpen(false)
      setSearchClosing(false)
    }

    if (!searchOpen && window.innerWidth >= 768) {
      setTimeout(() => {
        searchInputRef.current?.focus()
      }, 300)
    } else if (!mobileSearchOpen && window.innerWidth < 768) {
      setTimeout(() => {
        mobileSearchInputRef.current?.focus()
      }, 100)
    }
  }

  const closeSearch = () => {
    setSearchClosing(true)
    setTimeout(() => {
      setSearchOpen(false)
      setSearchClosing(false)
      setSearchQuery("")
    }, 300)
  }

  const toggleCart = () => {
    if (window.innerWidth < 768) {
      setMobileCartOpen(!mobileCartOpen)
      setMobileMenuOpen(false)
      setMobileSearchOpen(false)
    } else {
      setCartOpen(!cartOpen)
      setActiveDropdown(null)
      setSearchOpen(false)
    }
  }

  const openMobileSubmenu = (submenuName: string) => {
    setCurrentMobileSubmenu(submenuName)
    setMobileSubmenuOpen(true)
  }

  const closeMobileSubmenu = () => {
    setMobileSubmenuOpen(false)
    setCurrentMobileSubmenu(null)
  }

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
      closeSearch()
    }
  }

  const handleMobileSearchSubmit = (e: React.FormEvent | React.KeyboardEvent) => {
    if (e.type === "keypress") {
      const keyEvent = e as React.KeyboardEvent
      if (keyEvent.key !== "Enter") return
    }

    e.preventDefault()
    console.log("[v0] Mobile search query:", mobileSearchQuery)
    if (mobileSearchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(mobileSearchQuery.trim())}`)
      setMobileSearchOpen(false)
      setMobileSearchFocused(false)
    }
  }

  useEffect(() => {
    let scrollTimeout: NodeJS.Timeout | null = null

    const handleScroll = () => {
      const isScrolled = window.scrollY > 5
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled)
      }

      setIsScrolling(true)
      if (scrollTimeout) clearTimeout(scrollTimeout)

      scrollTimeout = setTimeout(() => {
        setIsScrolling(false)
      }, 150)
    }

    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        searchRef.current &&
        !searchRef.current.contains(event.target as Node) &&
        cartRef.current &&
        !cartRef.current.contains(event.target as Node)
      ) {
        setActiveDropdown(null)
        if (searchOpen) {
          closeSearch()
        }
        setCartOpen(false)
      }
    }

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveDropdown(null)
        if (searchOpen) {
          closeSearch()
        }
        setCartOpen(false)
        setMobileSearchOpen(false)
        setMobileCartOpen(false)
      }
    }

    const updateBlurPosition = () => {
      if (navRef.current) {
        const rect = navRef.current.getBoundingClientRect()
        setBlurPosition(rect.bottom)
      }
    }

    window.addEventListener("resize", updateBlurPosition)
    updateBlurPosition()

    window.addEventListener("scroll", handleScroll)
    document.addEventListener("mousedown", handleClickOutside)
    document.addEventListener("keydown", handleEscape)

    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("resize", updateBlurPosition)
      document.removeEventListener("mousedown", handleClickOutside)
      document.removeEventListener("keydown", handleEscape)
      clearHoverTimer()
      if (scrollTimeout) clearTimeout(scrollTimeout)
    }
  }, [scrolled, activeDropdown, isScrolling, searchOpen, cartOpen])

  useEffect(() => {
    const fetchSearchQuickLinks = async () => {
      try {
        const response = await fetch("/api/search-quick-links")
        if (response.ok) {
          const links = await response.json()
          setSearchQuickLinks(links)
        }
      } catch (error) {
        console.error("Error fetching search quick links:", error)
        // Fallback to default links if fetch fails
        setSearchQuickLinks([
          { name: "Намери магазин", href: "/locations" },
          { name: "Хардуер", href: "/hardware" },
          { name: "Услуги", href: "/services" },
          { name: "BeNeXt Интелигентност", href: "/intelligence" },
          { name: "Поддръжка 24/7", href: "/support" },
        ])
      }
    }

    fetchSearchQuickLinks()
  }, [])

  useEffect(() => {
    const checkLoginStatus = async () => {
      try {
        const response = await fetch("/api/auth/session")
        const data = await response.json()
        const loggedIn = data.authenticated || false
        console.log("[v0] Navigation - Session check result:", loggedIn)
        setIsLoggedIn(loggedIn)
      } catch (error) {
        console.error("[v0] Navigation - Session check error:", error)
        setIsLoggedIn(false)
      }
    }

    checkLoginStatus()

    // Listen for custom login state changes
    window.addEventListener("loginStateChanged", checkLoginStatus)

    return () => {
      window.removeEventListener("loginStateChanged", checkLoginStatus)
    }
  }, [])

  useEffect(() => {
    const checkLoginStatus = async () => {
      try {
        const response = await fetch("/api/auth/session")
        const data = await response.json()
        const loggedIn = data.authenticated || false
        console.log("[v0] Navigation - Cart opened, session check:", loggedIn)
        setIsLoggedIn(loggedIn)
      } catch (error) {
        console.error("[v0] Navigation - Session check error:", error)
        setIsLoggedIn(false)
      }
    }
    if (cartOpen || mobileCartOpen) {
      checkLoginStatus()
    }
  }, [cartOpen, mobileCartOpen])

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
      })
      setIsLoggedIn(false)
      setCartOpen(false)
      setMobileCartOpen(false)
      window.dispatchEvent(new Event("loginStateChanged"))
      router.push("/")
    } catch (error) {
      console.error("Logout error:", error)
    }
  }

  useEffect(() => {
    const fetchMobileSearchProducts = async () => {
      if (mobileSearchQuery.length > 0) {
        setMobileLoadingProducts(true)
        try {
          const response = await fetch(`/api/search-products?q=${encodeURIComponent(mobileSearchQuery)}`)
          const data = await response.json()
          setMobileSearchProducts(data.products || [])
        } catch (error) {
          console.error("[v0] Error fetching search products:", error)
          setMobileSearchProducts([])
        } finally {
          setMobileLoadingProducts(false)
        }
      } else {
        setMobileSearchProducts([])
      }
    }

    const debounceTimer = setTimeout(() => {
      fetchMobileSearchProducts()
    }, 300)

    return () => clearTimeout(debounceTimer)
  }, [mobileSearchQuery])

  // Added desktop search products fetching
  useEffect(() => {
    const fetchSearchProducts = async () => {
      if (searchQuery.length > 0 && searchOpen) {
        setLoadingSearchProducts(true)
        try {
          const response = await fetch(`/api/search-products?q=${encodeURIComponent(searchQuery)}`)
          const data = await response.json()
          setSearchProducts(data.products || [])
        } catch (error) {
          console.error("[v0] Error fetching search products:", error)
          setSearchProducts([])
        } finally {
          setLoadingSearchProducts(false)
        }
      } else {
        setSearchProducts([])
      }
    }

    const debounceTimer = setTimeout(() => {
      fetchSearchProducts()
    }, 300)

    return () => clearTimeout(debounceTimer)
  }, [searchQuery, searchOpen])

  const { navItems, dropdownData } = navigationData

  const getDropdownContent = (name: string) => {
    return (
      dropdownData[name] || {
        main: { title: name, links: [{ name: `${name} Home`, href: "/" }] },
      }
    )
  }

  const toggleDropdown = (name: string) => {
    if (activeDropdown === name) setActiveDropdown(null)
    else {
      setActiveDropdown(name)
      setSearchOpen(false)
      setCartOpen(false)
    }
  }

  let navStyle: React.CSSProperties = {}
  let navBorderClass = ""
  let mainTextColorClass = ""
  let activeTextColorClass = ""
  let iconFillClass = ""
  let searchCartIconClass = ""
  let activeIconBgClass = ""
  let dropdownBgColor = ""
  let dropdownTextColor = ""
  const dropdownHeadingColor = "text-[#86868b]"
  let mobileOverlayBg = ""

  const isDropdownOpen = activeDropdown || searchOpen || cartOpen

  if (navBg) {
    navStyle.backgroundColor = navBg
    navStyle.backdropFilter = "none"
    navStyle.WebkitBackdropFilter = "none"
    navBorderClass = "border-b border-gray-200"
    mainTextColorClass = "text-[#1d1d1f]"
    activeTextColorClass = "text-[#0071e3]"
    iconFillClass = "fill-current"
    searchCartIconClass = "text-[#1D1D1F]"
    activeIconBgClass = "bg-[#e8e8ed]"
    dropdownBgColor = navBg
    dropdownTextColor = "text-[#1d1d1f]"
    mobileOverlayBg = navBg
  } else if (solidWhite) {
    navStyle = {
      backgroundColor: "#ffffff",
      backdropFilter: "none",
      WebkitBackdropFilter: "none",
    }
    navBorderClass = "border-b border-gray-200"
    mainTextColorClass = "text-[#1d1d1f]"
    activeTextColorClass = "text-[#0071e3]"
    iconFillClass = "fill-current"
    searchCartIconClass = "text-[#1D1D1F]"
    activeIconBgClass = "bg-[#e8e8ed]"
    dropdownBgColor = "#ffffff"
    dropdownTextColor = "text-[#1d1d1f]"
    mobileOverlayBg = "#ffffff"
  } else {
    const isDark = theme === "dark"
    if (isDropdownOpen) {
      if (forceBlack) {
        dropdownBgColor = customBgColor || "#000000"
      } else {
        dropdownBgColor = isDark ? "#000000" : "#ffffff"
      }
      navStyle.backgroundColor = dropdownBgColor
      navStyle.backdropFilter = "none"
      navStyle.WebkitBackdropFilter = "none"
    } else if (scrolled) {
      navStyle.backdropFilter = "blur(8px)"
      navStyle.WebkitBackdropFilter = "blur(8px)"
      if (forceBlack) {
        navStyle.backgroundColor = customBgColor ? `${customBgColor}e6` : "rgba(0, 0, 0, 0.9)"
      } else if (forceWhite) {
        navStyle.backgroundColor = "rgba(255, 255, 255, 0.9)"
      } else {
        navStyle.backgroundColor = isDark ? "rgba(22, 22, 23, 0.9)" : "rgba(251, 251, 251, 0.9)"
      }
    } else {
      navStyle.backdropFilter = "none"
      navStyle.WebkitBackdropFilter = "none"
      if (forceBlack) {
        navStyle.backgroundColor = customBgColor || "#000000"
      } else if (forceWhite) {
        navStyle.backgroundColor = "#ffffff"
      } else {
        navStyle.backgroundColor = isDark ? "rgba(22, 22, 23, 0.98)" : "rgba(251, 251, 251, 0.98)"
      }
    }

    mainTextColorClass = forceBlack ? "text-white" : "text-[#1d1d1f] dark:text-[#f5f5f7]"
    activeTextColorClass = forceBlack ? "text-[#0071e3]" : "text-[#0071e3] dark:text-white"
    iconFillClass = forceBlack || (forceBlack && customBgColor) ? "fill-white" : "fill-current"
    searchCartIconClass = forceBlack ? "text-white" : "text-[#1D1D1F] dark:text-white"
    activeIconBgClass = forceBlack || (forceBlack && customBgColor) ? "bg-[#333333]" : "bg-[#e8e8ed] dark:bg-[#333333]"
    dropdownBgColor = navStyle.backgroundColor as string
    dropdownTextColor =
      forceBlack || (forceBlack && customBgColor) ? "text-white" : "text-[#1d1d1f] dark:text-[#f5f5f7]"
    mobileOverlayBg = forceBlack && customBgColor ? customBgColor : isDark ? "#000000" : "#ffffff"
  }

  // Render nested menu item with arrow
  const renderNestedMenuItem = (link: any, key: string, sectionKey: string) => {
    const itemKey = `${sectionKey}-${key}`
    const isExpanded = expandedNestedItems[itemKey]

    return (
      <li key={key} className="transform transition-transform duration-200 relative">
        <div className="flex items-center justify-between">
          <Link
            href={link.href}
            className={`text-[19px] font-bold leading-tight transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3] rounded-sm ${dropdownTextColor}`}
            style={{ fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif" }}
            onClick={() => setActiveDropdown(null)}
          >
            {link.name}
          </Link>
          {link.hasChildren && (
            <button
              onClick={() => {
                // Close all other expanded items
                setExpandedNestedItems({ [itemKey]: !isExpanded })
              }}
              className={`ml-2 w-8 h-8 rounded-full bg-[#e5e5e5] dark:bg-[#333333] shadow-md flex items-center justify-center cursor-pointer transition-all duration-300 ${dropdownTextColor}`}
              style={{
                boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
                transition: "opacity 0.3s ease-in-out, transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out",
              }}
              aria-expanded={isExpanded}
            >
              <div className="w-6 h-6 flex items-center justify-center">
                <svg
                  width="12"
                  height="20"
                  viewBox="0 0 12 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className={`stroke-[#6e6e73] transform transition-transform duration-200 ${isExpanded ? "rotate-90" : ""}`}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M1 1L10 10L1 19" />
                </svg>
              </div>
            </button>
          )}
        </div>
      </li>
    )
  }

  // Show loading skeleton if data is still loading
  if (isLoading) {
    return (
      <nav
        className={`w-full text-[#1d1d1f] dark:text-white ${sticky ? "fixed z-30" : "relative z-30"} transition-all duration-500 ${navBorderClass}`}
        style={{
          ...navStyle,
          boxShadow: "none",
          ...(sticky && { top: "var(--country-selector-height, 44px)" }),
          transition: "background-color 0.5s, backdrop-filter 0.5s",
          border: "none",
        }}
        ref={navRef}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-[44px]">
            <Link
              href="/"
              className="text-current transition-opacity duration-200 hover:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3] rounded-full group mr-4 md:mr-0 md:ml-32"
            >
              <div className="h-[44px] flex items-center justify-center opacity-90 group-hover:opacity-100 transition-opacity duration-200">
                <Image
                  src="https://static.wixstatic.com/media/c9c8e7_c15f854944ba45609c7542a639cfc722~mv2.png"
                  alt="NeXT"
                  width={80}
                  height={80}
                  className="transition-opacity duration-200 group-hover:opacity-100 my-1.5"
                />
              </div>
              <span className="sr-only">Bulgarkom</span>
            </Link>

            <div className="hidden md:flex items-center justify-center space-x-8">
              {[...Array(6)].map((_, index) => (
                <div key={index} className="h-4 w-16 bg-gray-300 dark:bg-gray-600 rounded animate-pulse"></div>
              ))}
            </div>

            <div className="flex items-center gap-5">
              <button
                className={`transition-all duration-300 hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3] rounded-full p-1.5 ${searchCartIconClass} hover:bg-[#f5f5f7] dark:hover:bg-[#1d1d1f] active:bg-[#e8e8ed] dark:active:bg-[#333333]`}
                aria-label="Търсене"
                disabled
              >
                <Image
                  src="https://static.wixstatic.com/shapes/c9c8e7_2cd881130d0a4b2c8cc5862bddd44af2.svg"
                  width={18}
                  height={18}
                  alt="Търсене"
                  className={searchCartIconClass}
                />
              </button>
              <button
                className={`text-current transition-all duration-300 hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3] rounded-full p-1.5 relative ${searchCartIconClass} hover:bg-[#f5f5f7] dark:hover:bg-[#1d1d1f] active:bg-[#e8e8ed] dark:active:bg-[#333333]`}
                aria-label="Пазарска чанта"
                disabled
              >
                <Image
                  src="https://static.wixstatic.com/shapes/c9c8e7_c96c4e961c2849a887874e733a393146.svg"
                  width={16}
                  height={18}
                  alt="Пазарска чанта"
                  className={forceBlack ? "filter invert brightness-0 invert" : "text-[#1D1D1F] dark:text-white"}
                />
              </button>
            </div>
          </div>
        </div>
      </nav>
    )
  }

  const logoVariants = {
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.4,
        ease: [0.33, 1, 0.68, 1],
        delay: searchClosing ? 0.2 : 0,
      },
    },
    hidden: {
      opacity: 0,
      x: -20,
      transition: {
        duration: 0.2,
        ease: [0.32, 0, 0.67, 0],
      },
    },
  }

  const navVariants = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: [0.33, 1, 0.68, 1],
        delay: searchClosing ? 0.2 : 0,
      },
    },
    hidden: {
      opacity: 0,
      y: -10,
      transition: {
        duration: 0.2,
        ease: [0.32, 0, 0.67, 0],
      },
    },
  }

  const searchInputAnimation = {
    initial: {
      width: 0,
      opacity: 0,
      x: searchIconBounds.current.x - 10,
    },
    animate: {
      width: "100%",
      opacity: 1,
      x: 0,
      transition: {
        width: { duration: 0.3, ease: [0.4, 0.0, 0.2, 1] },
        opacity: { duration: 0.2, ease: "easeOut" },
        x: { duration: 0.3, ease: [0.4, 0.0, 0.2, 1] },
      },
    },
    exit: {
      width: 0,
      opacity: 0,
      x: searchIconBounds.current.x - 10,
      transition: {
        width: { duration: 0.3, ease: [0.4, 0.0, 0.2, 1] },
        opacity: { duration: 0.1, ease: "easeIn" },
        x: { duration: 0.3, ease: [0.4, 0.0, 0.2, 1] },
      },
    },
  }

  const handleQuickLinkClick = (href: string) => {
    router.push(href)
    closeSearch()
  }

  return (
    <>
      <div
        className={`fixed left-0 right-0 bottom-0 z-20 transition-all duration-300 pointer-events-none ${
          activeDropdown || cartOpen ? "opacity-100" : "opacity-0"
        }`}
        style={{
          top: `${blurPosition}px`,
          backdropFilter: activeDropdown || cartOpen ? "blur(20px)" : "none",
          WebkitBackdropFilter: activeDropdown || cartOpen ? "blur(20px)" : "none",
          backgroundColor:
            activeDropdown || cartOpen
              ? theme === "dark"
                ? "rgba(0, 0, 0, 0.5)"
                : "rgba(255, 255, 255, 0.72)"
              : "transparent",
        }}
        onClick={() => {
          setActiveDropdown(null)
          setSearchOpen(false)
          setCartOpen(false)
        }}
        aria-hidden="true"
      />

      <nav
        className={`w-full text-[#1d1d1f] dark:text-white ${sticky ? "fixed z-30" : "relative z-30"} transition-all duration-500 ${navBorderClass}`}
        style={{
          ...navStyle,
          backgroundColor: searchOpen ? (theme === "dark" ? "#1d1d1f" : "#dbdbdb") : navStyle.backgroundColor,
          boxShadow: "none",
          ...(sticky && { top: "var(--country-selector-height, 44px)" }),
          transition: "background-color 0.3s cubic-bezier(0.25, 0.1, 0.25, 1)",
          border: "none",
        }}
        ref={navRef}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          {/* First row: Logo and buttons (desktop + mobile header) */}
          <div className="flex items-center justify-between h-[44px] md:justify-center">
            <AnimatePresence mode="wait">
              {!searchOpen && (
                <motion.div variants={logoVariants} initial="hidden" animate="visible" exit="hidden">
                  <Link
                    href="/"
                    className="text-current transition-opacity duration-200 hover:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3] rounded-full group mr-4 md:mr-0 md:flex-shrink-0"
                  >
                    <div className="h-[44px] flex items-center justify-center opacity-90 group-hover:opacity-100 transition-opacity duration-200 mt-6 md:my-1.5">
                      <Image
                        src="/images/viber-image-2026-01-05-00-31-23-354-removebg-preview.png"
                        alt="6enext"
                        width={80}
                        height={80}
                        className="transition-opacity duration-200 group-hover:opacity-100"
                      />
                    </div>
                    <span className="sr-only">Bulgarkom</span>
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence mode="wait">
              {searchOpen && (
                <motion.div
                  className="w-full flex items-center h-full"
                  variants={searchInputAnimation}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                >
                  <div className="flex items-center w-full max-w-2xl mx-auto px-4">
                    <Image
                      src="https://static.wixstatic.com/shapes/c9c8e7_2cd881130d0a4b2c8cc5862bddd44af2.svg"
                      width={16}
                      height={16}
                      alt="Search"
                      className="mr-2"
                      style={{ filter: theme === "dark" ? "invert(1)" : "none" }}
                    />
                    <form onSubmit={handleSearchSubmit} className="flex-1">
                      <input
                        ref={searchInputRef}
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search"
                        className="w-full bg-transparent border-none outline-none text-sm"
                        style={{
                          color: theme === "dark" ? "#ffffff" : "#1d1d1f",
                          caretColor: theme === "dark" ? "#0096ff" : "#0071e3",
                        }}
                      />
                    </form>
                    <button
                      onClick={closeSearch}
                      className="ml-2 flex items-center justify-center transition-opacity hover:opacity-80"
                      aria-label="Close search"
                    >
                      <svg
                        className={`h-4 w-4 ${theme === "dark" ? "text-white" : "text-gray-500"}`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence mode="wait">
              {!searchOpen && (
                <motion.div
                  className="hidden md:flex items-center space-x-6 mx-8"
                  variants={navVariants}
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                >
                  {navItems.map((item) => (
                    <div
                      key={item.name}
                      className="relative whitespace-nowrap"
                      onMouseEnter={() => item.hasDropdown && handleMouseEnter(item.name)}
                      onMouseLeave={handleMouseLeave}
                    >
                      {item.hasDropdown ? (
                        <button
                          onClick={() => toggleDropdown(item.name)}
                          className={`text-[12px] font-normal focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3] rounded-sm ${mainTextColorClass}`}
                          aria-expanded={activeDropdown === item.name}
                          aria-haspopup="true"
                          data-dropdown={item.name}
                        >
                          {item.name}
                        </button>
                      ) : (
                        <Link
                          href={item.href}
                          className={`text-[12px] font-normal focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3] rounded-sm ${mainTextColorClass}`}
                        >
                          {item.name}
                        </Link>
                      )}
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence mode="wait">
              {!searchOpen && (
                <motion.div
                  className="flex items-center gap-5 md:gap-2 md:flex-shrink-0"
                  variants={navVariants}
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                >
                  <Link
                    href="/account"
                    className={`transition-all duration-300 hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3] rounded-full p-1.5 ${searchCartIconClass} hover:bg-[#f5f5f7] dark:hover:bg-[#1d1d1f] active:bg-[#e8e8ed] dark:active:bg-[#333333]`}
                    aria-label="Профил"
                  >
                    <ProfileIcon className={`w-4 h-4 transition-opacity duration-200 ${searchCartIconClass}`} />
                  </Link>
                  <button
                    className={`text-current transition-all duration-300 hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3] rounded-full p-1.5 relative ${
                      cartOpen
                        ? `text-[#0071e3] ${activeIconBgClass}`
                        : `${searchCartIconClass} hover:bg-[#f5f5f7] dark:hover:bg-[#1d1d1f] active:bg-[#e8e8ed] dark:active:bg-[#333333]`
                    }`}
                    aria-label="Пазарска чанта"
                    onClick={toggleCart}
                    aria-expanded={cartOpen}
                  >
                    <Image
                      src="https://static.wixstatic.com/shapes/c9c8e7_c96c4e961c2849a887874e733a393146.svg"
                      width={14}
                      height={16}
                      alt="Пазарска чанта"
                      className={forceBlack ? "filter invert brightness-0 invert" : "text-[#1D1D1F] dark:text-white"}
                    />
                    {cartState.totalItems > 0 && (
                      <span className="absolute -bottom-0.5 -right-1 bg-black text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-medium">
                        {cartState.totalItems}
                      </span>
                    )}
                  </button>
                  <button
                    ref={searchIconRef}
                    className={`hidden md:flex transition-all duration-300 hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3] rounded-full p-1.5 ${
                      searchOpen
                        ? `text-[#0071e3] ${activeIconBgClass}`
                        : `${searchCartIconClass} hover:bg-[#f5f5f7] dark:hover:bg-[#1d1d1f] active:bg-[#e8e8ed] dark:active:bg-[#333333]`
                    }`}
                    aria-label="Търсене"
                    onClick={toggleSearch}
                    aria-expanded={searchOpen}
                  >
                    <Image
                      src="https://static.wixstatic.com/shapes/c9c8e7_2cd881130d0a4b2c8cc5862bddd44af2.svg"
                      width={14}
                      height={14}
                      alt="Търсене"
                      className={`${searchCartIconClass}`}
                    />
                  </button>
                  <button
                    className={`md:hidden text-current p-1.5 transition-all duration-300 rounded-full ${
                      mobileMenuOpen
                        ? "bg-[#e8e8ed] dark:bg-[#333333]"
                        : "hover:bg-[#f5f5f7] dark:hover:bg-[#1d1d1f] active:bg-[#e8e8ed] dark:active:bg-[#333333]"
                    } ${searchCartIconClass}`}
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    aria-label={mobileMenuOpen ? "Затвори менюто" : "Отвори менюто"}
                    aria-expanded={mobileMenuOpen}
                  >
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M2 12h14"
                        stroke="currentColor"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M2 6h14"
                        stroke="currentColor"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Mobile Search */}
          <div className="md:hidden pb-3 pt-2">
            <div className="relative w-full">
              <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 25 25"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="rgb(134,134,139)"
                >
                  <path d="m0 0h25v25h-25z" fill="none" />
                  <path d="m20.7443 19.542-4.5767-4.4741c-.0197-.0192-.0453-.0261-.0663-.043.8847-1.1525 1.4169-2.5898 1.4169-4.1523 0-3.7686-3.0625-6.834-6.8267-6.834s-6.8267 3.0654-6.8267 6.834 3.0625 6.8345 6.8267 6.8345c1.6033 0 3.0762-.5599 4.2425-1.4897.0176.0209.0251.0468.0451.0663l4.5767 4.4741c.1655.1616.3799.2422.5942.2422.2207 0 .4414-.0854.6079-.2559.3282-.3359.3218-.874-.0136-1.2021zm-15.7798-8.6694c0-3.1616 2.5693-5.7344 5.7271-5.7344s5.727 2.5728 5.727 5.7344c0 3.1621-2.5693 5.7349-5.727 5.7349s-5.7271-2.5728-5.7271-5.7349z" />
                </svg>
              </div>
              <input
                type="text"
                value={mobileSearchQuery}
                onChange={(e) => setMobileSearchQuery(e.target.value)}
                onFocus={() => setMobileSearchFocused(true)}
                onBlur={(e) => {
                  setTimeout(() => setMobileSearchFocused(false), 150)
                }}
                onKeyPress={handleMobileSearchSubmit}
                className={`w-full pl-12 pr-4 py-2 bg-white dark:bg-[#2c2c2e] border text-[#1d1d1f] dark:text-white text-sm focus:outline-none transition-colors ${
                  mobileSearchFocused
                    ? "border-[#0071e3] focus:ring-2 focus:ring-[#0071e3] rounded-t-2xl rounded-b-none border-b-0"
                    : "border-[#d2d2d7] dark:border-[#424245] rounded-2xl"
                }`}
                placeholder="Търсене продукти..."
              />
              {mobileSearchFocused && (
                <div className="absolute top-full left-0 right-0 bg-white dark:bg-[#2c2c2e] rounded-b-2xl shadow-lg border border-t-0 border-[#0071e3] z-50 max-h-80 overflow-y-auto">
                  <div className="p-4">
                    {mobileSearchQuery.length > 0 ? (
                      <>
                        <h3 className="text-[#86868b] text-xs font-medium uppercase tracking-wide mb-3">
                          РЕЗУЛТАТИ ОТ ТЪРСЕНЕТО
                        </h3>
                        {mobileLoadingProducts ? (
                          <div className="flex items-center justify-center py-4">
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-[#0071e3]"></div>
                          </div>
                        ) : mobileSearchProducts.length > 0 ? (
                          <div className="space-y-2">
                            {mobileSearchProducts.map((product) => {
                              const price = product.original_client_price * 1.2
                              const imageUrl =
                                product.image_urls && product.image_urls.length > 0
                                  ? product.image_urls[0]
                                  : "/placeholder.svg?height=60&width=60"

                              const categoryPath = product.category_name
                                ? `/${encodeURIComponent(product.category_name)}`
                                : "/all"

                              return (
                                <Link
                                  key={product.id}
                                  href={`${categoryPath}?search=${encodeURIComponent(mobileSearchQuery)}`}
                                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-[#f5f5f7] dark:hover:bg-[#424245] transition-colors"
                                  onClick={() => {
                                    setMobileSearchFocused(false)
                                    setMobileSearchQuery("")
                                  }}
                                >
                                  <div className="flex-shrink-0 w-12 h-12 bg-[#f5f5f7] dark:bg-[#1d1d1f] rounded-lg overflow-hidden flex items-center justify-center">
                                    <Image
                                      src={imageUrl || "/placeholder.svg"}
                                      alt={product.name}
                                      width={48}
                                      height={48}
                                      className="object-contain"
                                    />
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <h3 className="text-[13px] font-medium text-[#1d1d1f] dark:text-white line-clamp-2">
                                      {product.name}
                                    </h3>
                                    <p className="text-[12px] text-[#86868b] mt-0.5">{price.toFixed(2)} лв.</p>
                                  </div>
                                  <svg
                                    className="w-4 h-4 text-[#86868b] flex-shrink-0"
                                    viewBox="0 0 16 16"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                  >
                                    <path
                                      d="M6 3L11 8L6 13"
                                      stroke="currentColor"
                                      strokeWidth="1.5"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                    />
                                  </svg>
                                </Link>
                              )
                            })}
                          </div>
                        ) : (
                          <div className="text-[#86868b] text-sm py-4">Няма намерени продукти.</div>
                        )}
                      </>
                    ) : (
                      <>
                        <h3 className="text-[#86868b] text-xs font-medium uppercase tracking-wide mb-3">
                          ПРЕДЛОЖЕНИ ТЪРСЕНИЯ
                        </h3>
                        <div className="space-y-1">
                          {mobileLoadingSuggestions ? (
                            <div className="flex items-center justify-center py-4">
                              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-[#0071e3]"></div>
                            </div>
                          ) : (
                            mobileSuggestions.map((suggestion, index) => (
                              <button
                                key={index}
                                onClick={() => {
                                  setMobileSearchQuery(suggestion)
                                  handleMobileSearchSubmit({ key: "Enter" } as any)
                                }}
                                className="w-full text-left px-3 py-2 hover:bg-[#f5f5f7] dark:hover:bg-[#424245] rounded-lg transition-colors flex items-center"
                              >
                                <svg
                                  width="14"
                                  height="14"
                                  viewBox="0 0 25 25"
                                  xmlns="http://www.w3.org/2000/svg"
                                  fill="rgb(134,134,139)"
                                  className="mr-3 flex-shrink-0"
                                >
                                  <path d="m0 0h25v25h-25z" fill="none" />
                                  <path d="m20.7443 19.542-4.5767-4.4741c-.0197-.0192-.0453-.0261-.0663-.043.8847-1.1525 1.4169-2.5898 1.4169-4.1523 0-3.7686-3.0625-6.834-6.8267-6.834s-6.8267 3.0654-6.8267 6.834 3.0625 6.8345 6.8267 6.8345c1.6033 0 3.0762-.5599 4.2425-1.4897.0176.0209.0251.0468.0451.0663l4.5767 4.4741c.1655.1616.3799.2422.5942.2422.2207 0 .4414-.0854.6079-.2559.3282-.3359.3218-.874-.0136-1.2021zm-15.7798-8.6694c0-3.1616 2.5693-5.7344 5.7271-5.7344s5.727 2.5728 5.727 5.7344c0 3.1621-2.5693 5.7349-5.727 5.7349s-5.7271-2.5728-5.7271-5.7349z" />
                                </svg>
                                <span className="text-[#1d1d1f] dark:text-white text-sm">{suggestion}</span>
                              </button>
                            ))
                          )}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Dropdown Menu Content */}
          {navItems.map(
            (item) =>
              item.hasDropdown && (
                <div
                  key={`dropdown-${item.name}`}
                  className={`absolute left-0 right-0 w-full z-40 transition-all duration-300 ease-out ${
                    activeDropdown === item.name
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 -translate-y-1 pointer-events-none"
                  }`}
                  style={{
                    backgroundColor: dropdownBgColor,
                    transformOrigin: "top center",
                    boxShadow:
                      forceBlack && customBgColor
                        ? "none"
                        : forceBlack
                          ? "none"
                          : theme === "dark"
                            ? "none"
                            : "0 4px 10px rgba(0, 0, 0, 0.05)",
                  }}
                  aria-hidden={activeDropdown !== item.name}
                  onMouseEnter={() => clearHoverTimer()}
                  onMouseLeave={handleMouseLeave}
                  ref={activeDropdown === item.name ? dropdownRef : null}
                >
                  <div className="max-w-[1200px] mx-auto px-32 py-8 relative min-h-[200px]">
                    <div className="flex">
                      {/* Single column for all items */}
                      <div className="w-1/2 pr-8">
                        {Object.entries(getDropdownContent(item.name)).map(([key, section]) => (
                          <div key={key} className="mb-6">
                            <ul className="space-y-[10px] overflow-visible">
                              {section.links
                                .sort((a: any, b: any) => (a.position || 0) - (b.position || 0))
                                .map((link: any, linkIndex: number) =>
                                  renderNestedMenuItem(link, linkIndex.toString(), key),
                                )}
                            </ul>
                          </div>
                        ))}
                      </div>

                      {/* Right side panel for expanded nested items */}
                      <div className="w-1/2 pl-8">
                        {Object.entries(expandedNestedItems).map(([itemKey, isExpanded]) => {
                          if (!isExpanded) return null

                          // Find the corresponding link data
                          const content = getDropdownContent(item.name)
                          let expandedLink = null

                          Object.entries(content).forEach(([sectionKey, section]) => {
                            section.links.forEach((link: any, linkIndex: number) => {
                              if (`${sectionKey}-${linkIndex}` === itemKey && link.hasChildren) {
                                expandedLink = link
                              }
                            })
                          })

                          if (!expandedLink) return null

                          return (
                            <div key={itemKey} className="space-y-2">
                              <h3 className={`text-[14px] font-medium mb-3 ${dropdownTextColor}`}>
                                {expandedLink.name}
                              </h3>
                              <ScrollArea className="h-[300px] bg-white scroll-area-custom-scrollbar rounded-xl">
                                {" "}
                                <ul className="grid grid-cols-2 gap-x-8 gap-y-2 pr-4">
                                  {" "}
                                  {expandedLink.children?.map((childLink: any, childIndex: number) => (
                                    <li key={childIndex}>
                                      <Link
                                        href={childLink.href}
                                        className={`text-[14px] font-normal leading-tight transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3] rounded-sm ${dropdownTextColor} block py-1`}
                                        onClick={() => {
                                          setActiveDropdown(null)
                                          setExpandedNestedItems({})
                                        }}
                                      >
                                        {childLink.name}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </ScrollArea>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              ),
          )}

          {/* Search dropdown */}
          <div className="hidden">
            <div
              className={`absolute left-0 right-0 w-full z-40 transition-all duration-300 ease-out ${
                searchOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-1 pointer-events-none"
              }`}
              style={{
                backgroundColor: dropdownBgColor,
                transformOrigin: "top center",
                boxShadow:
                  forceBlack && customBgColor
                    ? "none"
                    : forceBlack
                      ? "none"
                      : theme === "dark"
                        ? "none"
                        : "0 4px 10px rgba(0, 0, 0, 0.05)",
              }}
              aria-hidden={!searchOpen}
              onMouseEnter={() => clearHoverTimer()}
              onMouseLeave={handleSearchMouseLeave}
              ref={searchRef}
            >
              <form onSubmit={handleSearchSubmit} className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8">
                <div className="flex items-center mb-8">
                  <Image
                    src="https://static.wixstatic.com/shapes/c9c8e7_2cd881130d0a4b2c8cc5862bddd44af2.svg"
                    width={18}
                    height={18}
                    alt="Търсене"
                    className={`${searchCartIconClass} mr-3`}
                  />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Търсене в benext.bg"
                    className={`w-full bg-transparent border-none outline-none text-[21px] font-semibold placeholder-[#86868b] ${
                      forceBlack || (forceBlack && customBgColor) ? "text-white" : "text-[#1d1d1f] dark:text-[#f5f5f7]"
                    }`}
                    aria-label="Търсене в benext.bg"
                  />
                </div>
                <div className="mt-8">
                  <h3 className="text-[12px] text-[#86868b] font-normal mb-4">Бързи връзки</h3>
                  <ul className="space-y-3">
                    {searchQuickLinks.map((link) => (
                      <li key={link.name} className="transform transition-transform duration-200">
                        <Link
                          href={link.href}
                          className={`flex items-center text-[14px] font-normal transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3] rounded-sm ${
                            dropdownTextColor
                          }`}
                          onClick={() => setSearchOpen(false)}
                        >
                          <span className="text-[#86868b] mr-2 text-xs">+</span>
                          {link.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </form>

              {/* Desktop search results */}
              {searchQuery.length > 0 && (
                <div className="absolute left-0 right-0 w-full z-40" style={{ backgroundColor: dropdownBgColor }}>
                  <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8">
                    {loadingSearchProducts ? (
                      <div className="text-[#86868b] py-8">Зареждане на продукти...</div>
                    ) : searchProducts.length > 0 ? (
                      <div className="grid grid-cols-4 gap-x-8 gap-y-4">
                        {searchProducts.map((product) => {
                          const price = product.original_client_price * 1.2
                          const imageUrl =
                            product.image_urls && product.image_urls.length > 0
                              ? product.image_urls[0]
                              : "/placeholder.svg?height=120&width=120"

                          const categoryPath = product.category_name
                            ? `/${encodeURIComponent(product.category_name)}`
                            : "/all"

                          return (
                            <Link
                              key={product.id}
                              href={`${categoryPath}?search=${encodeURIComponent(searchQuery)}`}
                              className="p-4 rounded-lg hover:bg-[#f5f5f7] dark:hover:bg-[#424245] transition-colors flex flex-col items-center"
                              onClick={() => {
                                setSearchOpen(false)
                                setSearchQuery("")
                              }}
                            >
                              <div className="w-32 h-32 bg-[#f5f5f7] dark:bg-[#1d1d1f] rounded-lg overflow-hidden mb-3 flex items-center justify-center">
                                <Image
                                  src={imageUrl || "/placeholder.svg"}
                                  alt={product.name}
                                  width={128}
                                  height={128}
                                  className="object-contain"
                                />
                              </div>
                              <h3 className="text-[15px] font-medium text-center text-[#1d1d1f] dark:text-white line-clamp-2 mb-1">
                                {product.name}
                              </h3>
                              <p className="text-[13px] text-[#86868b]">{price.toFixed(2)} лв.</p>
                            </Link>
                          )
                        })}
                      </div>
                    ) : (
                      <div className="text-[#86868b] py-8">Няма намерени продукти.</div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Cart dropdown */}
          <div
            className={`absolute left-0 right-0 w-full z-40 transition-all duration-300 ease-out ${
              cartOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-1 pointer-events-none"
            }`}
            style={{
              backgroundColor: dropdownBgColor,
              transformOrigin: "top center",
              boxShadow: "none",
            }}
            aria-hidden={!cartOpen}
            onMouseEnter={() => clearHoverTimer()}
            onMouseLeave={handleCartMouseLeave}
            ref={cartRef}
          >
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8">
              {cartState.items.length === 0 ? (
                <>
                  <h2
                    className={`text-[21px] font-semibold mb-4 ${forceBlack || (forceBlack && customBgColor) ? "text-white" : "text-[#1d1d1f] dark:text-[#f5f5f7]"}`}
                  >
                    Вашата количка е празна.
                  </h2>
                  <p
                    className={`text-sm mb-8 ${forceBlack || (forceBlack && customBgColor) ? "text-white" : "text-[#1d1d1f] dark:text-[#f5f5f7]"}`}
                  >
                    <Link href="/signin" className="text-[#0071e3] hover:underline">
                      Влезте
                    </Link>{" "}
                    за да видите дали имате запазени артикули.
                  </p>
                </>
              ) : (
                <>
                  <div className="flex items-center justify-between mb-6">
                    <h2
                      className={`text-[21px] font-semibold ${forceBlack || (forceBlack && customBgColor) ? "text-white" : "text-[#1d1d1f] dark:text-[#f5f5f7]"}`}
                    >
                      Количка
                    </h2>
                    <Link
                      href="/bag"
                      className="bg-[#0071e3] hover:bg-[#0077ed] text-white py-1.5 px-4 rounded-full text-sm font-medium"
                      onClick={() => setCartOpen(false)}
                    >
                      Преглед на количката
                    </Link>
                  </div>

                  <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                    {cartState.items.slice(0, 3).map((item) => (
                      <div key={item.id} className="flex items-center gap-4">
                        <img
                          src={item.image_url || "/placeholder.svg"}
                          alt={item.name}
                          className="w-16 h-16 object-contain rounded"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement
                            target.src = "/placeholder.svg?height=64&width=64"
                          }}
                        />
                        <div className="flex-1">
                          <h3 className="text-sm font-medium text-[#1d1d1f] dark:text-[#f5f5f7] line-clamp-2">
                            {item.name}
                          </h3>
                        </div>
                      </div>
                    ))}
                    {cartState.items.length > 3 && (
                      <p className="text-[#86868b] text-sm pt-2">
                        Още {cartState.items.length - 3} {cartState.items.length - 3 === 1 ? "артикул" : "артикула"} в
                        количката
                      </p>
                    )}
                  </div>
                </>
              )}

              <ul className="space-y-4 border-t border-[#d2d2d7] pt-4">
                <li>
                  <Link
                    href="/profile"
                    className={`flex items-center transition-colors ${forceBlack || (forceBlack && customBgColor) ? "text-white" : "text-[#1d1d1f] dark:text-[#f5f5f7]"}`}
                    onClick={() => setCartOpen(false)}
                  >
                    Моят профил
                  </Link>
                </li>
                <li>
                  <Link
                    href="/orders"
                    className={`flex items-center transition-colors ${forceBlack || (forceBlack && customBgColor) ? "text-white" : "text-[#1d1d1f] dark:text-[#f5f5f7]"}`}
                    onClick={() => setCartOpen(false)}
                  >
                    <svg
                      className="w-4 h-4 mr-2 text-[#86868b]"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
                      <path d="M12 7V12L15 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                    Поръчки
                  </Link>
                </li>
                <li>
                  <Link
                    href="/saves"
                    className={`flex items-center transition-colors ${forceBlack || (forceBlack && customBgColor) ? "text-white" : "text-[#1d1d1f] dark:text-[#f5f5f7]"}`}
                    onClick={() => setCartOpen(false)}
                  >
                    <svg
                      className="w-4 h-4 mr-2 text-[#86868b]"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M19 21L12 16L5 21V5C5 4.46957 5.21071 3.96086 5.58579 3.58579C5.96086 3.21071 6.46957 3 7 3H17C17.5304 3 18.0391 3.21071 18.4142 3.58579C18.7893 3.96086 19 4.46957 19 5V21Z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    Вашите запазени
                  </Link>
                </li>
                <li>
                  <Link
                    href="/account"
                    className={`flex items-center transition-colors ${forceBlack || (forceBlack && customBgColor) ? "text-white" : "text-[#1d1d1f] dark:text-[#f5f5f7]"}`}
                    onClick={() => setCartOpen(false)}
                  >
                    <svg
                      className="w-4 h-4 mr-2 text-[#86868b]"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.5" />
                      <path
                        d="M5 20C5 16.6863 8.13401 14 12 14C15.866 14 19 16.6863 19 20"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </svg>
                    Профил
                  </Link>
                </li>
                <li>
                  {isLoggedIn ? (
                    <button
                      onClick={handleLogout}
                      className={`flex items-center transition-colors w-full text-left ${forceBlack || (forceBlack && customBgColor) ? "text-white" : "text-[#1d1d1f] dark:text-[#f5f5f7]"}`}
                    >
                      <svg
                        className="w-4 h-4 mr-2 text-[#86868b]"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M15 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H15"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M10 17L15 12L10 7"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M15 12H3"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      Изход
                    </button>
                  ) : (
                    <Link
                      href="/signin"
                      className={`flex items-center transition-colors ${forceBlack || (forceBlack && customBgColor) ? "text-white" : "text-[#1d1d1f] dark:text-[#f5f5f7]"}`}
                      onClick={() => setCartOpen(false)}
                    >
                      <svg
                        className="w-4 h-4 mr-2 text-[#86868b]"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M15 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H15"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M10 17L15 12L10 7"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M15 12H3"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      Вход
                    </Link>
                  )}
                </li>
              </ul>
            </div>
          </div>

          {/* Mobile Menu */}
          <div
            className={`md:hidden fixed inset-0 z-50 transition-all duration-500 ease-out ${
              mobileMenuOpen ? "translate-y-0" : "-translate-y-full"
            }`}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              width: "100vw",
              height: "100vh",
              backgroundColor: theme === "dark" ? "#000000" : "#ffffff",
              zIndex: 9999,
              transformOrigin: "top center",
              transitionTimingFunction: "cubic-bezier(0.42, 0, 0.58, 1)",
            }}
          >
            {!mobileSubmenuOpen ? (
              <>
                <div className="flex justify-end p-4">
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3]"
                    aria-label="Затвори менюто"
                  >
                    <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M1.5 1.5L15.5 15.5M1.5 15.5L15.5 1.5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>
                <div className="px-6 py-2 h-[calc(100vh-80px)] overflow-y-auto overscroll-contain">
                  <div className="space-y-0">
                    {navItems.map((item, index) => (
                      <div
                        key={item.name}
                        className={`transition-all duration-400 ${
                          mobileMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
                        }`}
                        style={{
                          transitionDelay: mobileMenuOpen ? `${0.15 + index * 0.05}s` : "0s",
                        }}
                      >
                        {item.hasDropdown ? (
                          <button
                            onClick={() => openMobileSubmenu(item.name)}
                            className="block w-full text-left py-1 pl-6 text-[28px] font-medium text-[#1d1d1f] dark:text-[#f5f5f7] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3]"
                          >
                            {item.name}
                          </button>
                        ) : (
                          <Link
                            href={item.href}
                            className="block py-1 pl-6 text-[28px] font-medium text-[#1d1d1f] dark:text-[#f5f5f7] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3]"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {item.name}
                          </Link>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <div className="h-full bg-white dark:bg-[#1d1d1f]">
                <div className="flex justify-between items-center p-4">
                  <button
                    onClick={closeMobileSubmenu}
                    className="p-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3]"
                    aria-label="Назад към главното меню"
                  >
                    <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M15 8.5H2M2 8.5L8 2.5M2 8.5L8 14.5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                  <h2 className="ml-4 text-[20px] font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">
                    {currentMobileSubmenu}
                  </h2>{" "}
                  {/* Display submenu title */}
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="ml-auto p-2 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3]"
                    aria-label="Затвори менюто"
                  >
                    <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M1.5 1.5L15.5 15.5M1.5 15.5L15.5 1.5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>
                <div className="px-6 py-4 h-[calc(100vh-80px)] overflow-y-auto overscroll-contain">
                  {currentMobileSubmenu &&
                    Object.entries(getDropdownContent(currentMobileSubmenu)).map(([key, section]) => (
                      <div key={key} className="mb-4">
                        {key === "main" ? (
                          <ul className="space-y-0">
                            {section.links
                              .sort((a: any, b: any) => (a.position || 0) - (b.position || 0))
                              .map((link: any, linkIndex: number) => (
                                <li key={link.name} className="relative">
                                  <div className="flex items-center justify-between">
                                    <Link
                                      href={link.href}
                                      className="block py-0.5 text-[24px] font-medium text-[#1d1d1f] dark:text-[#f5f5f7] transition-colors duration-200"
                                      onClick={() => setMobileMenuOpen(false)}
                                    >
                                      {link.name}
                                    </Link>
                                    {link.hasChildren && (
                                      <button
                                        onClick={() => toggleNestedItem(`mobile-${key}-${linkIndex}`)}
                                        className="p-3"
                                      >
                                        <svg
                                          width="12"
                                          height="20"
                                          viewBox="0 0 12 20"
                                          fill="none"
                                          xmlns="http://www.w3.org/2000/svg"
                                          className="stroke-[#6e6e73]"
                                          strokeWidth="2.5"
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                        >
                                          <path d="M1 1L10 10L1 19" />
                                        </svg>
                                      </button>
                                    )}
                                  </div>
                                  {link.hasChildren && expandedNestedItems[`mobile-${key}-${linkIndex}`] && (
                                    <div className="fixed inset-0 bg-white dark:bg-[#1d1d1f] z-50">
                                      <div className="flex justify-between items-center p-4">
                                        {" "}
                                        {/* Updated header */}
                                        <button
                                          onClick={() => toggleNestedItem(`mobile-${key}-${linkIndex}`)}
                                          className="p-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3]"
                                          aria-label="Назад"
                                        >
                                          <svg
                                            width="17"
                                            height="17"
                                            viewBox="0 0 17 17"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                          >
                                            <path
                                              d="M15 8.5H2M2 8.5L8 2.5M2 8.5L8 14.5"
                                              stroke="currentColor"
                                              strokeWidth="1.5"
                                              strokeLinecap="round"
                                              strokeLinejoin="round"
                                            />
                                          </svg>
                                        </button>
                                        <h2 className="ml-4 text-[20px] font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">
                                          {link.name}
                                        </h2>
                                        <button
                                          onClick={() => setMobileMenuOpen(false)}
                                          className="ml-auto p-2 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3]"
                                          aria-label="Затвори менюто"
                                        >
                                          <svg
                                            width="17"
                                            height="17"
                                            viewBox="0 0 17 17"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                          >
                                            <path
                                              d="M1.5 1.5L15.5 15.5M1.5 15.5L15.5 1.5"
                                              stroke="currentColor"
                                              strokeWidth="1.5"
                                              strokeLinecap="round"
                                              strokeLinejoin="round"
                                            />
                                          </svg>
                                        </button>
                                      </div>
                                      <div className="px-6 py-4">
                                        <ul className="space-y-4">
                                          {link.children?.map((childLink: any, childIndex: number) => (
                                            <li key={childIndex}>
                                              <Link
                                                href={childLink.href}
                                                className="block text-[18px] font-normal text-[#1d1d1f] dark:text-[#f5f5f7] py-2 transition-colors duration-200"
                                                onClick={() => {
                                                  setExpandedNestedItems({})
                                                  setMobileMenuOpen(false)
                                                }}
                                              >
                                                {childLink.name}
                                              </Link>
                                            </li>
                                          ))}
                                        </ul>
                                      </div>
                                    </div>
                                  )}
                                </li>
                              ))}
                          </ul>
                        ) : (
                          <>
                            <h3 className="text-lg text-[#86868b] font-normal mb-2 pl-2">{section.title}</h3>
                            <ul className="space-y-1">
                              {section.links
                                .sort((a: any, b: any) => (a.position || 0) - (b.position || 0))
                                .map((link: any, linkIndex: number) => (
                                  <li key={link.name} className="relative">
                                    <div className="flex items-center justify-between">
                                      <Link
                                        href={link.href}
                                        className="block py-0.5 text-[20px] font-normal text-[#1d1d1f] dark:text-[#f5f5f7] transition-colors duration-200"
                                        onClick={() => setMobileMenuOpen(false)}
                                      >
                                        {link.name}
                                      </Link>
                                      {link.hasChildren && (
                                        <button
                                          onClick={() => toggleNestedItem(`mobile-${key}-${linkIndex}`)}
                                          className="p-3"
                                        >
                                          <svg
                                            width="12"
                                            height="20"
                                            viewBox="0 0 12 20"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                            className="stroke-[#6e6e73]"
                                            strokeWidth="2.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                          >
                                            <path d="M1 1L10 10L1 19" />
                                          </svg>
                                        </button>
                                      )}
                                    </div>
                                    {link.hasChildren && expandedNestedItems[`mobile-${key}-${linkIndex}`] && (
                                      <div className="fixed inset-0 bg-white dark:bg-[#1d1d1f] z-50">
                                        <div className="flex justify-between items-center p-4">
                                          {" "}
                                          {/* Updated header */}
                                          <button
                                            onClick={() => toggleNestedItem(`mobile-${key}-${linkIndex}`)}
                                            className="p-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3]"
                                            aria-label="Назад"
                                          >
                                            <svg
                                              width="17"
                                              height="17"
                                              viewBox="0 0 17 17"
                                              fill="none"
                                              xmlns="http://www.w3.org/2000/svg"
                                            >
                                              <path
                                                d="M15 8.5H2M2 8.5L8 2.5M2 8.5L8 14.5"
                                                stroke="currentColor"
                                                strokeWidth="1.5"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                              />
                                            </svg>
                                          </button>
                                          <h2 className="ml-4 text-[20px] font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">
                                            {link.name}
                                          </h2>
                                          <button
                                            onClick={() => setMobileMenuOpen(false)}
                                            className="ml-auto p-2 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3]"
                                            aria-label="Затвори менюто"
                                          >
                                            <svg
                                              width="17"
                                              height="17"
                                              viewBox="0 0 17 17"
                                              fill="none"
                                              xmlns="http://www.w3.org/2000/svg"
                                            >
                                              <path
                                                d="M1.5 1.5L15.5 15.5M1.5 15.5L15.5 1.5"
                                                stroke="currentColor"
                                                strokeWidth="1.5"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                              />
                                            </svg>
                                          </button>
                                        </div>
                                        <div className="px-6 py-4">
                                          <ul className="space-y-4">
                                            {link.children?.map((childLink: any, childIndex: number) => (
                                              <li key={childIndex}>
                                                <Link
                                                  href={childLink.href}
                                                  className="block text-[18px] font-normal text-[#1d1d1f] dark:text-[#f5f5f7] py-2 transition-colors duration-200"
                                                  onClick={() => {
                                                    setExpandedNestedItems({})
                                                    setMobileMenuOpen(false)
                                                  }}
                                                >
                                                  {childLink.name}
                                                </Link>
                                              </li>
                                            ))}
                                          </ul>
                                        </div>
                                      </div>
                                    )}
                                  </li>
                                ))}
                            </ul>
                          </>
                        )}
                      </div>
                    ))}
                </div>
              </div>
            )}
          </div>

          {/* Mobile Search */}
          <div
            className={`md:hidden fixed inset-0 z-50 transition-all duration-500 ease-out ${
              mobileSearchOpen ? "translate-y-0" : "-translate-y-full"
            }`}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              width: "100vw",
              height: "100vh",
              backgroundColor: theme === "dark" ? "#000000" : "#ffffff",
              zIndex: 9999,
              transformOrigin: "top center",
              transitionTimingFunction: "cubic-bezier(0.42, 0, 0.58, 1)",
            }}
          >
            <div className="flex justify-end p-4">
              <button
                onClick={() => setMobileSearchOpen(false)}
                className="p-2 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3]"
                aria-label="Затвори търсенето"
              >
                <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M1.5 1.5L15.5 15.5M1.5 15.5L15.5 1.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
            <form onSubmit={handleMobileSearchSubmit} className="px-8 py-4">
              <div className="flex items-center mb-10 mt-4 pl-4">
                <Image
                  src="https://static.wixstatic.com/shapes/c9c8e7_2cd881130d0a4b2c8cc5862bddd44af2.svg"
                  width={32}
                  height={32}
                  alt="Search"
                  className="text-[#86868b] mr-4"
                />
                <input
                  ref={mobileSearchInputRef}
                  type="text"
                  value={mobileSearchQuery}
                  onChange={(e) => setMobileSearchQuery(e.target.value)}
                  placeholder="Търсене в benext.bg"
                  className="w-full bg-transparent border-none outline-none text-[31px] font-medium tracking-tight text-[#1d1d1f] dark:text-[#f5f5f7] placeholder-[#999999]"
                  aria-label="Търсене в benext.bg"
                  autoFocus
                />
              </div>
              {mobileSearchQuery.length > 0 && (
                <div className="px-4 max-h-[60vh] overflow-y-auto">
                  {mobileLoadingProducts ? (
                    <div className="text-[#86868b]">Зареждане на продукти...</div>
                  ) : mobileSearchProducts.length > 0 ? (
                    <div className="space-y-4">
                      {mobileSearchProducts.map((product) => {
                        const price = product.original_client_price * 1.2
                        const imageUrl =
                          product.image_urls && product.image_urls.length > 0
                            ? product.image_urls[0]
                            : "/placeholder.svg?height=80&width=80"

                        const categoryPath = product.category_name
                          ? `/${encodeURIComponent(product.category_name)}`
                          : "/all"

                        return (
                          <Link
                            key={product.id}
                            href={`${categoryPath}?search=${encodeURIComponent(mobileSearchQuery)}`}
                            className="flex items-center gap-4 p-3 rounded-lg hover:bg-[#f5f5f7] dark:hover:bg-[#1d1d1f] transition-colors"
                            onClick={() => {
                              setMobileSearchOpen(false)
                              setMobileSearchQuery("")
                            }}
                          >
                            <div className="flex-shrink-0 w-20 h-20 bg-[#f5f5f7] dark:bg-[#1d1d1f] rounded-lg overflow-hidden flex items-center justify-center">
                              <Image
                                src={imageUrl || "/placeholder.svg"}
                                alt={product.name}
                                width={80}
                                height={80}
                                className="object-contain"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h3 className="text-[15px] font-medium text-[#1d1d1f] dark:text-[#f5f5f7] truncate">
                                {product.name}
                              </h3>
                              <p className="text-[13px] text-[#86868b] mt-1">{price.toFixed(2)} лв.</p>
                            </div>
                            <svg
                              className="w-5 h-5 text-[#86868b] flex-shrink-0"
                              viewBox="0 0 16 16"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                d="M6 3L11 8L6 13"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </Link>
                        )
                      })}
                    </div>
                  ) : (
                    <div className="text-[#86868b]">Няма намерени продукти.</div>
                  )}
                </div>
              )}
              <div className="mt-6 px-4">
                <h3 className="text-[12px] text-[#86868b] font-normal mb-6">Бързи връзки</h3>
                <ul className="space-y-5">
                  {searchQuickLinks.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="flex items-center text-[17px] font-normal text-[#1d1d1f] dark:text-[#f5f5f7]"
                        onClick={() => setMobileSearchOpen(false)}
                      >
                        <svg
                          className="w-4 h-4 mr-3 text-[#86868b]"
                          viewBox="0 0 16 16"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M1 8H15M15 8L8 1M15 8L8 15"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </form>
          </div>

          {/* Mobile Cart */}
          <div
            className={`md:hidden fixed inset-0 z-50 transition-all duration-500 ease-out ${
              mobileCartOpen ? "translate-y-0" : "-translate-y-full"
            }`}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              width: "100vw",
              height: "100vh",
              backgroundColor: theme === "dark" ? "#000000" : "#ffffff",
              zIndex: 9999,
              transformOrigin: "top center",
              transitionTimingFunction: "cubic-bezier(0.42, 0, 0.58, 1)",
              overflow: "hidden",
              pointerEvents: mobileCartOpen ? "auto" : "none",
              visibility: mobileCartOpen ? "visible" : "hidden",
            }}
          >
            <div className="flex justify-end p-4">
              <button
                onClick={() => setMobileCartOpen(false)}
                className="p-2 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3]"
                aria-label="Затвори количката"
              >
                <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M1.5 1.5L15.5 15.5M1.5 15.5L15.5 1.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>

            <div className="px-6 py-2 h-[calc(100vh-80px)] overflow-y-auto overscroll-contain">
              <h2 className="text-[32px] font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] mb-6">Количка</h2>

              {cartState.items.length > 0 && (
                <>
                  <div className="space-y-4 mb-6">
                    {cartState.items.slice(0, 3).map((item) => (
                      <div key={item.id} className="flex items-center gap-4 p-4 border-2 border-[#0071e3] rounded-lg">
                        <img
                          src={item.image_url || "/placeholder.svg"}
                          alt={item.name}
                          className="w-16 h-16 object-contain rounded"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement
                            target.src = "/placeholder.svg?height=64&width=64"
                          }}
                        />
                        <div className="flex-1">
                          <h3 className="text-[17px] font-normal text-[#1d1d1f] dark:text-[#f5f5f7] leading-tight">
                            {item.name}
                          </h3>
                        </div>
                      </div>
                    ))}
                    {cartState.items.length > 3 && (
                      <p className="text-[#86868b] text-[17px] pt-2 px-4">
                        Още {cartState.items.length - 3} {cartState.items.length - 3 === 1 ? "артикул" : "артикула"} в
                        количката
                      </p>
                    )}
                  </div>

                  {/* Review Bag button */}
                  <Link
                    href="/bag"
                    className="block w-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-center py-3 px-6 rounded-full text-[17px] font-medium mb-8"
                    onClick={() => setMobileCartOpen(false)}
                  >
                    Прегледай количката
                  </Link>
                </>
              )}

              {/* Profile section header */}
              <div className="mb-6">
                <h3 className="text-[17px] font-normal text-[#86868b]">Моят профил</h3>
              </div>

              {/* Profile menu items */}
              <ul className="space-y-5">
                <li>
                  <Link
                    href={isLoggedIn ? "/account" : "/signin"}
                    className="flex items-center text-[17px] font-normal text-[#1d1d1f] dark:text-[#f5f5f7]"
                    onClick={() => setMobileCartOpen(false)}
                  >
                    <svg
                      className="w-5 h-5 mr-3 text-[#86868b]"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M3 3H5L5.4 5M7 13H17L21 5H5.4M7 13L5.4 5M7 13L4.707 15.293C4.077 15.923 4.523 17 5.414 17H17M17 17C15.895 17 15 17.895 15 19C15 20.105 15.895 21 17 21C18.105 21 19 20.105 19 19C19 17.895 18.105 17 17 17ZM9 19C9 20.105 8.105 21 7 21C5.895 21 5 20.105 5 19C5 17.895 5.895 17 7 17C8.105 17 9 17.895 9 19Z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    Поръчки
                  </Link>
                </li>
                <li>
                  <Link
                    href="/saves"
                    className="flex items-center text-[17px] font-normal text-[#1d1d1f] dark:text-[#f5f5f7]"
                    onClick={() => setMobileCartOpen(false)}
                  >
                    <svg
                      className="w-5 h-5 mr-3 text-[#86868b]"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M19 21L12 16L5 21V5C5 4.46957 5.21071 3.96086 5.58579 3.58579C5.96086 3.21071 6.46957 3 7 3H17C17.5304 3 18.0391 3.21071 18.4142 3.58579C18.7893 3.96086 19 4.46957 19 5V21Z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    Вашите запазени
                  </Link>
                </li>
                <li>
                  <Link
                    href="/account"
                    className="flex items-center text-[17px] font-normal text-[#1d1d1f] dark:text-[#f5f5f7]"
                    onClick={() => setMobileCartOpen(false)}
                  >
                    <svg
                      className="w-5 h-5 mr-3 text-[#86868b]"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.5" />
                      <path
                        d="M5 20C5 16.6863 8.13401 14 12 14C15.866 14 19 16.6863 19 20"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </svg>
                    Профил
                  </Link>
                </li>
                <li>
                  {isLoggedIn ? (
                    <button
                      onClick={handleLogout}
                      className="flex items-center text-[17px] font-normal text-[#1d1d1f] dark:text-[#f5f5f7] w-full text-left"
                    >
                      <svg
                        className="w-5 h-5 mr-3 text-[#86868b]"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M15 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H15"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M10 17L15 12L10 7"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M15 12H3"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      Изход
                    </button>
                  ) : (
                    <Link
                      href="/signin"
                      className="flex items-center text-[17px] font-normal text-[#1d1d1f] dark:text-[#f5f5f7]"
                      onClick={() => setMobileCartOpen(false)}
                    >
                      <svg
                        className="w-5 h-5 mr-3 text-[#86868b]"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M15 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H15"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M10 17L15 12L10 7"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M15 12H3"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      Вход
                    </Link>
                  )}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </nav>

      {/* Desktop Quick Links Dropdown */}
      {searchOpen && (
        <QuickLinksDropdown
          searchQuery={searchQuery}
          searchProducts={searchProducts}
          onClose={() => setSearchOpen(false)}
        />
      )}
    </>
  )
}
