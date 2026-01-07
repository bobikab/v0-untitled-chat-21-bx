"use client"

import { useCart } from "@/contexts/cart-context"
import { ShoppingCart } from "lucide-react"
import Link from "next/link"
import { useTheme } from "@/components/theme-provider"

export default function StickyCartBar() {
  const { state } = useCart()
  const { theme } = useTheme()
  const isDarkMode = theme === "dark"

  // Don't show the bar if cart is empty
  if (state.totalItems === 0) {
    return null
  }

  const formatPrice = (price: number) => {
    return `${price.toFixed(2)} лв.`
  }

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-50 transition-all duration-300 ${
        state.totalItems > 0 ? "translate-y-0" : "translate-y-full"
      }`}
    >
      {/* Apple liquid glass effect */}
      <div
        className={`backdrop-blur-xl border-t ${
          isDarkMode
            ? "bg-[rgba(29,29,31,0.72)] border-[rgba(255,255,255,0.1)]"
            : "bg-[rgba(255,255,255,0.72)] border-[rgba(0,0,0,0.1)]"
        }`}
        style={{
          backdropFilter: "saturate(180%) blur(20px)",
          WebkitBackdropFilter: "saturate(180%) blur(20px)",
        }}
      >
        <div className="max-w-[1024px] mx-auto px-4 py-3 flex items-center justify-between">
          {/* Left side: Item count and subtotal */}
          <div className="flex items-center space-x-6">
            <div>
              <div className="text-sm font-semibold">
                {state.totalItems} {state.totalItems === 1 ? "артикул" : "артикула"}
              </div>
              <div className="text-xs text-[#86868b]">
                Междинна сума: <span className="font-medium">{formatPrice(state.totalPrice)}</span>
              </div>
            </div>
          </div>

          {/* Right side: View Cart link and button */}
          <div className="flex items-center space-x-4">
            <Link
              href="/bag"
              className={`text-sm font-medium transition-colors ${
                isDarkMode ? "text-[#2997ff] hover:text-[#0077ed]" : "text-[#0071e3] hover:text-[#0077ed]"
              }`}
            >
              Виж количката
            </Link>
            <Link
              href="/bag"
              className="bg-[#1d1d1f] dark:bg-white text-white dark:text-[#1d1d1f] rounded-full px-5 py-2.5 text-sm font-medium hover:bg-[#2d2d2f] dark:hover:bg-[#f5f5f7] transition-all duration-200 flex items-center space-x-2 shadow-sm"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>Изглежда добре, продължи</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
