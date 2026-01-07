"use client"

import { useCart } from "@/contexts/cart-context"
import { ChevronUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState, useMemo, useEffect } from "react"
import { useRouter } from "next/navigation"

export default function MobileStickyCheckoutBar() {
  const { state: cartState } = useCart()
  const router = useRouter()
  const [productType, setProductType] = useState<"physical" | "software">("physical")
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null)

  const hasSoftwareItems = useMemo(() => cartState.items.some((item) => typeof item.id === "string"), [cartState.items])
  const hasPhysicalItems = useMemo(() => cartState.items.some((item) => typeof item.id === "number"), [cartState.items])

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch("/api/auth/session")
        const data = await response.json()
        setIsAuthenticated(!!data.user)
      } catch (error) {
        console.error("[v0] Auth check error:", error)
        setIsAuthenticated(false)
      }
    }
    checkAuth()
  }, [])

  const handleCheckout = () => {
    if (productType === "physical") {
      router.push("/checkout?type=physical")
    } else {
      if (isAuthenticated === false) {
        router.push("/signin?redirect=/software-cart")
      } else {
        router.push("/software-cart")
      }
    }
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50">
      {hasSoftwareItems && (
        <div className="flex items-center px-4 py-2 bg-transparent">
          <select
            value={productType}
            onChange={(e) => setProductType(e.target.value as "physical" | "software")}
            className="px-3 py-1 border border-[#d2d2d7] dark:border-[#424245] rounded-lg bg-white dark:bg-[#1d1d1f] text-[#1d1d1f] dark:text-[#f5f5f7] text-sm font-medium hover:bg-[#f5f5f7] dark:hover:bg-[#2a2a2a] transition-colors w-full"
          >
            <option value="physical">физически продукти</option>
            <option value="software">софтуерни продукти</option>
          </select>
        </div>
      )}

      <div className="flex items-center justify-between px-4 py-3 bg-transparent gap-3">
        <Button
          onClick={handleCheckout}
          className="flex-1 bg-[#ff3b30] hover:bg-[#ff453a] text-white font-medium text-sm rounded-lg"
        >
          Поръчай сега
        </Button>

        {/* Navigation buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={scrollToTop}
            className="p-2 border border-[#d2d2d7] dark:border-[#424245] rounded-lg hover:bg-[#f5f5f7] dark:hover:bg-[#1d1d1f] transition-colors"
            aria-label="Scroll up"
          >
            <ChevronUp className="w-5 h-5 text-[#1d1d1f] dark:text-[#f5f5f7]" />
          </button>
        </div>
      </div>
    </div>
  )
}
