"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { useTheme } from "@/components/theme-provider"
import Image from "next/image"
import AppleIcon from "@/components/apple-icon"
import type { NavItem, NavigationProps } from "@/lib/types"

export default function NavigationClient({
  navItems,
  forceBlack = false,
  forceWhite = false,
  sticky = true,
  customBgColor,
  solidWhite = false,
  navBg,
}: NavigationProps & { navItems: NavItem[] }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [mobileSubmenuOpen, setMobileSubmenuOpen] = useState(false)
  const [currentMobileSubmenu, setCurrentMobileSubmenu] = useState<string | null>(null)
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false)
  const [mobileCartOpen, setMobileCartOpen] = useState(false)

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

  const clearHoverTimer = () => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current)
      hoverTimerRef.current = null
    }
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
      setSearchOpen(!searchOpen)
      setActiveDropdown(null)
      setCartOpen(false)
    }

    if (!searchOpen && window.innerWidth >= 768) {
      setTimeout(() => {
        searchInputRef.current?.focus()
      }, 100)
    } else if (!mobileSearchOpen && window.innerWidth < 768) {
      setTimeout(() => {
        mobileSearchInputRef.current?.focus()
      }, 100)
    }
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
        setSearchOpen(false)
        setCartOpen(false)
      }
    }

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveDropdown(null)
        setSearchOpen(false)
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

  const getDropdownContent = (name: string) => {
    const item = navItems.find((navItem) => navItem.name === name)
    return item?.children || {}
  }

  const searchQuickLinks = [
    { name: "Намери магазин", href: "/locations" },
    { name: "Хардуер", href: "/hardware" },
    { name: "Услуги", href: "/services" },
    { name: "BeNeXt Интелигентност", href: "/intelligence" },
    { name: "Поддръжка 24/7", href: "/support" },
  ]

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
    mainTextColorClass = "text-[#1d1d1f] hover:text-[#0071e3]"
    activeTextColorClass = "text-[#0071e3]"
    iconFillClass = "fill-current"
    searchCartIconClass = "text-[#1D1D1F]"
    activeIconBgClass = "bg-[#e8e8ed]"
    dropdownBgColor = navBg
    dropdownTextColor = "text-[#1d1d1f] hover:text-[#0071e3]"
    mobileOverlayBg = navBg
  } else if (solidWhite) {
    navStyle = {
      backgroundColor: "#ffffff",
      backdropFilter: "none",
      WebkitBackdropFilter: "none",
    }
    navBorderClass = "border-b border-gray-200"
    mainTextColorClass = "text-[#1d1d1f] hover:text-[#0071e3]"
    activeTextColorClass = "text-[#0071e3]"
    iconFillClass = "fill-current"
    searchCartIconClass = "text-[#1D1D1F]"
    activeIconBgClass = "bg-[#e8e8ed]"
    dropdownBgColor = "#ffffff"
    dropdownTextColor = "text-[#1d1d1f] hover:text-[#0071e3]"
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

    mainTextColorClass = forceBlack
      ? "text-white hover:text-[#0071e3]"
      : "text-[#1d1d1f] dark:text-[#f5f5f7] hover:text-[#0071e3] dark:hover:text-white"
    activeTextColorClass = forceBlack ? "text-[#0071e3]" : "text-[#0071e3] dark:text-white"
    iconFillClass = forceBlack || (forceBlack && customBgColor) ? "fill-white" : "fill-current"
    searchCartIconClass =
      forceBlack || (forceBlack && customBgColor) ? "filter invert" : "text-[#1D1D1F] dark:text-white"
    activeIconBgClass = forceBlack || (forceBlack && customBgColor) ? "bg-[#333333]" : "bg-[#e8e8ed] dark:bg-[#333333]"
    dropdownBgColor = navStyle.backgroundColor as string
    dropdownTextColor =
      forceBlack || (forceBlack && customBgColor)
        ? "text-white hover:text-[#0071e3]"
        : "text-[#1d1d1f] dark:text-[#f5f5f7] hover:text-[#0071e3] dark:hover:text-[#0071e3]"
    mobileOverlayBg = forceBlack && customBgColor ? customBgColor : isDark ? "#000000" : "#ffffff"
  }

  return (
    <>
      <div
        className={`fixed left-0 right-0 bottom-0 w-full z-20 transition-all duration-300 pointer-events-none ${
          activeDropdown || searchOpen || cartOpen ? "opacity-100" : "opacity-0"
        }`}
        style={{
          top: `${blurPosition}px`,
          backdropFilter: activeDropdown || searchOpen || cartOpen ? "blur(20px)" : "none",
          WebkitBackdropFilter: activeDropdown || searchOpen || cartOpen ? "blur(20px)" : "none",
          backgroundColor:
            activeDropdown || searchOpen || cartOpen
              ? theme === "dark"
                ? "rgba(0, 0, 0, 0.5)"
                : "rgba(255, 255, 255, 0.7)"
              : "transparent",
          transitionProperty: "opacity, backdrop-filter",
        }}
        aria-hidden="true"
      />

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
              className="text-current transition-opacity duration-200 hover:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3] rounded-full group mr-4 md:mr-0"
            >
              <div className="h-[44px] flex items-center justify-center opacity-90 group-hover:opacity-100 transition-opacity duration-200">
                <AppleIcon
                  className={`w-7 h-7 transition-opacity duration-200 group-hover:opacity-100 my-1.5 ${iconFillClass}`}
                />
              </div>
              <span className="sr-only">Bulgarkom</span>
            </Link>

            <div className="hidden md:flex items-center justify-center space-x-4 lg:space-x-6">
              {navItems.map((item) => (
                <div
                  key={item.name}
                  className="relative whitespace-nowrap"
                  onMouseEnter={() => item.has_dropdown && handleMouseEnter(item.name)}
                  onMouseLeave={handleMouseLeave}
                >
                  {item.has_dropdown ? (
                    <button
                      onClick={() => toggleDropdown(item.name)}
                      className={`text-[12px] font-normal transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3] rounded-sm ${
                        activeDropdown === item.name ? ` ${activeTextColorClass}` : ` ${mainTextColorClass}`
                      }`}
                      aria-expanded={activeDropdown === item.name}
                      aria-haspopup="true"
                      data-dropdown={item.name}
                    >
                      {item.name}
                    </button>
                  ) : (
                    <Link
                      href={item.href || "#"}
                      className={`text-[12px] font-normal transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3] rounded-sm ${mainTextColorClass}`}
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}
            </div>

            <div className="flex items-center gap-5">
              <button
                className={`transition-all duration-300 hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3] rounded-full p-1.5 ${
                  searchOpen
                    ? `text-[#0071e3] ${activeIconBgClass}`
                    : `${searchCartIconClass} hover:bg-[#f5f5f7] dark:hover:bg-[#1d1d1f] active:bg-[#e8e8ed] dark:active:bg-[#333333]`
                }`}
                aria-label="Search"
                onClick={toggleSearch}
                aria-expanded={searchOpen}
              >
                <Image
                  src="/icons/search-icon.svg"
                  width={16}
                  height={16}
                  alt="Search"
                  className="text-[#1D1D1F] dark:text-white"
                />
              </button>
              <button
                className={`transition-all duration-300 hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3] rounded-full p-1.5 ${
                  cartOpen
                    ? `text-[#0071e3] ${activeIconBgClass}`
                    : `${searchCartIconClass} hover:bg-[#f5f5f7] dark:hover:bg-[#1d1d1f] active:bg-[#e8e8ed] dark:active:bg-[#333333]`
                }`}
                aria-label="Shopping Bag"
                onClick={toggleCart}
                aria-expanded={cartOpen}
              >
                <Image
                  src="/icons/cart-icon.svg"
                  width={16}
                  height={18}
                  alt="Shopping Bag"
                  className="text-[#1D1D1F] dark:text-white"
                />
              </button>
              <button
                className={`hidden md:flex text-current transition-all duration-300 hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3] rounded-full p-1.5 ${
                  searchOpen
                    ? `text-[#0071e3] ${activeIconBgClass}`
                    : `${searchCartIconClass} hover:bg-[#f5f5f7] dark:hover:bg-[#1d1d1f] active:bg-[#e8e8ed] dark:active:bg-[#333333]`
                }`}
                aria-label="Search"
                onClick={toggleSearch}
                aria-expanded={searchOpen}
              >
                <Image
                  src="/icons/search-icon.svg"
                  width={16}
                  height={16}
                  alt="Search"
                  className="text-[#1D1D1F] dark:text-white"
                />
              </button>
              <button
                className={`md:hidden text-current p-1.5 transition-all duration-300 rounded-full ${
                  mobileMenuOpen
                    ? "bg-[#e8e8ed] dark:bg-[#333333]"
                    : "hover:bg-[#f5f5f7] dark:hover:bg-[#1d1d1f] active:bg-[#e8e8ed] dark:active:bg-[#333333]"
                }`}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileMenuOpen}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="text-[#1D1D1F] dark:text-white"
                >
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
            </div>
          </div>
        </div>

        {navItems.map(
          (item) =>
            item.has_dropdown && (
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
                <div className="max-w-[980px] mx-auto px-4 sm:px-6 py-8">
                  <div className="grid grid-cols-3 gap-x-12">
                    {Object.entries(getDropdownContent(item.name)).map(([groupTitle, links]) => (
                      <div key={groupTitle}>
                        <h3 className={`text-[12px] font-normal mb-4 ${dropdownHeadingColor}`}>{groupTitle}</h3>
                        <ul className="space-y-[10px]">
                          {links.map((link: NavItem) => (
                            <li
                              key={link.name}
                              className="transform transition-transform duration-200 hover:translate-x-0.5"
                            >
                              <Link
                                href={link.href || "#"}
                                className={`${link.is_main_link_in_dropdown ? "text-[24px] font-semibold" : "text-[17px] font-normal"} leading-tight transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3] rounded-sm ${
                                  dropdownTextColor
                                }`}
                                onClick={() => setActiveDropdown(null)}
                              >
                                {link.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ),
        )}

        <div
          className={`absolute left-0 right-0 w-full z-40 transition-all duration-300 ease-out ${
            searchOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-1 pointer-events-none"
          }`}
          style={{
            backgroundColor: dropdownBgColor,
            transformOrigin: "top center",
            boxShadow: "none",
          }}
          aria-hidden={!searchOpen}
          onMouseEnter={() => clearHoverTimer()}
          onMouseLeave={handleSearchMouseLeave}
          ref={searchRef}
        >
          <div className="max-w-[980px] mx-auto px-4 sm:px-6 py-8">
            <div className="flex items-center mb-8">
              <Image
                src="/icons/search-icon.svg"
                width={18}
                height={18}
                alt="Search"
                className={`${searchCartIconClass} mr-3`}
              />
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Search benext.bg"
                className={`w-full bg-transparent border-none outline-none text-[21px] font-semibold placeholder-[#86868b] ${
                  forceBlack || (forceBlack && customBgColor) ? "text-white" : "text-[#1d1d1f] dark:text-[#f5f5f7]"
                }`}
                aria-label="Search benext.bg"
              />
            </div>
            <div className="mt-8">
              <h3 className="text-[12px] text-[#86868b] font-normal mb-4">Quick Links</h3>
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
          </div>
        </div>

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
          <div className="max-w-[980px] mx-auto px-4 sm:px-6 py-8">
            <h2
              className={`text-[21px] font-semibold mb-4 ${forceBlack || (forceBlack && customBgColor) ? "text-white" : "text-[#1d1d1f] dark:text-[#f5f5f7]"}`}
            >
              Your Bag is empty.
            </h2>
            <p
              className={`text-sm mb-8 ${forceBlack || (forceBlack && customBgColor) ? "text-white" : "text-[#1d1d1f] dark:text-[#f5f5f7]"}`}
            >
              <Link href="/signin" className="text-[#0071e3] hover:underline">
                Sign in
              </Link>{" "}
              to see if you have any saved items.
            </p>
            <ul className="space-y-4">
              <li>
                <Link
                  href="/profile"
                  className={`flex items-center transition-colors ${forceBlack || (forceBlack && customBgColor) ? "text-white hover:text-[#0071e3]" : "text-[#1d1d1f] dark:text-[#f5f5f7] hover:text-[#0071e3] dark:hover:text-[#0071e3]"}`}
                >
                  Моят профил
                </Link>
              </li>
              <li>
                <Link
                  href="/orders"
                  className={`flex items-center transition-colors ${forceBlack || (forceBlack && customBgColor) ? "text-white hover:text-[#0071e3]" : "text-[#1d1d1f] dark:text-[#f5f5f7] hover:text-[#0071e3] dark:hover:text-[#0071e3]"}`}
                >
                  <svg
                    className="w-4 h-4 mr-2 text-[#86868b]"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
                    <path
                      d="M12 7V12L15 15"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  Orders
                </Link>
              </li>
              <li>
                <Link
                  href="/saves"
                  className={`flex items-center transition-colors ${forceBlack || (forceBlack && customBgColor) ? "text-white hover:text-[#0071e3]" : "text-[#1d1d1f] dark:text-[#f5f5f7] hover:text-[#0071e3] dark:hover:text-[#0071e3]"}`}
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
                  Your Saves
                </Link>
              </li>
              <li>
                <Link
                  href="/account"
                  className={`flex items-center transition-colors ${forceBlack || (forceBlack && customBgColor) ? "text-white hover:text-[#0071e3]" : "text-[#1d1d1f] dark:text-[#f5f5f7] hover:text-[#0071e3] dark:hover:text-[#0071e3]"}`}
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
                  Account
                </Link>
              </li>
              <li>
                <Link
                  href="/signin"
                  className={`flex items-center transition-colors ${forceBlack || (forceBlack && customBgColor) ? "text-white hover:text-[#0071e3]" : "text-[#1d1d1f] dark:text-[#f5f5f7] hover:text-[#0071e3] dark:hover:text-[#0071e3]"}`}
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
                  Sign in
                </Link>
              </li>
            </ul>
          </div>
        </div>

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
          <div className="flex justify-end p-4">
            <button
              onClick={() => setMobileSearchOpen(false)}
              className="p-2 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3]"
              aria-label="Close search"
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
          <div className="px-8 py-4">
            <div className="flex items-center mb-10 mt-4 pl-4">
              <Image src="/icons/search-icon.svg" width={32} height={32} alt="Search" className="text-[#86868b] mr-4" />
              <input
                ref={mobileSearchInputRef}
                type="text"
                placeholder="Search"
                className="w-full bg-transparent border-none outline-none text-[31px] font-medium tracking-tight text-[#1d1d1f] dark:text-[#f5f5f7] placeholder-[#999999]"
                aria-label="Search benext.bg"
                autoFocus
              />
            </div>
            <div className="mt-6">
              <h3 className="text-[12px] text-[#86868b] font-normal mb-6">Quick Links</h3>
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
          </div>
        </div>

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
          }}
        >
          <div className="flex justify-end p-4">
            <button
              onClick={() => setMobileCartOpen(false)}
              className="p-2 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3]"
              aria-label="Close cart"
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
          <div className="px-6 py-2">
            <h2 className="text-[22px] font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] mb-2">Your Bag is empty.</h2>
            <p className="text-[15px] text-[#1d1d1f] dark:text-[#f5f5f7] mb-8">
              <Link href="/signin" className="text-[#0071e3] hover:underline" onClick={() => setMobileCartOpen(false)}>
                Sign in
              </Link>{" "}
              to see if you have any saved items
            </p>
            <ul className="space-y-5">
              <li>
                <Link
                  href="/profile"
                  className="flex items-center text-[17px] font-normal text-[#1d1d1f] dark:text-[#f5f5f7]"
                  onClick={() => setMobileCartOpen(false)}
                >
                  Моят профил
                </Link>
              </li>
              <li>
                <Link
                  href="/orders"
                  className="flex items-center text-[17px] font-normal text-[#1d1d1f] dark:text-[#f5f5f7]"
                  onClick={() => setMobileCartOpen(false)}
                >
                  <svg
                    className="w-5 h-5 mr-2 text-[#86868b]"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
                    <path
                      d="M12 7V12L15 15"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  Orders
                </Link>
              </li>
              <li>
                <Link
                  href="/saves"
                  className="flex items-center text-[17px] font-normal text-[#1d1d1f] dark:text-[#f5f5f7]"
                  onClick={() => setMobileCartOpen(false)}
                >
                  <svg
                    className="w-5 h-5 mr-2 text-[#86868b]"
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
                  Your Saves
                </Link>
              </li>
              <li>
                <Link
                  href="/account"
                  className="flex items-center text-[17px] font-normal text-[#1d1d1f] dark:text-[#f5f5f7]"
                  onClick={() => setMobileCartOpen(false)}
                >
                  <svg
                    className="w-5 h-5 mr-2 text-[#86868b]"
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
                  Account
                </Link>
              </li>
              <li>
                <Link
                  href="/signin"
                  className="flex items-center text-[17px] font-normal text-[#1d1d1f] dark:text-[#f5f5f7]"
                  onClick={() => setMobileCartOpen(false)}
                >
                  <svg
                    className="w-5 h-5 mr-2 text-[#86868b]"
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
                  Sign in
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  )
}
