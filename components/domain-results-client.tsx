"use client"

import { useEffect, useState, useRef, useCallback } from "react"
import { useSearchParams } from "next/navigation"
import {
  Check,
  Heart,
  ChevronRight,
  Info,
  ShoppingCart,
  X,
  Loader2,
  Sparkles,
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
} from "lucide-react"
import Link from "next/link"
import { useTheme } from "@/components/theme-provider"
import { useCart } from "@/contexts/cart-context" // Import useCart
import StickyCartBar from "@/components/sticky-cart-bar"

interface DomainResult {
  domain: string
  available: boolean
  price?: number
  currency?: string
  definitive?: boolean
  reason?: string
}

interface BundleInfo {
  tlds: string[]
  price: number
  originalPrice: number
  savePercentage: number
}

interface PaginationInfo {
  currentPage: number
  totalPages: number
  totalTlds: number
  hasMore: boolean
}

interface ApiResponse {
  main: DomainResult
  alternatives: DomainResult[]
  bundle: BundleInfo
  pagination: PaginationInfo
}

interface FilterOptions {
  price: {
    min: number | null
    max: number | null
  }
  characterLength: {
    min: number | null
    max: number | null
  }
}

// Add a new type for history items
interface HistoryItem {
  domain: string
  timestamp: number
}

