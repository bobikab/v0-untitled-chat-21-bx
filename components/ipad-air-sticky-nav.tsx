"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function IpadAirStickyNav() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 100)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  if (!isVisible) return null

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12">
          <div className="flex items-center space-x-8">
            <h1 className="text-lg font-semibold text-gray-900">Управление на бизнес</h1>
            <nav className="hidden md:flex space-x-6">
              <a href="#overview" className="text-sm text-gray-600 hover:text-gray-900">
                Преглед
              </a>
              <a href="#tech-specs" className="text-sm text-gray-600 hover:text-gray-900">
                Производство
              </a>
              <a href="#compare" className="text-sm text-gray-600 hover:text-gray-900">
                Логистика
              </a>
              <a href="#why-ipad" className="text-sm text-gray-600 hover:text-gray-900">
                Функции
              </a>
            </nav>
          </div>
          <Link href="/tell-us-bussiness">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full text-sm">Контакт</Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
