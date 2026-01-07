"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Phone, Hand } from "lucide-react"
import { useRouter } from "next/navigation"

export default function ContactRetailPage() {
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2000) // Show loading for 2 seconds
    return () => clearTimeout(timer)
  }, [])

  const handleAslClick = () => {
    if (window.opener) {
      window.opener.location.href = "/asl-session" // Redirect main window
      window.close() // Close current pop-up window
    } else {
      // Fallback for cases where window.opener is not available (e.g., direct access)
      router.push("/asl-session")
    }
  }

  const handleCallClick = () => {
    window.location.href = "tel:0888827634"
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white p-4 text-center">
      {isLoading ? (
        <div className="flex flex-col items-center gap-4">
          <h1 className="text-2xl font-bold">Помощта е на път</h1>
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />
          <p className="text-gray-500">Свързваме ви със специалист...</p>
        </div>
      ) : (
        <div className="w-full max-w-md space-y-6">
          <h1 className="text-2xl font-bold">Как бихте искали да получите помощ?</h1>
          <div className="space-y-4">
            <Card className="cursor-pointer transition-colors hover:bg-gray-50" onClick={handleCallClick}>
              <CardContent className="flex flex-col items-center gap-2 p-4">
                <Phone className="h-8 w-8 text-gray-700" />
                <h2 className="text-lg font-semibold">Обадете ни се.</h2>
                <p className="text-sm text-gray-500">
                  Обадете се на <strong>0888827634</strong>
                </p>
                <p className="text-sm text-gray-500">Всеки ден от 5 сутринта до 9 вечерта.</p>
              </CardContent>
            </Card>
            <Card className="cursor-pointer transition-colors hover:bg-gray-50" onClick={handleAslClick}>
              <CardContent className="flex flex-col items-center gap-2 p-4">
                <Hand className="h-8 w-8 text-gray-700" />
                <h2 className="text-lg font-semibold">Свържете се с нас онлайн (ASL).</h2>
                <p className="text-sm text-gray-500">Налично всеки ден от 5 сутринта до 11 вечерта PT</p>
                <p className="text-sm text-gray-500">чрез поддръжка за жестов език.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  )
}
