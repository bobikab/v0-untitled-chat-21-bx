"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"
import { ChevronDown } from "lucide-react"

export default function IndustrySubheader({ onDropdownChange }: { onDropdownChange: (isOpen: boolean) => void }) {
  const [isSticky, setIsSticky] = useState(false)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY

      if (currentScrollY > 50) {
        setIsSticky(true)
      } else {
        setIsSticky(false)
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    onDropdownChange(isDropdownOpen)
  }, [isDropdownOpen, onDropdownChange])

  return (
    <header
      aria-label="Finance sub-navigation"
      className={`
        ${isSticky ? "fixed top-0 bg-white/70 backdrop-blur-xl" : "relative bg-white"} 
        left-0 right-0 z-50 w-full border-b border-zinc-200
        ${isDropdownOpen ? "bg-zinc-50" : ""}
      `}
    >
      <div className="mx-auto hidden max-w-7xl items-center justify-between gap-8 px-4 py-2 sm:flex sm:px-6">
        <h2 className="text-lg font-semibold text-zinc-900">Образование</h2>

        <nav
          className="flex min-w-0 flex-1 items-center justify-center gap-6 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          aria-label="Finance tabs"
        >
          <Link href="#overview" className="text-sm text-zinc-700 hover:text-zinc-900">
            Преглед
          </Link>
          <Link href="#hospital-care" className="text-sm text-zinc-700 hover:text-zinc-900">
            Управление на курсове
          </Link>
          <Link href="#care-at-home" className="text-sm text-zinc-700 hover:text-zinc-900">
            Онлайн обучение
          </Link>
          <Link href="#success-stories" className="text-sm text-zinc-700 hover:text-zinc-900">
            Образователни проекти
          </Link>
        </nav>

        <div className="shrink-0">
          <Button asChild size="sm" className="h-7 rounded-full bg-blue-600 px-4 text-xs hover:bg-blue-700">
            <Link href="/tell-us-business">Свържете се</Link>
          </Button>
        </div>
      </div>

      {/* Mobile header with dropdown */}
      <div className="mx-auto flex flex-col sm:hidden">
        {/* Main mobile header row */}
        <div
          className={`flex items-center justify-between gap-4 px-4 py-2 ${isDropdownOpen ? "bg-zinc-50" : "bg-white"}`}
        >
          <h2 className="text-lg font-semibold text-zinc-900">Образование</h2>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="text-zinc-600 hover:text-zinc-900 transition-colors"
              aria-label="Toggle navigation menu"
              aria-expanded={isDropdownOpen}
            >
              <ChevronDown
                className={`h-5 w-5 transition-transform duration-200 ${isDropdownOpen ? "rotate-180" : ""}`}
              />
            </button>
            <Button asChild size="sm" className="h-6 rounded-full bg-blue-600 px-3 text-[10px] hover:bg-blue-700">
              <Link href="/tell-us-business">Свържете се с нас</Link>
            </Button>
          </div>
        </div>

        {isDropdownOpen && (
          <>
            {/* Dropdown menu */}
            <nav className="relative z-50 border-t border-zinc-200 bg-zinc-50 px-4 py-3 flex flex-col gap-2">
              <Link
                href="#overview"
                className="text-sm text-zinc-700 hover:text-zinc-900 py-2"
                onClick={() => setIsDropdownOpen(false)}
              >
                Преглед
              </Link>
              <Link
                href="#hospital-care"
                className="text-sm text-zinc-700 hover:text-zinc-900 py-2"
                onClick={() => setIsDropdownOpen(false)}
              >
                Управление на курсове
              </Link>
              <Link
                href="#care-at-home"
                className="text-sm text-zinc-700 hover:text-zinc-900 py-2"
                onClick={() => setIsDropdownOpen(false)}
              >
                Онлайн обучение
              </Link>
              <Link
                href="#success-stories"
                className="text-sm text-zinc-700 hover:text-zinc-900 py-2"
                onClick={() => setIsDropdownOpen(false)}
              >
                Образователни проекти
              </Link>
            </nav>
          </>
        )}
      </div>
    </header>
  )
}
