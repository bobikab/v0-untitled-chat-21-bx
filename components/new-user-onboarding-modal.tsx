"use client"

import { useEffect, useState } from "react"
import { X } from "lucide-react"

export default function NewUserOnboardingModal() {
  const [isOpen, setIsOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check if user has already seen the modal
    const hasSeenModal = localStorage.getItem("seen-onboarding-modal")

    if (!hasSeenModal) {
      // Show modal after a short delay for better UX
      const timer = setTimeout(() => {
        setIsOpen(true)
        localStorage.setItem("seen-onboarding-modal", "true")
      }, 500)

      setIsLoading(false)
      return () => clearTimeout(timer)
    }

    setIsLoading(false)
  }, [])

  if (isLoading || !isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="relative w-[90vw] h-[90vh] max-w-4xl max-h-screen mx-4 bg-white rounded-lg shadow-2xl overflow-hidden">
        {/* Close Button */}
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-4 right-4 z-10 text-gray-600 hover:text-gray-900 transition-colors"
          aria-label="Close modal"
        >
          <X size={32} strokeWidth={1.5} />
        </button>

        <img src="/app-download-promotion-banner-with-phone-mockup-an.jpg" alt="App Download Promotion" className="w-full h-full object-cover" />
      </div>
    </div>
  )
}
