"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"

interface SoftwareCheckoutProps {
  totalPrice: number
  onCheckout: () => void
}

export default function SoftwareCheckout({ totalPrice, onCheckout }: SoftwareCheckoutProps) {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null)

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

  const handleContinueToCart = () => {
    if (isAuthenticated === false) {
      router.push("/signin?redirect=/software-cart")
    } else {
      router.push("/software-cart")
    }
  }

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-lg border border-[#e0e0e0] p-8">
      <div className="flex justify-center">
        <Button
          className="bg-[#0071e3] hover:bg-[#0056b3] text-white px-8 py-3 rounded-lg text-lg font-medium"
          onClick={handleContinueToCart}
          disabled={isAuthenticated === null}
        >
          Продължи към количката
        </Button>
      </div>
    </div>
  )
}
