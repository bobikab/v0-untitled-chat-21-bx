"use client"

import Navigation from "@/components/navigation"
import AppleFooter from "@/components/apple-footer"
import { CheckCircle, Package, CreditCard } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"
import { useCart } from "@/contexts/cart-context"
import Image from "next/image"

export default function CheckoutSuccessPage() {
  const { clearCart } = useCart()
  const [orderData, setOrderData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [orderSaved, setOrderSaved] = useState(false)

  useEffect(() => {
    console.log("[v0] Success page mounted")

    const saveOrderToDatabase = async (order: any) => {
      try {
        console.log("[v0] Saving order to database:", order)
        const response = await fetch("/api/orders", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(order),
        })

        if (response.ok) {
          const result = await response.json()
          console.log("[v0] Order saved successfully:", result)
          setOrderSaved(true)
        } else {
          console.error("[v0] Failed to save order:", response.status)
        }
      } catch (error) {
        console.error("[v0] Error saving order to database:", error)
      }
    }

    try {
      const savedOrder = localStorage.getItem("lastOrder")
      console.log("[v0] Retrieved from localStorage:", savedOrder)

      if (savedOrder) {
        const parsedOrder = JSON.parse(savedOrder)
        console.log("[v0] Parsed order data:", parsedOrder)

        const filteredItems = (parsedOrder.items || []).filter((item: any) => {
          // Domain items have string IDs that contain a dot (e.g., "example.com")
          const isDomain = typeof item.id === "string" && item.id.includes(".")
          return !isDomain
        })

        const normalizedOrder = {
          ...parsedOrder,
          orderDate: parsedOrder.orderDate || new Date().toLocaleDateString("bg-BG"),
          items: filteredItems.map((item: any) => ({
            ...item,
            quantity: item.quantity || 1,
            price: Number.parseFloat(item.price) || 0,
          })),
        }

        console.log("[v0] Normalized order data:", normalizedOrder)
        console.log("[v0] Filtered out domain items, remaining items:", filteredItems.length)
        setOrderData(normalizedOrder)

        saveOrderToDatabase(normalizedOrder)
      } else {
        console.log("[v0] No order data found in localStorage")
      }
    } catch (error) {
      console.error("[v0] Error reading order data:", error)
    } finally {
      setLoading(false)
    }

    // Clear the cart after successful payment
    clearCart()
  }, [clearCart])

  if (loading) {
    return (
      <div className="min-h-screen bg-white text-[#1d1d1f] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0071e3]"></div>
      </div>
    )
  }

  if (!orderData) {
    return (
      <div className="min-h-screen bg-white text-[#1d1d1f] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-semibold mb-4">Няма данни за поръчка</h1>
          <Link href="/" className="text-[#0071e3] hover:underline">
            Върни се към началната страница
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white text-[#1d1d1f]">
      <Navigation solidWhite={true} />

      <div className="max-w-[980px] mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {/* Success Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-50 mb-6">
            <CheckCircle className="text-green-500" size={48} strokeWidth={2} />
          </div>
          <h1 className="text-4xl md:text-5xl font-semibold mb-4 text-[#1d1d1f]">Поръчката е приета</h1>
          <p className="text-lg text-[#86868b] mb-2">Благодарим ви за поръчката</p>
          <p className="text-sm text-[#86868b]">{orderData.orderDate}</p>
        </div>

        {/* Order Number */}
        <div className="bg-[#f5f5f7] rounded-2xl p-6 mb-8 text-center">
          <p className="text-sm text-[#86868b] mb-2">Номер на поръчка</p>
          <p className="text-2xl font-semibold text-[#1d1d1f] tracking-wide">{orderData.orderNumber}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Order Items */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-semibold mb-6">Вашите продукти</h2>
            <div className="space-y-4">
              {orderData.items.map((item: any) => (
                <div
                  key={item.id}
                  className="flex items-start gap-4 p-4 bg-white border border-[#d2d2d7] rounded-xl hover:shadow-sm transition-shadow"
                >
                  <div className="relative w-20 h-20 flex-shrink-0 bg-[#f5f5f7] rounded-lg overflow-hidden">
                    <Image
                      src={item.image_url || "/placeholder.svg?height=80&width=80"}
                      alt={item.name || "Product"}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-[#1d1d1f] mb-1">{item.name}</h3>
                    {item.selectedOptions && Object.keys(item.selectedOptions).length > 0 && (
                      <p className="text-sm text-[#86868b] mb-1 line-clamp-2">
                        {Object.entries(item.selectedOptions)
                          .slice(0, 3)
                          .map(([key, value]) => `${value}`)
                          .join(" • ")}
                      </p>
                    )}
                    <p className="text-sm text-[#86868b]">Количество: {item.quantity}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="font-semibold text-[#1d1d1f]">{(item.price * item.quantity).toFixed(2)} лв.</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-[#f5f5f7] rounded-2xl p-6 sticky top-4">
              <h2 className="text-xl font-semibold mb-6">Обобщение</h2>

              <div className="space-y-4 mb-6 pb-6 border-b border-[#d2d2d7]">
                <div className="flex items-start gap-3">
                  <Package className="text-[#86868b] mt-1 flex-shrink-0" size={20} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-[#86868b] mb-1">Доставка</p>
                    <p className="text-sm font-medium text-[#1d1d1f] break-words">
                      {orderData.deliveryOption === "office" ? "Офис на Econt" : "До адрес"}
                    </p>
                    {orderData.deliveryAddress && (
                      <p className="text-xs text-[#86868b] mt-1 break-words">{orderData.deliveryAddress}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CreditCard className="text-[#86868b] mt-1 flex-shrink-0" size={20} />
                  <div className="flex-1">
                    <p className="text-sm text-[#86868b] mb-1">Плащане</p>
                    <p className="text-sm font-medium text-[#1d1d1f]">
                      {orderData.paymentMethod === "cod" ? "Наложен платеж" : "Карта"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-[#86868b]">Междинна сума</span>
                  <span className="text-[#1d1d1f]">{(orderData.totalPrice || 0).toFixed(2)} лв.</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#86868b]">Доставка</span>
                  <span className="text-green-600 font-medium">Безплатна</span>
                </div>
                <div className="flex justify-between text-lg font-semibold pt-3 border-t border-[#d2d2d7]">
                  <span className="text-[#1d1d1f]">Общо</span>
                  <span className="text-[#1d1d1f]">{(orderData.totalPrice || 0).toFixed(2)} лв.</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="bg-white border border-[#d2d2d7] rounded-2xl p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-6">Какво следва?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#f5f5f7] mb-4">
                <span className="text-xl font-semibold text-[#0071e3]">1</span>
              </div>
              <h3 className="font-medium mb-2">Потвърждение по имейл</h3>
              <p className="text-sm text-[#86868b]">Ще получите имейл с детайли за вашата поръчка</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#f5f5f7] mb-4">
                <span className="text-xl font-semibold text-[#0071e3]">2</span>
              </div>
              <h3 className="font-medium mb-2">Обработка</h3>
              <p className="text-sm text-[#86868b]">Вашата поръчка се обработва и подготвя за изпращане</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#f5f5f7] mb-4">
                <span className="text-xl font-semibold text-[#0071e3]">3</span>
              </div>
              <h3 className="font-medium mb-2">Доставка</h3>
              <p className="text-sm text-[#86868b]">Ще получите известие когато поръчката е изпратена</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center bg-[#0071e3] hover:bg-[#0077ed] text-white py-3 px-8 rounded-xl text-base font-medium transition-colors"
          >
            Продължи пазаруването
          </Link>
          <Link
            href="/orders"
            className="inline-flex items-center justify-center bg-white hover:bg-[#f5f5f7] text-[#0071e3] border border-[#0071e3] py-3 px-8 rounded-xl text-base font-medium transition-colors"
          >
            Виж моите поръчки
          </Link>
        </div>
      </div>

      <AppleFooter />
    </div>
  )
}
