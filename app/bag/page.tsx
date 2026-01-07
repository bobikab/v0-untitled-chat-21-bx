"use client"

import { useCart } from "@/contexts/cart-context"
import Image from "next/image"
import { ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import YouMayAlsoLike from "@/components/you-may-also-like"
import { useRouter } from "next/navigation"
import { useMemo } from "react"
import SoftwareCheckout from "@/components/software-checkout"
import MobileStickyCheckoutBar from "@/components/mobile-sticky-checkout-bar"
import { useAppData } from "@/contexts/app-data-context" // Import useAppData
import { SmallHeader } from "@/components/small-header" // Added imports for SmallHeader and SmallFooter
import { SmallFooter } from "@/components/small-footer"

export default function BagPage() {
  const { state: cartState, removeItem, updateQuantity } = useCart()
  const router = useRouter()
  const { footerData: _ } = useAppData() // Declare useAppData

  const physicalItems = useMemo(() => cartState.items.filter((item) => typeof item.id === "number"), [cartState.items])
  const softwareItems = useMemo(() => cartState.items.filter((item) => typeof item.id === "string"), [cartState.items])

  const physicalTotalPrice = useMemo(
    () =>
      physicalItems.reduce((sum, item) => {
        const price = Number.parseFloat(String(item.price).replace(/[^0-9.-]+/g, ""))
        return sum + price * item.quantity
      }, 0),
    [physicalItems],
  )

  const softwareTotalPrice = useMemo(
    () =>
      softwareItems.reduce((sum, item) => {
        const priceStr = item.price.toString()
        const cleanPrice = priceStr.replace(/лв\.?/gi, "").replace(/[^\d.-]/g, "")
        const price = Number.parseFloat(cleanPrice) || 0

        console.log("Domain price parsing:", { original: item.price, cleaned: cleanPrice, parsed: price })

        return sum + price * item.quantity
      }, 0),
    [softwareItems],
  )

  const handleCheckoutClick = () => {
    router.push("/checkout?type=physical")
  }

  return (
    <>
      <SmallHeader />

      <div className="min-h-screen bg-white dark:bg-black text-[#1d1d1f] dark:text-[#f5f5f7] pt-10 pb-20">
        <div className="max-w-[980px] mx-auto px-4 sm:px-6 lg:px-8">
          {physicalItems.length === 0 && softwareItems.length === 0 ? (
            <div className="text-center text-lg text-[#86868b]">Вашата количка е празна.</div>
          ) : (
            <div className="space-y-12">
              {physicalItems.length > 0 && (
                <div className="mb-10">
                  <h2 className="text-3xl font-bold text-center mb-8">Физически продукти</h2>

                  <h1 className="text-4xl font-bold text-center mb-2">
                    Общата сума на вашата количка е {physicalTotalPrice.toFixed(2)} лв.
                  </h1>
                  <p className="text-center text-sm text-[#86868b] mb-8">Безплатна доставка и безплатно връщане.</p>

                  <div className="flex justify-center gap-4 mb-12">
                    <Button
                      className="bg-[#0071e3] text-white hover:bg-[#0077ed] px-8 py-1 rounded-lg text-lg font-medium"
                      onClick={handleCheckoutClick}
                    >
                      Плащане
                    </Button>
                  </div>

                  {physicalItems.map((item) => (
                    <div key={item.id} className="border-b border-[#d2d2d7] pb-8 mb-8">
                      <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                        <div className="flex-shrink-0">
                          <Image
                            src={item.image_url || "/placeholder.svg"}
                            width={120}
                            height={120}
                            alt={item.name}
                            className="object-contain rounded-lg"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement
                              target.src = "/placeholder.svg?height=120&width=120"
                            }}
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between items-start mb-2">
                            <h2 className="text-xl font-semibold leading-tight pr-4">{item.name}</h2>
                            <div className="flex items-center gap-2 text-lg font-medium">
                              <div className="relative mr-4">
                                <select
                                  value={item.quantity}
                                  onChange={(e) => updateQuantity(item.id, Number.parseInt(e.target.value))}
                                  className="appearance-none bg-white dark:bg-[#1d1d1f] border border-[#d2d2d7] rounded-md py-1 px-3 pr-8 text-sm cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#0071e3]"
                                >
                                  {[...Array(10)].map((_, i) => (
                                    <option key={i + 1} value={i + 1}>
                                      {i + 1}
                                    </option>
                                  ))}
                                </select>
                                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none text-[#86868b]" />
                              </div>
                              <span className="text-[#1d1d1f] dark:text-[#f5f5f7]">{item.price}</span>
                              <button
                                className="flex items-center text-[#0071e3] hover:underline text-sm ml-4"
                                onClick={() => removeItem(item.id)}
                              >
                                Премахване
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                  <div className="border-t border-[#d2d2d7] pt-8">
                    <div className="flex justify-end text-lg mb-2">
                      <span className="w-32 text-right">Крайна цена</span>
                      <span className="w-32 text-right">{physicalTotalPrice.toFixed(2)} лв.</span>
                    </div>
                    <div className="flex justify-end items-center text-2xl font-bold mb-8">
                      <span className="w-32 text-right">Общо</span>
                      <span className="w-32 text-right">{physicalTotalPrice.toFixed(2)} лв.</span>
                    </div>

                    <div className="flex justify-center gap-4">
                      <Button
                        className="bg-[#0071e3] text-white hover:bg-[#0077ed] px-8 py-1 rounded-lg text-lg font-medium"
                        onClick={handleCheckoutClick}
                      >
                        Плащане
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {softwareItems.length > 0 && (
                <div className="mb-10">
                  <h2 className="text-3xl font-bold text-center mb-8">Софтуерни продукти</h2>

                  <h1 className="text-4xl font-bold text-center mb-2">
                    Общата сума на вашата количка е {softwareTotalPrice.toFixed(2)} лв.
                  </h1>
                  <p className="text-center text-sm text-[#86868b] mb-8">Безплатна доставка и безплатно връщане.</p>

                  {softwareItems.map((item) => (
                    <div key={item.id} className="border-b border-[#d2d2d7] pb-8 mb-8">
                      <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                        <div className="flex-shrink-0">
                          <Image
                            src={item.image_url || "/placeholder.svg"}
                            width={120}
                            height={120}
                            alt={item.name}
                            className="object-contain rounded-lg"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement
                              target.src = "/placeholder.svg?height=120&width=120"
                            }}
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between items-start mb-2">
                            <h2 className="text-xl font-semibold leading-tight pr-4">{item.name}</h2>
                            <div className="flex items-center gap-2 text-lg font-medium">
                              <span className="text-[#1d1d1f] dark:text-[#f5f5f7]">{item.price}</span>
                              <button
                                className="flex items-center text-[#0071e3] hover:underline text-sm ml-4"
                                onClick={() => removeItem(item.id)}
                              >
                                Премахване
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                  <SoftwareCheckout totalPrice={softwareTotalPrice} onCheckout={handleCheckoutClick} />
                </div>
              )}
            </div>
          )}
        </div>
        <YouMayAlsoLike />
      </div>
      <MobileStickyCheckoutBar />

      <SmallFooter />
    </>
  )
}
