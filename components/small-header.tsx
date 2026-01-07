"use client"

import { Phone, X } from "lucide-react"

export function SmallHeader() {
  return (
    <header className="fixed top-0 left-0 right-0 bg-red-600 border-b border-gray-200 z-50">
      <div className="max-w-[980px] mx-auto px-4 sm:px-6 lg:px-8 py-0.5 flex items-center justify-center relative">
        <a
          href="tel:0888827634"
          className="absolute left-4 sm:left-6 lg:left-8 flex items-center gap-2 text-white hover:text-white/80 transition-colors"
        >
          <Phone className="h-5 w-5" />
          <span className="text-lg font-medium">2634</span>
        </a>

        <img
          src="https://static.wixstatic.com/media/c9c8e7_c15f854944ba45609c7542a639cfc722~mv2.png"
          alt="ABOUT YOU"
          className="h-12"
        />

        <button
          onClick={() => (window.location.href = "/")}
          className="absolute right-4 sm:right-6 lg:right-8 text-white hover:text-white/80 transition-colors"
        >
          <X className="h-6 w-6" />
        </button>
      </div>
    </header>
  )
}

export default SmallHeader
