"use client"

import { useTheme } from "@/components/theme-provider"
import { useState, useEffect } from "react"

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  // Ensure component is mounted before rendering to avoid hydration mismatch
  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <div className="flex flex-col items-start gap-2">
      <div className="flex rounded-full border border-[#d2d2d7] dark:border-[#424245] overflow-hidden">
        <button
          onClick={() => setTheme("light")}
          className={`px-3 py-1 text-xs transition-colors ${
            theme === "light" ? "bg-[#0071e3] text-white" : "bg-transparent text-[#1d1d1f] dark:text-[#f5f5f7]"
          }`}
          aria-pressed={theme === "light"}
        >
          Light
        </button>
        <button
          onClick={() => setTheme("dark")}
          className={`px-3 py-1 text-xs transition-colors ${
            theme === "dark" ? "bg-[#0071e3] text-white" : "bg-transparent text-[#1d1d1f] dark:text-[#f5f5f7]"
          }`}
          aria-pressed={theme === "dark"}
        >
          Dark
        </button>
        <button
          onClick={() => setTheme("system")}
          className={`px-3 py-1 text-xs transition-colors ${
            theme === "system" ? "bg-[#0071e3] text-white" : "bg-transparent text-[#1d1d1f] dark:text-[#f5f5f7]"
          }`}
          aria-pressed={theme === "system"}
        >
          Auto
        </button>
      </div>
      <div className="flex items-center text-[#0066cc] text-xs">
        <span>English</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="ml-1"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </div>
    </div>
  )
}
