"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/contexts/cart-context"
import SmallHeader from "@/components/small-header"
import SmallFooter from "@/components/small-footer"

interface DomainSuggestion {
  ext: string
  domain: string
  price: string
  available: boolean
  currency: string
}

export default function SoftwareCartPage() {
  const router = useRouter()
  const [domainYear, setDomainYear] = useState("1")
  const [domainSuggestions, setDomainSuggestions] = useState<DomainSuggestion[]>([])
  const [loadingSuggestions, setLoadingSuggestions] = useState(false)
  const { state: cartState, addItem } = useCart()

  const softwareItems = cartState.items.filter((item) => typeof item.id === "string")

  useEffect(() => {
    const fetchDomainSuggestions = async () => {
      if (softwareItems.length > 0) {
        setLoadingSuggestions(true)
        try {
          // Use the first domain in the cart as the base for suggestions
          const baseDomain = softwareItems[0].name
          const response = await fetch(`/api/domain-suggestions?domain=${encodeURIComponent(baseDomain)}`)
          const data = await response.json()

          if (data.suggestions) {
            setDomainSuggestions(data.suggestions)
          }
        } catch (error) {
          console.error("Error fetching domain suggestions:", error)
        } finally {
          setLoadingSuggestions(false)
        }
      }
    }

    fetchDomainSuggestions()
  }, [softwareItems.length])

  const handleAddDomainSuggestion = (suggestion: DomainSuggestion) => {
    addItem({
      id: suggestion.domain,
      name: suggestion.domain,
      price: `${suggestion.price} ${suggestion.currency}`,
      currency: "BGN",
      image_url: "/placeholder.svg?height=80&width=80",
    })
  }

  const parsePrice = (priceString: string | number): number => {
    const priceStr = String(priceString)
    // Extract numbers and decimal point, handling Bulgarian format
    const match = priceStr.match(/(\d+(?:\.\d+)?)/)
    return match ? Number.parseFloat(match[1]) : 0
  }

  const subtotal = softwareItems.reduce((total, item) => {
    const price = parsePrice(item.price)
    return total + price * item.quantity
  }, 0)

  return (
    <>
      <SmallHeader />

      <div className="min-h-screen bg-white text-gray-900 pt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="mb-6 bg-gray-100 rounded-2xl p-6 shadow-sm">
                <h1 className="text-3xl font-bold mb-2">Вашата количка</h1>
                <p className="text-gray-600">Bulgare е доверен партньор за растеж на милиони ежедневни предприемачи.</p>
              </div>

              {softwareItems.length > 0 ? (
                softwareItems.map((item, index) => (
                  <div key={item.id} className="bg-white rounded-2xl p-6 mb-6 shadow-sm border-0">
                    <div className="flex items-start gap-4">
                      <div className="w-20 h-20 bg-black rounded-lg flex items-center justify-center text-white font-bold text-lg">
                        www
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="font-semibold text-lg">{item.name}</h3>
                            <p className="text-sm text-gray-600">Регистрация на домейн</p>
                          </div>
                          <div className="text-right">
                            <div className="text-xl font-bold text-blue-600">
                              {(parsePrice(item.price) * item.quantity).toFixed(2)} лв.
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between mt-4">
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-gray-600">Количество: {item.quantity}</span>
                          </div>
                          <button className="text-gray-400 hover:text-gray-600">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="bg-white rounded-2xl p-6 mb-6 text-center shadow-sm border-0">
                  <p className="text-gray-600">Вашата количка е празна</p>
                </div>
              )}

              {softwareItems.length > 0 && (
                <div className="mb-6 bg-gray-100 rounded-2xl p-6 shadow-sm">
                  <p className="text-sm text-gray-600 mb-4">
                    Това е вашето име. Притежавайте го. Заключете съответстващите домейни преди някой друг да го
                    направи.
                  </p>
                  {loadingSuggestions ? (
                    <div className="text-center py-4">
                      <p className="text-gray-600">Зареждане на предложения...</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {domainSuggestions.map((suggestion) => (
                        <div key={suggestion.ext} className="bg-white rounded-xl p-3 text-center shadow-sm border-0">
                          <div className="font-semibold">{suggestion.ext}</div>
                          <div className="text-blue-600 font-bold">
                            {suggestion.price} {suggestion.currency}
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            className="mt-2 w-full bg-transparent"
                            onClick={() => handleAddDomainSuggestion(suggestion)}
                            disabled={!suggestion.available}
                          >
                            {suggestion.available ? "Добави" : "Недостъпен"}
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-gray-100 rounded-2xl p-6 sticky top-4 shadow-sm border-0">
                <h2 className="text-xl font-bold mb-4">Обобщение на поръчката</h2>
                <div className="text-sm text-gray-600 mb-4">
                  {softwareItems.length} артикул{softwareItems.length !== 1 ? "а" : ""}
                </div>

                <div className="border-b border-gray-200 pb-4 mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span>Общо (BGN)</span>
                    <span className="font-bold text-xl">{subtotal.toFixed(2)} лв.</span>
                  </div>
                  <button className="text-blue-600 text-sm hover:underline">Имате промо код?</button>
                </div>

                <Button
                  className="w-full bg-black hover:bg-gray-800 text-white font-semibold py-3 mb-4"
                  onClick={() => router.push("/software-checkout")}
                >
                  Готов за плащане
                </Button>

                <div className="text-center mb-4">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <div className="w-5 h-5 border-2 border-gray-300 rounded-full flex items-center justify-center">
                      <span className="text-xs">✓</span>
                    </div>
                    <span className="text-sm font-semibold">Качество, на което можете да разчитате</span>
                  </div>
                  <p className="text-xs text-gray-600">
                    Вашите Bulgare консултанти са на разположение 24/7/365, за да отговорят на въпросите ви и да ви
                    помогнат да разберете по-добре покупката си.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <SmallFooter />
    </>
  )
}