export default function DomainResultsClient() {
  const searchParams = useSearchParams()
  const domain = searchParams.get("domain") || ""
  const [isLoading, setIsLoading] = useState(true)
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const [isLoadingAiSuggestions, setIsLoadingAiSuggestions] = useState(false)
  const [mainResult, setMainResult] = useState<DomainResult | null>(null)
  const [alternativeDomains, setAlternativeDomains] = useState<DomainResult[]>([])
  const [aiSuggestedDomains, setAiSuggestedDomains] = useState<DomainResult[]>([])
  const [bundleInfo, setBundleInfo] = useState<BundleInfo | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [aiError, setAiError] = useState<string | null>(null)
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const [totalTlds, setTotalTlds] = useState(0)
  const [activeTab, setActiveTab] = useState<"tlds" | "ai">("tlds")
  const { theme } = useTheme()
  const observer = useRef<IntersectionObserver | null>(null)
  const lastDomainElementRef = useRef<HTMLDivElement | null>(null)
  const [favorites, setFavorites] = useState<DomainResult[]>([])
  // Update the activeMainTab type to include "history"
  const [activeMainTab, setActiveMainTab] = useState<"results" | "favorites" | "history">("results")
  // Add state for search history
  const [searchHistory, setSearchHistory] = useState<HistoryItem[]>([])
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState<FilterOptions>({
    price: {
      min: null,
      max: null,
    },
    characterLength: {
      min: null,
      max: null,
    },
  })
  const [pendingFilters, setPendingFilters] = useState<FilterOptions>({
    price: {
      min: null,
      max: null,
    },
    characterLength: {
      min: null,
      max: null,
    },
  })
  const [filteredAlternativeDomains, setFilteredAlternativeDomains] = useState<DomainResult[]>([])
  const [filteredAiSuggestedDomains, setFilteredAiSuggestedDomains] = useState<DomainResult[]>([])
  const [filteredFavorites, setFilteredFavorites] = useState<DomainResult[]>([])

  const { addItem } = useCart() // Get addItem from useCart

  // State for exchange rate
  const [usdToBgnRate, setUsdToBgnRate] = useState<number | null>(null)
  const [isRateLoading, setIsRateLoading] = useState(true)
  const [rateError, setRateError] = useState<string | null>(null)

  // Fetch exchange rate on component mount
  useEffect(() => {
    const fetchExchangeRate = async () => {
      setIsRateLoading(true)
      setRateError(null)
      try {
        const response = await fetch("/api/exchange-rate")
        if (!response.ok) {
          throw new Error("Failed to fetch exchange rate from API")
        }
        const data = await response.json()
        setUsdToBgnRate(data.usdToBgnRate)
      } catch (err) {
        console.error("Error fetching exchange rate:", err)
        setRateError("Не може да се зареди обменният курс.")
      } finally {
        setIsRateLoading(false)
      }
    }
    fetchExchangeRate()
  }, [])

  // Format price with currency symbol and two decimal places
  const formatPrice = (price?: number, currency = "USD") => {
    if (price === undefined) return ""

    // Convert price from millionths to dollars (GoDaddy API returns prices in millionths)
    const priceInDollars = price / 1000000

    let displayPrice = priceInDollars
    let displayCurrencySymbol = currency

    if (currency === "USD" && usdToBgnRate !== null) {
      displayPrice = priceInDollars * usdToBgnRate
      displayCurrencySymbol = "лв." // Bulgarian Lev symbol
    }

    // Format the price to always show two decimal places
    const formattedPrice = displayPrice.toFixed(2)

    // Handle different currency positions (most currencies are prefix, but some are suffix)
    const prefixCurrencies = ["$", "£", "€", "¥", "₹", "₽", "₩", "₿", "лв."] // Added "лв."

    if (prefixCurrencies.includes(displayCurrencySymbol)) {
      return `${displayCurrencySymbol}${formattedPrice}`
    } else {
      return `${formattedPrice} ${displayCurrencySymbol}`
    }
  }

  // Get price in dollars from millionths
  const getPriceInDollars = (price?: number): number => {
    if (price === undefined) return 0
    return price / 1000000
  }

  // Toggle a domain as favorite
  const toggleFavorite = (domain: DomainResult) => {
    setFavorites((prevFavorites) => {
      // Check if domain is already in favorites
      const existingIndex = prevFavorites.findIndex((fav) => fav.domain === domain.domain)

      if (existingIndex >= 0) {
        // Remove from favorites if already exists
        return prevFavorites.filter((_, index) => index !== existingIndex)
      } else {
        // Add to favorites if doesn't exist
        return [...prevFavorites, domain]
      }
    })
  }

  // Check if a domain is in favorites
  const isFavorite = (domain: string) => {
    return favorites.some((fav) => fav.domain === domain)
  }

  // Apply filters to domains
  const applyFiltersDomains = useCallback(
    (domains: DomainResult[]): DomainResult[] => {
      return domains.filter((domain) => {
        // Skip domains that are not available or don't have a price
        if (!domain.available || domain.price === undefined) {
          return true // Keep unavailable domains in the list
        }

        const domainPrice = getPriceInDollars(domain.price)
        const domainNameLength = getDomainParts(domain.domain).name.length

        // Apply price filter
        if (filters.price.min !== null && domainPrice < filters.price.min) {
          return false
        }
        if (filters.price.max !== null && domainPrice > filters.price.max) {
          return false
        }

        // Apply character length filter
        if (filters.characterLength.min !== null && domainNameLength < filters.characterLength.min) {
          return false
        }
        if (filters.characterLength.max !== null && domainNameLength > filters.characterLength.max) {
          return false
        }

        return true
      })
    },
    [filters],
  )

  // Update filtered domains when filters or domains change
  useEffect(() => {
    setFilteredAlternativeDomains(applyFiltersDomains(alternativeDomains))
    setFilteredAiSuggestedDomains(applyFiltersDomains(aiSuggestedDomains))
    setFilteredFavorites(applyFiltersDomains(favorites))
  }, [filters, alternativeDomains, aiSuggestedDomains, favorites, applyFiltersDomains])

  // Handle filter change
  const handleFilterChange = (filterType: "price" | "characterLength", boundType: "min" | "max", value: string) => {
    const numValue = value === "" ? null : Number(value)

    setPendingFilters((prev) => ({
      ...prev,
      [filterType]: {
        ...prev[filterType],
        [boundType]: numValue,
      },
    }))
  }

  // Apply pending filters
  const applyFilters = () => {
    setFilters(pendingFilters)
  }

  // Reset filters
  const resetFilters = () => {
    const emptyFilters = {
      price: {
        min: null,
        max: null,
      },
      characterLength: {
        min: null,
        max: null,
      },
    }
    setFilters(emptyFilters)
    setPendingFilters(emptyFilters)
  }

  // Load favorites from localStorage on component mount
  useEffect(() => {
    const savedFavorites = localStorage.getItem("domainFavorites")
    if (savedFavorites) {
      try {
        setFavorites(JSON.parse(savedFavorites))
      } catch (e) {
        console.error("Error loading favorites from localStorage", e)
      }
    }
  }, [])

  // Save favorites to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("domainFavorites", JSON.stringify(favorites))
  }, [favorites])

  // Load search history from localStorage on component mount
  useEffect(() => {
    const savedHistory = localStorage.getItem("domainSearchHistory")
    if (savedHistory) {
      try {
        setSearchHistory(JSON.parse(savedHistory))
      } catch (e) {
        console.error("Error loading search history from localStorage", e)
      }
    }
  }, [])

  // Save search history to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("domainSearchHistory", JSON.stringify(searchHistory))
  }, [searchHistory])

  const loadDomains = async (pageNum: number, isInitialLoad = false) => {
    if (!domain) return

    if (isInitialLoad) {
      setIsLoading(true)
    } else {
      setIsLoadingMore(true)
    }

    setError(null)

    try {
      // Call our API route to check domain availability
      const response = await fetch(`/api/check-domain?domain=${encodeURIComponent(domain)}&page=${pageNum}&limit=10`)

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`)
      }

      const data: ApiResponse = await response.json()
      console.log("API response:", data)

      if (isInitialLoad) {
        // Set the main domain result
        setMainResult(data.main)
        // Set bundle info
        setBundleInfo(data.bundle)
        // Set alternative domains
        setAlternativeDomains(data.alternatives)

        // Load AI suggestions on initial load
        loadAiSuggestions(data.main.domain)

        // Add current search to history if it's not already the most recent
        if (isInitialLoad && domain) {
          setSearchHistory((prevHistory) => {
            // Check if this domain is already the most recent in history
            if (prevHistory.length > 0 && prevHistory[0].domain === domain) {
              // Update the timestamp of the existing entry
              return [{ domain, timestamp: Date.now() }, ...prevHistory.slice(1)]
            }

            // Add new entry, limiting to 20 items
            return [
              { domain, timestamp: Date.now() },
              ...prevHistory.filter((item) => item.domain !== domain).slice(0, 19),
            ]
          })
        }
      } else {
        // Append new alternatives to existing ones
        setAlternativeDomains((prev) => [...prev, ...data.alternatives])
      }

      // Update pagination info
      setHasMore(data.pagination.hasMore)
      setTotalTlds(data.pagination.totalTlds)
    } catch (error) {
      console.error("Error checking domain:", error)
      setError("В момента не можахме да проверим този домейн. Моля, опитайте отново по-късно.")
    } finally {
      setIsLoading(false)
      setIsLoadingMore(false)
    }
  }

  // Load AI-suggested similar domains
  const loadAiSuggestions = async (domainName: string) => {
    setIsLoadingAiSuggestions(true)
    setAiError(null)

    try {
      const response = await fetch("/api/ai-similar-domains", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ domain: domainName }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate similar domain suggestions")
      }

      if (data.suggestions && Array.isArray(data.suggestions)) {
        setAiSuggestedDomains(data.suggestions)
      } else {
        throw new Error("Invalid response format from AI service")
      }
    } catch (error) {
      console.error("Error generating similar domain suggestions:", error)
      setAiError(error instanceof Error ? error.message : "Failed to generate similar domain suggestions.")
    } finally {
      setIsLoadingAiSuggestions(false)
    }
  }

  // Setup intersection observer for infinite scrolling
  const lastDomainRef = useCallback(
    (node: HTMLDivElement) => {
      if (isLoadingMore) return

      if (observer.current) observer.current.disconnect()

      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          setPage((prevPage) => prevPage + 1)
        }
      })

      if (node) {
        observer.current.observe(node)
        lastDomainElementRef.current = node
      }
    },
    [isLoadingMore, hasMore],
  )

  useEffect(() => {
    // Initial load
    loadDomains(1, true)
  }, [domain])

  useEffect(() => {
    // Load more when page changes (except for initial page)
    if (page > 1) {
      loadDomains(page)
    }
  }, [page])

  const isDarkMode = theme === "dark"

  // Extract domain parts for display
  const getDomainParts = (domainString: string) => {
    const parts = domainString.split(".")
    const tld = parts.length > 1 ? parts.pop() || "" : ""
    const name = parts.join(".")
    return { name, tld }
  }

  // Sanitize domain input for display
  const sanitizeDomain = (input: string): string => {
    return input.replace(/[^a-zA-Z0-9.-]/g, "")
  }

  // Update the showFilters toggle to initialize pendingFilters
  const toggleFilters = () => {
    if (!showFilters) {
      // When opening filters, initialize pending filters with current filters
      setPendingFilters({ ...filters })
    }
    setShowFilters(!showFilters)
  }

  // Add a function to format the date
  const formatDate = (timestamp: number): string => {
    const date = new Date(timestamp)
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "numeric",
    }).format(date)
  }

  // Add a function to clear history
  const clearHistory = () => {
    setSearchHistory([])
  }

  // Add a function to remove a single history item
  const removeHistoryItem = (domain: string) => {
    setSearchHistory((prevHistory) => prevHistory.filter((item) => item.domain !== domain))
  }

  // Add a function to search a domain from history
  const searchFromHistory = (domain: string) => {
    window.location.href = `/domain-results?domain=${encodeURIComponent(domain)}`
  }

  // Function to handle adding a domain to the cart
  const handleAddToCart = (domainItem: DomainResult) => {
    if (domainItem.available && domainItem.price !== undefined) {
      addItem({
        id: domainItem.domain, // Use domain name as ID
        name: domainItem.domain,
        price: formatPrice(domainItem.price, domainItem.currency), // Formatted price string
        currency: domainItem.currency || "USD", // Ensure currency is passed
        image_url: "/images/domain-icon.webp", // Use the new domain icon
      })
    }
  }

  return (
    <div className="max-w-[1024px] mx-auto px-4 py-12">
      {/* Search header */}
      <div className="mb-12">
        <h1 className="text-4xl font-semibold mb-2">Резултати от търсене на домейни</h1>
        <p className="text-[#86868b] text-lg">
          Показване на резултати за <span className="text-[#0071e3] font-medium">{sanitizeDomain(domain)}</span>
        </p>
      </div>
      {/* Main tabs for Results and Favorites */}
      <div className="mb-8">
        <div className="flex border-b border-[#d2d2d7] dark:border-[#333333]">
          <button
            onClick={() => setActiveMainTab("results")}
            className={`py-3 px-6 text-lg font-medium transition-colors relative ${
              activeMainTab === "results"
                ? "text-[#0071e3]"
                : isDarkMode
                  ? "text-[#86868b] hover:text-white"
                  : "text-[#86868b] hover:text-[#1d1d1f]"
            }`}
          >
            Резултати от търсене
            {activeMainTab === "results" && (
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#0071e3]"></span>
            )}
          </button>
          <button
            onClick={() => setActiveMainTab("favorites")}
            className={`py-3 px-6 text-lg font-medium transition-colors relative flex items-center ${
              activeMainTab === "favorites"
                ? "text-[#0071e3]"
                : isDarkMode
                  ? "text-[#86868b] hover:text-white"
                  : "text-[#86868b] hover:text-[#1d1d1f]"
            }`}
          >
            <Heart className="w-4 h-4 mr-2" />
            Любими {favorites.length > 0 && `(${favorites.length})`}
            {activeMainTab === "favorites" && (
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#0071e3]"></span>
            )}
          </button>
          <button
            onClick={() => setActiveMainTab("history")}
            className={`py-3 px-6 text-lg font-medium transition-colors relative flex items-center ${
              activeMainTab === "history"
                ? "text-[#0071e3]"
                : isDarkMode
                  ? "text-[#86868b] hover:text-white"
                  : "text-[#86868b] hover:text-[#1d1d1f]"
            }`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-4 h-4 mr-2"
            >
              <path d="M12 8v4l3 3"></path>
              <path d="M3.05 11a9 9 0 1 1 .5 4"></path>
              <path d="M3 16V8h8"></path>
            </svg>
            История {searchHistory.length > 0 && `(${searchHistory.length})`}
            {activeMainTab === "history" && (
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#0071e3]"></span>
            )}
          </button>
        </div>
      </div>

      {/* Filter section */}
      <div className={`mb-8 rounded-2xl overflow-hidden ${isDarkMode ? "bg-[#1c1c1e]" : "bg-[#f5f5f7]"}`}>
        <div className="p-4">
          <button onClick={toggleFilters} className="flex items-center justify-between w-full">
            <div className="flex items-center">
              <SlidersHorizontal className="w-5 h-5 mr-2" />
              <span className="font-medium">Филтри</span>
            </div>
            {showFilters ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </button>

          {showFilters && (
            <div className="mt-4 space-y-6">
              {/* Price filter */}
              <div>
                <h3 className="text-sm font-medium mb-2">Цена на домейн</h3>
                <div className="flex items-center space-x-4">
                  <div className="flex-1">
                    <label className="text-xs text-[#86868b] mb-1 block">Минимална цена ($)</label>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={pendingFilters.price.min === null ? "" : pendingFilters.price.min}
                      onChange={(e) => handleFilterChange("price", "min", e.target.value)}
                      className={`w-full p-2 rounded-md ${
                        isDarkMode
                          ? "bg-[#2c2c2e] text-white border-[#3d3d3f]"
                          : "bg-white text-[#1d1d1f] border-[#d2d2d7]"
                      } border`}
                      placeholder="Min"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="text-xs text-[#86868b] mb-1 block">Максимална цена ($)</label>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={pendingFilters.price.max === null ? "" : pendingFilters.price.max}
                      onChange={(e) => handleFilterChange("price", "max", e.target.value)}
                      className={`w-full p-2 rounded-md ${
                        isDarkMode
                          ? "bg-[#2c2c2e] text-white border-[#3d3d3f]"
                          : "bg-white text-[#1d1d1f] border-[#d2d2d7]"
                      } border`}
                      placeholder="Max"
                    />
                  </div>
                </div>
              </div>

              {/* Character length filter */}
              <div>
                <h3 className="text-sm font-medium mb-2">Дължина на символите</h3>
                <div className="flex items-center space-x-4">
                  <div className="flex-1">
                    <label className="text-xs text-[#86868b] mb-1 block">Минимална дължина</label>
                    <input
                      type="number"
                      min="1"
                      step="1"
                      value={pendingFilters.characterLength.min === null ? "" : pendingFilters.characterLength.min}
                      onChange={(e) => handleFilterChange("characterLength", "min", e.target.value)}
                      className={`w-full p-2 rounded-md ${
                        isDarkMode
                          ? "bg-[#2c2c2e] text-white border-[#3d3d3f]"
                          : "bg-white text-[#1d1d1f] border-[#d2d2d7]"
                      } border`}
                      placeholder="Min"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="text-xs text-[#86868b] mb-1 block">Максимална дължина</label>
                    <input
                      type="number"
                      min="1"
                      step="1"
                      value={pendingFilters.characterLength.max === null ? "" : pendingFilters.characterLength.max}
                      onChange={(e) => handleFilterChange("characterLength", "max", e.target.value)}
                      className={`w-full p-2 rounded-md ${
                        isDarkMode
                          ? "bg-[#2c2c2e] text-white border-[#3d3d3f]"
                          : "bg-white text-[#1d1d1f] border-[#d2d2d7]"
                      } border`}
                      placeholder="Max"
                    />
                  </div>
                </div>
              </div>

              {/* Filter actions */}
              <div className="flex justify-end space-x-4">
                <button
                  onClick={resetFilters}
                  className={`px-4 py-2 rounded-full text-sm ${
                    isDarkMode ? "bg-[#2c2c2e] text-white" : "bg-white text-[#1d1d1f] border border-[#d2d2d7]"
                  }`}
                >
                  Нулиране на филтрите
                </button>
                <button
                  onClick={applyFilters}
                  className="px-4 py-2 rounded-full text-sm bg-[#0071e3] text-white hover:bg-[#0077ed] transition-colors"
                >
                  Прилагане на филтри
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {activeMainTab === "history" ? (
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-semibold">История</h2>
            {searchHistory.length > 0 && (
              <button
                onClick={clearHistory}
                className={`px-4 py-2 rounded-full text-sm ${
                  isDarkMode ? "bg-[#2c2c2e] text-white" : "bg-[#f5f5f7] text-[#1d1d1f]"
                } hover:opacity-80 transition-opacity`}
              >
                Изчистване на историята
              </button>
            )}
          </div>

          {searchHistory.length === 0 ? (
            <div className={`p-6 rounded-2xl ${isDarkMode ? "bg-[#1c1c1e]" : "bg-[#f5f5f7]"}`}>
              <p className="text-center text-[#86868b]">Вашата история на търсене е празна.</p>
              <p className="text-center mt-2">
                <Link href="/" className="text-[#0071e3] hover:underline">
                  Започнете да търсите домейни
                </Link>
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {searchHistory.map((item, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-xl flex justify-between items-center ${
                    isDarkMode ? "bg-[#1c1c1e]" : "bg-[#f5f5f7]"
                  } transition-all hover:shadow-md`}
                >
                  <div className="flex items-center">
                    <div className="mr-4">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                          isDarkMode ? "bg-[#2c2c2e]" : "bg-white shadow-sm"
                        }`}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="w-5 h-5 text-[#86868b]"
                        >
                          <path d="M12 8v4l3 3"></path>
                          <path d="M3.05 11a9 9 0 1 1 .5 4"></path>
                          <path d="M3 16V8h8"></path>
                        </svg>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-medium">{item.domain}</h3>
                      <p className="text-[#86868b] text-xs">Searched on {formatDate(item.timestamp)}</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <button
                      onClick={() => removeHistoryItem(item.domain)}
                      className={`p-2 rounded-full transition-all duration-300 ${
                        isDarkMode ? "hover:bg-[#2c2c2e] active:bg-[#3a3a3c]" : "hover:bg-[#e8e8ed] active:bg-[#dedee3]"
                      }`}
                      aria-label="Remove from history"
                    >
                      <X className="w-4 h-4 text-[#86868b]" />
                    </button>
                    <button
                      onClick={() => searchFromHistory(item.domain)}
                      className="bg-[#0071e3] text-white rounded-full px-4 py-2 text-sm font-medium hover:bg-[#0077ed] transition-colors"
                    >
                      Търсене отново
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : activeMainTab === "favorites" ? (
        // Favorites tab content
        <div>
          <h2 className="text-2xl font-semibold mb-6">Вашите любими домейни</h2>

          {favorites.length === 0 ? (
            <div className={`p-6 rounded-2xl ${isDarkMode ? "bg-[#1c1c1e]" : "bg-[#f5f5f7]"}`}>
              <p className="text-center text-[#86868b]">Все още не сте добавили домейни към любимите си.</p>
              <p className="text-center mt-2">
                <button onClick={() => setActiveMainTab("results")} className="text-[#0071e3] hover:underline">
                  Разгледайте резултатите от търсенето
                </button>{" "}
                и щракнете върху иконата на сърцето, за да добавите домейни към любимите си.
              </p>
            </div>
          ) : filteredFavorites.length === 0 ? (
            <div className={`p-6 rounded-2xl ${isDarkMode ? "bg-[#1c1c1e]" : "bg-[#f5f5f7]"}`}>
              <p className="text-center text-[#86868b]">Няма любими, които да отговарят на текущите ви филтри.</p>
              <p className="text-center mt-2">
                <button onClick={resetFilters} className="text-[#0071e3] hover:underline">
                  Нулиране на филтрите
                </button>{" "}
                за да видите всичките си любими.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredFavorites.map((favorite, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-xl flex justify-between items-center ${
                    isDarkMode ? "bg-[#1c1c1e]" : "bg-[#f5f5f7]"
                  } transition-all hover:shadow-md`}
                >
                  <div className="flex items-center">
                    <div className="mr-4">
                      {favorite.available ? (
                        <div className="w-6 h-6 rounded-full bg-[#34c759] flex items-center justify-center shadow-sm">
                          <Check className="w-4 h-4 text-white" />
                        </div>
                      ) : (
                        <div className="w-6 h-6 rounded-full bg-[#ff453a] flex items-center justify-center shadow-sm">
                          <X className="w-4 h-4 text-white" />
                        </div>
                      )}
                    </div>
                    <div>
                      <h3 className="text-lg font-medium">
                        <span>{getDomainParts(favorite.domain).name}</span>
                        <span className="text-[#0071e3]">.{getDomainParts(favorite.domain).tld}</span>
                      </h3>
                      <div className="flex items-center text-[#86868b] text-xs mt-1">
                        <span className="mr-4">Дължина: {getDomainParts(favorite.domain).name.length} chars</span>
                        {favorite.price && <span>Цена: {formatPrice(favorite.price, favorite.currency)}</span>}
                      </div>
                      {favorite.reason && <p className="text-[#86868b] text-sm">{favorite.reason}</p>}
                      {!favorite.available && <p className="text-[#ff453a] text-xs mt-1">Не е наличен</p>}
                    </div>
                  </div>
                  <div className="flex items-center">
                    <button
                      onClick={() => toggleFavorite(favorite)}
                      className={`p-2 rounded-full transition-all duration-300 ${
                        isDarkMode ? "hover:bg-[#2c2c2e] active:bg-[#3a3a3c]" : "hover:bg-[#e8e8ed] active:bg-[#dedee3]"
                      }`}
                    >
                      <Heart
                        className={`w-4 h-4 transition-all duration-300 ${
                          isFavorite(favorite.domain) ? "text-[#ff453a] fill-[#ff453a]" : "text-[#86868b]"
                        }`}
                      />
                    </button>

                    {favorite.available && favorite.price && (
                      <>
                        <div className="mr-6 text-right">
                          <div className="text-lg font-semibold">{formatPrice(favorite.price, favorite.currency)}</div>
                          <div className="text-[#86868b] text-xs">за първа година</div>
                        </div>
                        <button
                          onClick={() => handleAddToCart(favorite)} // Add to cart handler
                          className="bg-[#0071e3] text-white rounded-full w-10 h-10 flex items-center justify-center hover:bg-[#0077ed] active:bg-[#0068d1] transition-all duration-300 shadow-sm"
                        >
                          <ShoppingCart className="w-5 h-5" />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <>
          {isLoading || isRateLoading ? (
            <div className="flex justify-center items-center py-20">
              <Loader2 className="w-8 h-8 text-[#0071e3] animate-spin" />
              <span className="ml-3">{isRateLoading ? "Зареждане на обменен курс..." : "Зареждане на домейни..."}</span>
            </div>
          ) : error || rateError ? (
            <div className={`p-6 rounded-2xl ${isDarkMode ? "bg-[#1c1c1e]" : "bg-[#f5f5f7]"}`}>
              <div className="flex items-center text-[#ff453a]">
                <X className="w-5 h-5 mr-2" />
                <p>{error || rateError}</p>
              </div>
              <div className="mt-4">
                <Link href="/" className="text-[#0071e3] hover:underline flex items-center w-fit">
                  Опитайте друго търсене <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            </div>
          ) : (
            <>
              {/* Main result */}
              {mainResult && (
                <div className={`mb-8 rounded-2xl overflow-hidden ${isDarkMode ? "bg-[#1c1c1e]" : "bg-[#f5f5f7]"}`}>
                  <div className="p-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="flex items-center mb-2">
                          <span
                            className={`inline-block px-3 py-1 text-xs font-medium rounded-full ${
                              isDarkMode ? "bg-[#2c2c2e] text-white" : "bg-[#e8e8ed] text-[#1d1d1f]"
                            }`}
                          >
                            ТОЧНО СЪВПАДЕНИЕ
                          </span>
                        </div>
                        <h2 className="text-3xl font-semibold mb-2">
                          {mainResult.domain.includes(".") ? (
                            <>
                              <span className="text-[#1d1d1f] dark:text-white">
                                {getDomainParts(mainResult.domain).name}
                              </span>
                              <span className="text-[#0071e3]">.{getDomainParts(mainResult.domain).tld}</span>
                            </>
                          ) : (
                            <span className="text-[#1d1d1f] dark:text-white">{mainResult.domain}</span>
                          )}
                        </h2>
                        <div className="flex items-center text-[#86868b] text-xs mt-1 mb-2">
                          <span className="mr-4">Дължина: {getDomainParts(mainResult.domain).name.length} chars</span>
                        </div>
                        {mainResult.available ? (
                          <div className="flex items-center text-[#34c759] mb-4">
                            <Check className="w-5 h-5 mr-2" />
                            <span>Наличен</span>
                          </div>
                        ) : (
                          <div className="text-[#ff453a] mb-4 flex items-center">
                            <X className="w-5 h-5 mr-2" />
                            <span>Този домейн вече е зает</span>
                          </div>
                        )}
                        {mainResult.available && mainResult.price && (
                          <div className="mb-4">
                            <span className="text-[#86868b] line-through mr-2">{formatPrice(21990000, "USD")}</span>
                            <span className="text-2xl font-semibold">
                              {formatPrice(mainResult.price, mainResult.currency)}
                            </span>
                            <span className="text-[#86868b] text-sm ml-2">за първа година</span>
                          </div>
                        )}
                        {mainResult.available && (
                          <p className="text-[#86868b] text-sm mb-4">
                            с тригодишна регистрация (33% спестяване)
                            <br />
                            Плащате {formatPrice(43990000, "USD")} днес
                          </p>
                        )}
                      </div>
                      <button
                        onClick={() => mainResult && toggleFavorite(mainResult)}
                        className={`p-2 rounded-full transition-all duration-300 ${
                          isDarkMode
                            ? "hover:bg-[#2c2c2e] active:bg-[#3a3a3c]"
                            : "hover:bg-[#e8e8ed] active:bg-[#dedee3]"
                        }`}
                      >
                        <Heart
                          className={`w-5 h-5 transition-all duration-300 ${
                            mainResult && isFavorite(mainResult.domain)
                              ? "text-[#ff453a] fill-[#ff453a]"
                              : "text-[#86868b]"
                          }`}
                        />
                      </button>
                    </div>
                    {mainResult.available && (
                      <div className="mt-4">
                        <button
                          onClick={() => handleAddToCart(mainResult)} // Add to cart handler
                          className="bg-[#0071e3] text-white rounded-full px-6 py-3 text-sm font-medium hover:bg-[#0077ed] transition-colors duration-200"
                        >
                          Направете го ваш
                        </button>
                      </div>
                    )}
                    {mainResult.available && (
                      <div className="mt-4 flex items-center text-[#86868b] text-sm">
                        <Info className="w-4 h-4 mr-2" />
                        <span>
                          Защо е страхотен: Използва разширението .{getDomainParts(mainResult.domain).tld} разширение.
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* AI Suggestion Banner - show if coming from AI mode */}
              {searchParams.get("aiSuggested") === "true" && (
                <div className={`mb-8 rounded-2xl overflow-hidden ${isDarkMode ? "bg-[#1c1c1e]" : "bg-[#f5f5f7]"}`}>
                  <div className="p-6">
                    <div className="flex items-center mb-4">
                      <Sparkles className="w-5 h-5 text-[#0071e3] mr-2" />
                      <span className="text-lg font-medium">Предложен от AI домейн</span>
                    </div>
                    <p className="text-[#86868b]">
                      Този домейн е предложен от нашия AI въз основа на описанието на вашия бизнес. Той е проверен за
                      наличност и е готов за регистрация.
                    </p>
                    <div className="mt-4">
                      <Link href="/" className="text-[#0071e3] hover:underline flex items-center w-fit">
                        Опитайте друго AI предложение <ChevronRight className="w-4 h-4 ml-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}

              {/* Bundle offer */}
              {mainResult && mainResult.available && bundleInfo && (
                <div className={`mb-8 rounded-2xl overflow-hidden ${isDarkMode ? "bg-[#1c1c1e]" : "bg-[#f5f5f7]"}`}>
                  <div className="p-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="flex items-center mb-2">
                          <span
                            className={`inline-block px-3 py-1 text-xs font-medium rounded-full ${
                              isDarkMode ? "bg-[#2c2c2e] text-[#34c759]" : "bg-[#e8e8ed] text-[#34c759]"
                            }`}
                          >
                            ПАКЕТ И СПЕСТЯВАНЕ {bundleInfo.savePercentage}%
                          </span>
                        </div>
                        <h2 className="text-2xl font-semibold mb-4 flex flex-wrap items-center">
                          <span className="mr-2">
                            {getDomainParts(mainResult.domain).name}
                            <span className="text-[#0071e3]">.{getDomainParts(mainResult.domain).tld}</span>
                          </span>
                          {bundleInfo.tlds.map((tld, index) => (
                            <span key={tld}>
                              <span className="text-[#0071e3] mx-1">+</span>
                              <span className="mx-1 bg-[#0071e3] text-white px-2 py-1 rounded-md text-sm">.{tld}</span>
                            </span>
                          ))}
                        </h2>
                        <div className="mb-4">
                          <span className="text-[#86868b] line-through mr-2">
                            {formatPrice(bundleInfo.originalPrice, "USD")}
                          </span>
                          <span className="text-2xl font-semibold">{formatPrice(bundleInfo.price, "USD")}</span>
                          <span className="text-[#86868b] text-sm ml-2">за първа година</span>
                        </div>
                      </div>
                      <button
                        onClick={() =>
                          bundleInfo &&
                          toggleFavorite({
                            domain: mainResult.domain,
                            available: true,
                            price: bundleInfo.price,
                            currency: "USD",
                          })
                        }
                        className={`p-2 rounded-full ${
                          isDarkMode ? "hover:bg-[#2c2c2e]" : "hover:bg-[#e8e8ed]"
                        } transition-colors`}
                      >
                        <Heart
                          className={`w-5 h-5 ${isFavorite(mainResult.domain) ? "text-[#ff453a] fill-[#ff453a]" : "text-[#86868b]"}`}
                        />
                      </button>
                    </div>
                    <div className="mt-4">
                      <button
                        onClick={() => {
                          // Add main domain and all bundle domains to cart
                          const baseName = getDomainParts(mainResult.domain).name
                          const mainTld = getDomainParts(mainResult.domain).tld

                          // Add main domain
                          addItem({
                            id: mainResult.domain,
                            name: mainResult.domain,
                            price: formatPrice(mainResult.price, mainResult.currency),
                            currency: mainResult.currency || "USD",
                            image_url: "/images/domain-icon.webp",
                          })

                          // Add bundle domains
                          bundleInfo.tlds.forEach((tld) => {
                            const bundleDomain = `${baseName}.${tld}`
                            addItem({
                              id: bundleDomain,
                              name: bundleDomain,
                              price: formatPrice(mainResult.price, "USD"), // Use same price for simplicity
                              currency: "USD",
                              image_url: "/images/domain-icon.webp",
                            })
                          })
                        }}
                        className="bg-[#0071e3] text-white rounded-full px-6 py-3 text-sm font-medium hover:bg-[#0077ed] transition-colors duration-200"
                      >
                        Направете го ваш
                      </button>
                    </div>
                    <div className="mt-4 flex items-center text-[#86868b] text-sm">
                      <Info className="w-4 h-4 mr-2" />
                      <span>
                        Защо е страхотен: Защитете бизнеса си от имитатори, като регистрирате тези популярни окончания:
                        {bundleInfo.tlds.map((tld) => tld.toUpperCase()).join(", ")}.
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Tabs for Alternative Domains and AI Suggestions */}
              <div className="mt-12">
                <div className="flex border-b border-[#d2d2d7] dark:border-[#333333] mb-6">
                  <button
                    onClick={() => setActiveTab("tlds")}
                    className={`py-3 px-6 text-lg font-medium transition-colors relative ${
                      activeTab === "tlds"
                        ? "text-[#0071e3]"
                        : isDarkMode
                          ? "text-[#86868b] hover:text-white"
                          : "text-[#86868b] hover:text-[#1d1d1f]"
                    }`}
                  >
                    Още опции от TLDs
                    {activeTab === "tlds" && (
                      <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#0071e3]"></span>
                    )}
                  </button>
                  <button
                    onClick={() => setActiveTab("ai")}
                    className={`py-3 px-6 text-lg font-medium transition-colors relative flex items-center ${
                      activeTab === "ai"
                        ? "text-[#0071e3]"
                        : isDarkMode
                          ? "text-[#86868b] hover:text-white"
                          : "text-[#86868b] hover:text-[#1d1d1f]"
                    }`}
                  >
                    <Sparkles className="w-4 h-4 mr-2" />
                    Генерирани от AI предложения
                    {activeTab === "ai" && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#0071e3]"></span>}
                  </button>
                </div>

                {/* TLDs Tab Content */}
                {activeTab === "tlds" && (
                  <div>
                    <h2 className="text-2xl font-semibold mb-6">
                      Още опции от TLDs
                      {totalTlds > 0 && (
                        <span className="text-[#86868b] text-sm ml-2">
                          (Показване на {filteredAlternativeDomains.length} от {totalTlds} TLDs)
                        </span>
                      )}
                    </h2>

                    {filteredAlternativeDomains.length === 0 && alternativeDomains.length > 0 ? (
                      <div className={`p-6 rounded-2xl ${isDarkMode ? "bg-[#1c1c1e]" : "bg-[#f5f5f7]"}`}>
                        <p className="text-center text-[#86868b]">
                          Няма домейни, които да отговарят на текущите ви филтри.
                        </p>
                        <p className="text-center mt-2">
                          <button onClick={resetFilters} className="text-[#0071e3] hover:underline">
                            Нулиране на филтрите
                          </button>{" "}
                          за да видите всички налични домейни.
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {filteredAlternativeDomains.map((alt, index) => (
                          <div
                            key={index}
                            ref={index === filteredAlternativeDomains.length - 1 ? lastDomainRef : null}
                            className={`p-4 rounded-xl flex justify-between items-center ${
                              isDarkMode ? "bg-[#1c1c1e]" : "bg-[#f5f5f7]"
                            } transition-all hover:shadow-md`}
                          >
                            <div className="flex items-center">
                              <div className="mr-4">
                                {alt.available ? (
                                  <div className="w-6 h-6 rounded-full bg-[#34c759] flex items-center justify-center shadow-sm">
                                    <Check className="w-4 h-4 text-white" />
                                  </div>
                                ) : (
                                  <div className="w-6 h-6 rounded-full bg-[#ff453a] flex items-center justify-center shadow-sm">
                                    <X className="w-4 h-4 text-white" />
                                  </div>
                                )}
                              </div>
                              <div>
                                <h3 className="text-lg font-medium">
                                  <span>{getDomainParts(alt.domain).name}</span>
                                  <span className="text-[#0071e3]">.{getDomainParts(alt.domain).tld}</span>
                                </h3>
                                <div className="flex items-center text-[#86868b] text-xs mt-1">
                                  <span className="mr-4">Дължина: {getDomainParts(alt.domain).name.length} chars</span>
                                  {alt.price && <span>Цена: {formatPrice(alt.price, alt.currency)}</span>}
                                </div>
                                {!alt.available && <p className="text-[#86868b] text-sm">Не е наличен</p>}
                              </div>
                            </div>
                            <div className="flex items-center">
                              <button
                                onClick={() => toggleFavorite(alt)}
                                className={`p-2 rounded-full transition-all duration-300 ${
                                  isDarkMode
                                    ? "hover:bg-[#2c2c2e] active:bg-[#3a3a3c]"
                                    : "hover:bg-[#e8e8ed] active:bg-[#dedee3]"
                                }`}
                              >
                                <Heart
                                  className={`w-4 h-4 transition-all duration-300 ${
                                    isFavorite(alt.domain) ? "text-[#ff453a] fill-[#ff453a]" : "text-[#86868b]"
                                  }`}
                                />
                              </button>
                              {alt.available && alt.price && (
                                <>
                                  <div className="mr-6 text-right">
                                    <div className="text-lg font-semibold">{formatPrice(alt.price, alt.currency)}</div>
                                    <div className="text-[#86868b] text-xs">за първа година</div>
                                  </div>
                                  <button
                                    onClick={() => handleAddToCart(alt)} // Add to cart handler
                                    className="bg-[#0071e3] text-white rounded-full w-10 h-10 flex items-center justify-center hover:bg-[#0077ed] active:bg-[#0068d1] transition-all duration-300 shadow-sm"
                                  >
                                    <ShoppingCart className="w-5 h-5" />
                                  </button>
                                </>
                              )}
                            </div>
                          </div>
                        ))}

                        {/* Loading indicator for infinite scroll */}
                        {isLoadingMore && (
                          <div className="flex justify-center items-center py-8">
                            <Loader2 className="w-6 h-6 text-[#0071e3] animate-spin" />
                          </div>
                        )}

                        {/* End of results message */}
                        {!isLoadingMore && !hasMore && filteredAlternativeDomains.length > 0 && (
                          <div className="text-center py-8 text-[#86868b]">
                            <p>Достигнахте края на резултатите</p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* AI Suggestions Tab Content */}
                {activeTab === "ai" && (
                  <div>
                    <h2 className="text-2xl font-semibold mb-6 flex items-center">
                      <Sparkles className="w-5 h-5 mr-2 text-[#0071e3]" />
                      Генерирани от AI подобни домейни
                    </h2>

                    {isLoadingAiSuggestions ? (
                      <div className="flex justify-center items-center py-12">
                        <Loader2 className="w-8 h-8 text-[#0071e3] animate-spin mr-3" />
                        <span>Генериране на интелигентни предложения за домейни...</span>
                      </div>
                    ) : aiError ? (
                      <div className={`p-6 rounded-2xl ${isDarkMode ? "bg-[#1c1c1e]" : "bg-[#f5f5f7]"}`}>
                        <div className="flex items-center text-[#ff453a]">
                          <X className="w-5 h-5 mr-2" />
                          <p>{aiError}</p>
                        </div>
                        <div className="mt-4">
                          <button
                            onClick={() => loadAiSuggestions(mainResult?.domain || domain)}
                            className="text-[#0071e3] hover:underline flex items-center w-fit"
                          >
                            Опитайте отново <ChevronRight className="w-4 h-4 ml-1" />
                          </button>
                        </div>
                      </div>
                    ) : filteredAiSuggestedDomains.length === 0 && aiSuggestedDomains.length > 0 ? (
                      <div className={`p-6 rounded-2xl ${isDarkMode ? "bg-[#1c1c1e]" : "bg-[#f5f5f7]"}`}>
                        <p className="text-center text-[#86868b]">
                          Няма AI предложения, които да отговарят на текущите ви филтри.
                        </p>
                        <p className="text-center mt-2">
                          <button onClick={resetFilters} className="text-[#0071e3] hover:underline">
                            Нулиране на филтрите
                          </button>{" "}
                          за да видите всички AI предложения.
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {filteredAiSuggestedDomains.map((suggestion, index) => (
                          <div
                            key={index}
                            className={`p-4 rounded-xl flex justify-between items-center ${
                              isDarkMode ? "bg-[#1c1c1e]" : "bg-[#f5f5f7]"
                            } transition-all hover:shadow-md`}
                          >
                            <div className="flex items-center">
                              <div className="mr-4">
                                {suggestion.available ? (
                                  <div className="w-6 h-6 rounded-full bg-[#34c759] flex items-center justify-center shadow-sm">
                                    <Check className="w-4 h-4 text-white" />
                                  </div>
                                ) : (
                                  <div className="w-6 h-6 rounded-full bg-[#ff453a] flex items-center justify-center shadow-sm">
                                    <X className="w-4 h-4 text-white" />
                                  </div>
                                )}
                              </div>
                              <div>
                                <h3 className="text-lg font-medium">
                                  <span>{getDomainParts(suggestion.domain).name}</span>
                                  <span className="text-[#0071e3]">.{getDomainParts(suggestion.domain).tld}</span>
                                </h3>
                                <div className="flex items-center text-[#86868b] text-xs mt-1">
                                  <span className="mr-4">
                                    Дължина: {getDomainParts(suggestion.domain).name.length} chars
                                  </span>
                                  {suggestion.price && (
                                    <span>Цена: {formatPrice(suggestion.price, suggestion.currency)}</span>
                                  )}
                                </div>
                                {suggestion.reason && <p className="text-[#86868b] text-sm">{suggestion.reason}</p>}
                                {!suggestion.available && <p className="text-[#ff453a] text-xs mt-1">Не е наличен</p>}
                              </div>
                            </div>
                            <div className="flex items-center">
                              <button
                                onClick={() => toggleFavorite(suggestion)}
                                className={`p-2 rounded-full transition-all duration-300 ${
                                  isDarkMode
                                    ? "hover:bg-[#2c2c2e] active:bg-[#3a3a3c]"
                                    : "hover:bg-[#e8e8ed] active:bg-[#dedee3]"
                                }`}
                              >
                                <Heart
                                  className={`w-4 h-4 transition-all duration-300 ${
                                    isFavorite(suggestion.domain) ? "text-[#ff453a] fill-[#ff453a]" : "text-[#86868b]"
                                  }`}
                                />
                              </button>
                              {suggestion.available && suggestion.price && (
                                <>
                                  <div className="mr-6 text-right">
                                    <div className="text-lg font-semibold">
                                      {formatPrice(suggestion.price, suggestion.currency)}
                                    </div>
                                    <div className="text-[#86868b] text-xs">за първа година</div>
                                  </div>
                                  <button
                                    onClick={() => handleAddToCart(suggestion)} // Add to cart handler
                                    className="bg-[#0071e3] text-white rounded-full w-10 h-10 flex items-center justify-center hover:bg-[#0077ed] active:bg-[#0068d1] transition-all duration-300 shadow-sm"
                                  >
                                    <ShoppingCart className="w-5 h-5" />
                                  </button>
                                </>
                              )}
                            </div>
                          </div>
                        ))}

                        {aiSuggestedDomains.length === 0 && !isLoadingAiSuggestions && !aiError && (
                          <div className="text-center py-8 text-[#86868b]">
                            <p>Няма налични AI предложения. Опитайте да опресните или да потърсите друг домейн.</p>
                            <button
                              onClick={() => loadAiSuggestions(mainResult?.domain || domain)}
                              className="text-[#0071e3] hover:underline mt-4 inline-flex items-center"
                            >
                              Опресняване на предложенията <ChevronRight className="w-4 h-4 ml-1" />
                            </button>
                          </div>
                        )}
                      </div>
                    )}

                    <div className="mt-6 p-4 rounded-xl bg-[rgba(0,113,227,0.1)] border border-[rgba(0,113,227,0.2)]">
                      <div className="flex items-start">
                        <Sparkles className="w-5 h-5 text-[#0071e3] mr-3 mt-0.5" />
                        <div>
                          <p className="text-sm">
                            Тези предложения за домейни са генерирани от AI въз основа на вашето търсене и са проверени
                            за наличност в реално време. Показаните цени са текущи пазарни цени. Наличността на домейни
                            може да се промени по време на покупката.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Domain privacy notice */}
              <div className="mt-12 text-center">
                <div className="flex items-center justify-center text-[#86868b] text-sm">
                  <Info className="w-4 h-4 mr-2" />
                  <span>Домейните включват безплатна защита на личните данни завинаги</span>
                </div>
              </div>

              {/* Call to action */}
              <div className="mt-12 text-center">
                <Link href="/" className="inline-flex items-center text-[#0071e3] hover:underline">
                  Продължете да разглеждате
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            </>
          )}
        </>
      )}
      <StickyCartBar />
    </div>
  )
}
