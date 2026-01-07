"use client"

import type React from "react"

import { useEffect, useState, Suspense } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import Link from "next/link"
import { useTheme } from "@/components/theme-provider"
import { Search, X } from "lucide-react"
import AppleFooter from "@/components/apple-footer"
import Navigation from "@/components/navigation"

interface SearchResult {
  id: number
  name: string
  description: string
  image_url?: string
  category: string
  price?: number
  currency?: string
  href: string
  actions: Array<{
    label: string
    href: string
    type: "primary" | "secondary"
  }>
}

function SearchContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const query = searchParams.get("q") || ""
  const [results, setResults] = useState<SearchResult[]>([])
  const [loading, setLoading] = useState(true)
  const [totalResults, setTotalResults] = useState(0)
  const { theme } = useTheme()
  const [isFocused, setIsFocused] = useState(false)
  const [searchValue, setSearchValue] = useState(query)
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [loadingSuggestions, setLoadingSuggestions] = useState(false)
  const [activeTab, setActiveTab] = useState("explore")

  useEffect(() => {
    if (query) {
      fetchSearchResults(query)
    } else {
      setResults([])
      setTotalResults(0)
      setLoading(false)
    }
  }, [query])

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (searchValue.length > 0) {
        setLoadingSuggestions(true)
        try {
          const response = await fetch(`/api/search-suggestions?q=${encodeURIComponent(searchValue)}`)
          const data = await response.json()
          setSuggestions(data.suggestions || [])
        } catch (error) {
          console.error("Failed to fetch suggestions:", error)
          setSuggestions([])
        } finally {
          setLoadingSuggestions(false)
        }
      } else {
        try {
          const response = await fetch("/api/search-suggestions")
          const data = await response.json()
          setSuggestions(data.suggestions || [])
        } catch (error) {
          setSuggestions([])
        }
      }
    }

    const debounceTimer = setTimeout(fetchSuggestions, 200)
    return () => clearTimeout(debounceTimer)
  }, [searchValue])

  const fetchSearchResults = async (searchQuery: string) => {
    try {
      setLoading(true)
      const response = await fetch(`/api/search?q=${encodeURIComponent(searchQuery)}`)
      const data = await response.json()
      if (response.ok) {
        setResults(data.results || [])
        setTotalResults(data.total || 0)
      } else {
        console.error("Search failed:", data.error)
        setResults([])
        setTotalResults(0)
      }
    } catch (error) {
      console.error("Search error:", error)
      setResults([])
      setTotalResults(0)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (searchTerm: string) => {
    if (searchTerm.trim()) {
      setIsFocused(false)
      router.push(`/search?q=${encodeURIComponent(searchTerm.trim())}`)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch(searchValue)
    }
  }

  const supportContent = [
    {
      title: "Свържете се с нас",
      description:
        "Свържете се с нашия екип за поддръжка. Намерете телефонни номера, имейл поддръжка и ASL помощ за всички ваши нужди.",
      href: "/contact-us",
    },
    {
      title: "Обща поддръжка",
      description:
        "Научете как да настроите и използвате нашите продукти. Намерете всички теми, ресурси и опции за контакт, от които се нуждаете.",
      href: "/contact",
    },
    {
      title: "Помощ за доставка и доставяне",
      description:
        "Получете помощ с доставката, опциите за доставяне, информация за вземане и проследяване на поръчките ви.",
      href: "/shipping-help",
    },
    {
      title: "Помогнете ми да избера",
      description:
        "Не сте сигурни кой продукт е подходящ за вас? Отговорете на няколко въпроса, за да намерите перфектното съвпадение.",
      href: "/help-me-choose",
    },
    {
      title: "Поддръжка на дребно",
      description:
        "Получете незабавна помощ чрез телефонна поддръжка или ASL помощ. Достъпно ежедневно с удължени часове.",
      href: "/contactretail",
    },
    {
      title: "Mac Помогнете ми да избера",
      description: "Намерете перфектния Mac за вашите нужди. Сравнете функции и получете персонализирани препоръки.",
      href: "/mac/help-me-choose",
    },
    {
      title: "Магазин Помогнете ми да избера",
      description:
        "Получете насоки за всички наши продукти. Експертни препоръки, които да ви помогнат да направите правилния избор.",
      href: "/shop/help-me-choose",
    },
    {
      title: "Поддръжка на акаунт",
      description:
        "Управлявайте акаунта си, нулирайте пароли, актуализирайте информацията за фактуриране и получете достъп до историята на поръчките си.",
      href: "/account",
    },
  ]

  return (
    <main className="min-h-screen bg-white dark:bg-black relative">
      <Navigation />

      {isFocused && <div className="fixed inset-0 bg-black bg-opacity-20 z-40" onClick={() => setIsFocused(false)} />}

      <div className="bg-white dark:bg-[#1d1d1f] py-12 pt-20 relative z-50">
        <div className="max-w-[980px] mx-auto px-4 sm:px-6">
          <div className="flex justify-start mb-8">
            <div className="relative w-full max-w-sm">
              <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                <svg
                  width="20"
                  height="20"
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
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={(e) => {
                  setTimeout(() => setIsFocused(false), 150)
                }}
                onKeyPress={handleKeyPress}
                className={`w-full pl-12 pr-12 py-2 bg-white dark:bg-[#2c2c2e] border text-[#1d1d1f] dark:text-white focus:outline-none transition-colors ${
                  isFocused
                    ? "border-[#0071e3] focus:ring-2 focus:ring-[#0071e3] rounded-t-2xl rounded-b-none border-b-0"
                    : "border-[#d2d2d7] dark:border-[#424245] rounded-2xl"
                }`}
                placeholder="Търсете продукти, страници и още..."
              />
              {searchValue && (
                <button
                  onClick={() => setSearchValue("")}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 w-6 h-6 flex items-center justify-center bg-[#86868b] rounded-full"
                >
                  <X size={12} className="text-white" />
                </button>
              )}

              {isFocused && (
                <div className="absolute top-full left-0 right-0 bg-white dark:bg-[#2c2c2e] rounded-b-2xl shadow-lg border border-t-0 border-[#0071e3] z-50 max-h-80 overflow-y-auto">
                  <div className="p-4">
                    <h3 className="text-[#86868b] text-xs font-medium uppercase tracking-wide mb-3">
                      ПРЕДЛОЖЕНИ ТЪРСЕНИЯ
                    </h3>
                    <div className="space-y-1">
                      {loadingSuggestions ? (
                        <div className="flex items-center justify-center py-4">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-[#0071e3]"></div>
                        </div>
                      ) : (
                        suggestions.map((suggestion, index) => (
                          <button
                            key={index}
                            onClick={() => {
                              setSearchValue(suggestion)
                              handleSearch(suggestion)
                            }}
                            className="w-full text-left px-3 py-2 hover:bg-[#f5f5f7] dark:hover:bg-[#424245] rounded-lg transition-colors flex items-center"
                          >
                            <Search size={14} className="text-[#86868b] mr-3 flex-shrink-0" />
                            <span className="text-[#1d1d1f] dark:text-white text-sm">{suggestion}</span>
                          </button>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
          <div className="flex space-x-8">
            <button
              onClick={() => setActiveTab("explore")}
              className={`pb-3 font-medium ${
                activeTab === "explore"
                  ? "text-[#1d1d1f] dark:text-white border-b-2 border-[#1d1d1f] dark:border-white"
                  : "text-[#86868b] hover:text-[#1d1d1f] dark:hover:text-white"
              }`}
            >
              Разгледайте
            </button>
            <button
              onClick={() => setActiveTab("accessories")}
              className={`pb-3 font-medium ${
                activeTab === "accessories"
                  ? "text-[#1d1d1f] dark:text-white border-b-2 border-[#1d1d1f] dark:border-white"
                  : "text-[#86868b] hover:text-[#1d1d1f] dark:hover:text-white"
              }`}
            >
              Аксесоари
            </button>
            <button
              onClick={() => setActiveTab("support")}
              className={`pb-3 font-medium ${
                activeTab === "support"
                  ? "text-[#1d1d1f] dark:text-white border-b-2 border-[#1d1d1f] dark:border-white"
                  : "text-[#86868b] hover:text-[#1d1d1f] dark:hover:text-white"
              }`}
            >
              Поддръжка
            </button>
          </div>
        </div>
        <div className="border-b border-[#d2d2d7] dark:border-[#424245]"></div>
      </div>

      <div className={`transition-colors duration-200 ${isFocused ? "bg-[#f5f5f7] dark:bg-[#2c2c2e]" : ""}`}>
        <div className="max-w-[980px] mx-auto px-4 sm:px-6 py-8">
          {activeTab === "support" ? (
            <div className="space-y-12">
              <p className="text-[#86868b] mb-8 text-[14px]">{supportContent.length} теми за поддръжка са налични</p>
              {supportContent.map((item, index) => (
                <div key={index} className="flex gap-8">
                  <div className="flex-1">
                    <Link href={item.href} className="group">
                      <h2 className="text-[21px] font-semibold text-[#0071e3] dark:text-[#0071e3] mb-0.5 group-hover:underline">
                        {item.title}
                      </h2>
                    </Link>
                    <p className="text-[#1d1d1f] dark:text-[#f5f5f7] mb-1 leading-relaxed">{item.description}</p>
                    <Link
                      href={item.href}
                      className="text-[#0071e3] text-[14px] font-medium hover:underline inline-flex items-center"
                    >
                      Научете повече
                      <span className="ml-1 text-xs">›</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : activeTab === "accessories" ? (
            <div className="w-full">
              <p className="text-[#86868b] mb-8 text-[14px]">Разгледайте нашата колекция от аксесоари</p>
              <div className="w-full border border-[#d2d2d7] dark:border-[#424245] rounded-lg overflow-hidden">
                <iframe
                  src="/all"
                  className="w-full h-[800px] border-0"
                  title="Страница с категория аксесоари"
                  sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox"
                />
              </div>
            </div>
          ) : loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0071e3]"></div>
              <span className="ml-3 text-[#1d1d1f] dark:text-white">Търсене...</span>
            </div>
          ) : (
            <>
              <p className="text-[#86868b] mb-8 text-[14px]">
                {totalResults} резултат{totalResults !== 1 ? "а" : ""} намерен{totalResults !== 1 ? "и" : ""}
              </p>
              <div className="space-y-12">
                {results.length > 0 ? (
                  results.map((result) => (
                    <div key={result.id} className="flex gap-8">
                      <div className="flex-shrink-0 w-[80px] h-[80px] flex items-center justify-center">
                        <img
                          src={result.image_url || "/placeholder.svg?height=80&width=80"}
                          alt={result.name}
                          className="w-full h-full object-contain"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement
                            target.src = "/placeholder.svg?height=80&width=80"
                          }}
                        />
                      </div>
                      <div className="flex-1">
                        <h2 className="text-[21px] font-semibold text-[#1d1d1f] dark:text-white mb-0.5">
                          {result.name}
                        </h2>
                        <p className="text-[#1d1d1f] dark:text-[#f5f5f7] mb-1 leading-relaxed">{result.description}</p>
                        <div className="flex flex-wrap gap-x-6 gap-y-0 mt-2 text-[14px]">
                          {result.actions.map((action, index) => (
                            <Link
                              key={index}
                              href={action.href}
                              className={`inline-flex items-center text-[#0071e3] hover:text-[#0071e3] ${
                                action.type === "primary" ? "font-medium" : ""
                              }`}
                            >
                              {action.label}
                              <span className="ml-1 text-xs">›</span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="py-8">
                    <div className="text-left mb-12">
                      <h1 className="text-[40px] font-semibold text-[#1d1d1f] dark:text-white leading-tight mb-2">
                        Съжаляваме, не бяха намерени съвпадения.
                      </h1>
                      <p className="text-[21px] text-[#1d1d1f] dark:text-white">
                        Опитайте ново търсене или използвайте нашите предложения.
                      </p>
                    </div>

                    <div className="mb-16">
                      <h2 className="text-[21px] font-semibold text-[#1d1d1f] dark:text-white mb-6">
                        Търсене на продукти и аксесоари
                      </h2>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <Link href="/search?q=bulgare+laptop" className="group">
                          <div className="border border-[#d2d2d7] dark:border-[#424245] rounded-[18px] p-6 text-center hover:bg-[#f5f5f7] dark:hover:bg-[#2c2c2e] transition-colors">
                            <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                              <img
                                src="/placeholder.svg?height=64&width=64&text=Laptop"
                                alt="Bulgare Laptop Pro"
                                className="w-full h-full object-contain"
                              />
                            </div>
                            <div className="flex items-center justify-center text-[#86868b] mb-2">
                              <Search size={12} className="mr-1" />
                              <span className="text-[12px] font-medium">Bulgare Laptop Pro</span>
                            </div>
                          </div>
                        </Link>

                        <Link href="/search?q=wireless+charger" className="group">
                          <div className="border border-[#d2d2d7] dark:border-[#424245] rounded-[18px] p-6 text-center hover:bg-[#f5f5f7] dark:hover:bg-[#2c2c2e] transition-colors">
                            <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                              <img
                                src="/placeholder.svg?height=64&width=64&text=Charger"
                                alt="Безжично зарядно устройство"
                                className="w-full h-full object-contain"
                              />
                            </div>
                            <div className="flex items-center justify-center text-[#86868b] mb-2">
                              <Search size={12} className="mr-1" />
                              <span className="text-[12px] font-medium">Безжично зарядно устройство</span>
                            </div>
                          </div>
                        </Link>

                        <Link href="/search?q=bulgare+phone" className="group">
                          <div className="border border-[#d2d2d7] dark:border-[#424245] rounded-[18px] p-6 text-center hover:bg-[#f5f5f7] dark:hover:bg-[#2c2c2e] transition-colors">
                            <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                              <img
                                src="/placeholder.svg?height=64&width=64&text=Phone"
                                alt="Bulgare Phone Max"
                                className="w-full h-full object-contain"
                              />
                            </div>
                            <div className="flex items-center justify-center text-[#86868b] mb-2">
                              <Search size={12} className="mr-1" />
                              <span className="text-[12px] font-medium">Bulgare Phone Max</span>
                            </div>
                          </div>
                        </Link>

                        <Link href="/search?q=smart+watch" className="group">
                          <div className="border border-[#d2d2d7] dark:border-[#424245] rounded-[18px] p-6 text-center hover:bg-[#f5f5f7] dark:hover:bg-[#2c2c2e] transition-colors">
                            <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                              <img
                                src="/placeholder.svg?height=64&width=64&text=Watch"
                                alt="Bulgare Smart Watch"
                                className="w-full h-full object-contain"
                              />
                            </div>
                            <div className="flex items-center justify-center text-[#86868b] mb-2">
                              <Search size={12} className="mr-1" />
                              <span className="text-[12px] font-medium">Bulgare Smart Watch</span>
                            </div>
                          </div>
                        </Link>
                      </div>
                    </div>

                    <div className="mb-16">
                      <h2 className="text-[21px] font-semibold text-[#1d1d1f] dark:text-white mb-6">Други търсения</h2>
                      <div className="flex flex-wrap gap-3">
                        <Link href="/search?q=bulgarecare" className="group">
                          <div className="border border-[#d2d2d7] dark:border-[#424245] rounded-full px-4 py-2 hover:bg-[#f5f5f7] dark:hover:bg-[#2c2c2e] transition-colors">
                            <div className="flex items-center text-[#86868b]">
                              <Search size={12} className="mr-2" />
                              <span className="text-[14px] font-medium">BulgareCare+</span>
                            </div>
                          </div>
                        </Link>

                        <Link href="/search?q=maria+music" className="group">
                          <div className="border border-[#d2d2d7] dark:border-[#424245] rounded-full px-4 py-2 hover:bg-[#f5f5f7] dark:hover:bg-[#2c2c2e] transition-colors">
                            <div className="flex items-center text-[#86868b]">
                              <Search size={12} className="mr-2" />
                              <span className="text-[14px] font-medium">Maria Music</span>
                            </div>
                          </div>
                        </Link>

                        <Link href="/search?q=ecloud" className="group">
                          <div className="border border-[#d2d2d7] dark:border-[#424245] rounded-full px-4 py-2 hover:bg-[#f5f5f7] dark:hover:bg-[#2c2c2e] transition-colors">
                            <div className="flex items-center text-[#86868b]">
                              <Search size={12} className="mr-2" />
                              <span className="text-[14px] font-medium">eCloud+</span>
                            </div>
                          </div>
                        </Link>

                        <Link href="/search?q=ebuild+arcade" className="group">
                          <div className="border border-[#d2d2d7] dark:border-[#424245] rounded-full px-4 py-2 hover:bg-[#f5f5f7] dark:hover:bg-[#2c2c2e] transition-colors">
                            <div className="flex items-center text-[#86868b]">
                              <Search size={12} className="mr-2" />
                              <span className="text-[14px] font-medium">eBuild Arcade</span>
                            </div>
                          </div>
                        </Link>
                      </div>
                    </div>

                    <div>
                      <h2 className="text-[21px] font-semibold text-[#1d1d1f] dark:text-white mb-6">
                        Разгледайте приложения и още
                      </h2>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="border border-[#d2d2d7] dark:border-[#424245] rounded-[18px] p-6 text-center">
                          <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                            <div className="w-12 h-12 bg-[#007AFF] rounded-[12px] flex items-center justify-center">
                              <span className="text-white font-bold text-lg">B</span>
                            </div>
                          </div>
                          <h3 className="text-[14px] font-medium text-[#1d1d1f] dark:text-white mb-2">Bulgare Store</h3>
                          <Link
                            href="/bulgare-store"
                            className="text-[#0071e3] text-[12px] font-medium hover:underline"
                          >
                            Отворете приложението ›
                          </Link>
                        </div>

                        <div className="border border-[#d2d2d7] dark:border-[#424245] rounded-[18px] p-6 text-center">
                          <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                            <div className="w-12 h-12 bg-black rounded-[12px] flex items-center justify-center">
                              <span className="text-white font-bold text-sm">TV+</span>
                            </div>
                          </div>
                          <h3 className="text-[14px] font-medium text-[#1d1d1f] dark:text-white mb-2">Bulgare TV+</h3>
                          <Link href="/services" className="text-[#0071e3] text-[12px] font-medium hover:underline">
                            Отворете приложението ›
                          </Link>
                        </div>

                        <div className="border border-[#d2d2d7] dark:border-[#424245] rounded-[18px] p-6 text-center">
                          <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                            <div className="w-12 h-12 bg-gradient-to-br from-[#FA233B] via-[#00C9FF] to-[#FF0844] rounded-[12px] flex items-center justify-center">
                              <span className="text-white font-bold text-lg">♪</span>
                            </div>
                          </div>
                          <h3 className="text-[14px] font-medium text-[#1d1d1f] dark:text-white mb-2">Maria Music</h3>
                          <Link href="/services" className="text-[#0071e3] text-[12px] font-medium hover:underline">
                            Отворете приложението ›
                          </Link>
                        </div>

                        <div className="border border-[#d2d2d7] dark:border-[#424245] rounded-[18px] p-6 text-center">
                          <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                            <div className="w-12 h-12 bg-gradient-to-br from-[#92FE9D] via-[#00C9FF] to-[#FF0844] rounded-[12px] flex items-center justify-center">
                              <span className="text-white font-bold text-lg">○</span>
                            </div>
                          </div>
                          <h3 className="text-[14px] font-medium text-[#1d1d1f] dark:text-white mb-2">Intelligence+</h3>
                          <Link href="/services" className="text-[#0071e3] text-[12px] font-medium hover:underline">
                            Отворете приложението ›
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
        <AppleFooter />
      </div>
    </main>
  )
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white dark:bg-black flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0071e3]"></div>
          <span className="ml-3 text-[#1d1d1f] dark:text-white">Зареждане...</span>
        </div>
      }
    >
      <SearchContent />
    </Suspense>
  )
}
