"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useEffect, useState } from "react"

interface ICloudHeroProps {
  text: Record<string, string>
}

export function ICloudHero({ text }: ICloudHeroProps) {
  const [animationStage, setAnimationStage] = useState(0)

  useEffect(() => {
    const timer1 = setTimeout(() => setAnimationStage(1), 800)
    const timer2 = setTimeout(() => setAnimationStage(2), 1800)
    const timer3 = setTimeout(() => setAnimationStage(3), 2800)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
      clearTimeout(timer3)
    }
  }, [])

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-r from-[#007AFF] to-[#66B2FF] py-16 md:py-24 lg:py-32 flex flex-col items-center justify-center">
      <div className="relative w-full max-w-7xl h-56 sm:h-64 md:h-72 mb-12 flex items-center justify-center">
        {/* Main iCloud icon - appears first and largest */}
        <div
          className={`relative z-10 transition-all duration-1200 ease-out ${
            animationStage >= 1 ? "opacity-100 scale-100" : "opacity-0 scale-75"
          }`}
        >
          <div className="w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 bg-white rounded-full flex items-center justify-center shadow-2xl">
            <div className="w-28 h-28 sm:w-34 sm:h-34 md:w-40 md:h-40 bg-gradient-to-b from-[#87CEEB] to-[#4A90E2] rounded-full flex items-center justify-center">
              <svg
                className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M19.35 10.04A7.49 7.49 0 0 0 12 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 0 0 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="absolute left-1/4 flex items-center space-x-2 sm:space-x-3 md:space-x-4">
          {/* Photos app */}
          <div
            className={`transition-all duration-1000 ease-out delay-500 ${
              animationStage >= 2 ? "opacity-100 translate-x-0 scale-100" : "opacity-0 -translate-x-12 scale-75"
            }`}
          >
            <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 bg-white rounded-full flex items-center justify-center shadow-xl">
              <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-22 md:h-22 bg-gradient-to-br from-red-400 via-yellow-400 via-green-400 via-blue-400 to-purple-400 rounded-full flex items-center justify-center">
                <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-white rounded-full opacity-80"></div>
              </div>
            </div>
          </div>

          {/* Calendar */}
          <div
            className={`transition-all duration-1000 ease-out delay-700 ${
              animationStage >= 2 ? "opacity-100 translate-x-0 scale-100" : "opacity-0 -translate-x-8 scale-75"
            }`}
          >
            <div className="w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20 bg-[#E3F2FD] rounded-full flex items-center justify-center shadow-lg">
              <div className="text-[#1976D2] font-bold">
                <div className="text-center">
                  <div className="text-[10px] sm:text-xs">Mon</div>
                  <div className="text-lg sm:text-xl">9</div>
                </div>
              </div>
            </div>
          </div>

          {/* Numbers/Charts */}
          <div
            className={`transition-all duration-1000 ease-out delay-900 ${
              animationStage >= 2 ? "opacity-100 translate-x-0 scale-100" : "opacity-0 -translate-x-4 scale-75"
            }`}
          >
            <div className="w-18 h-18 sm:w-20 sm:h-20 md:w-22 md:h-22 bg-white rounded-full flex items-center justify-center shadow-lg">
              <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-18 md:h-18 bg-green-500 rounded-full flex items-center justify-center">
                <div className="flex space-x-1">
                  <div className="w-1.5 h-4 bg-white rounded"></div>
                  <div className="w-1.5 h-5 bg-white rounded"></div>
                  <div className="w-1.5 h-3 bg-white rounded"></div>
                  <div className="w-1.5 h-6 bg-white rounded"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Placeholder Person 1 */}
          <div
            className={`transition-all duration-1000 ease-out delay-1100 ${
              animationStage >= 2 ? "opacity-100 translate-x-0 scale-100" : "opacity-0 translate-x-0 scale-75"
            }`}
          >
            <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 bg-white rounded-full flex items-center justify-center shadow-xl">
              <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-22 md:h-22 bg-gradient-to-b from-[#E8D5FF] to-[#D1B3FF] rounded-full flex items-center justify-center">
                <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-gray-300 rounded-full flex items-center justify-center">
                  <div className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 bg-gray-400 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute right-1/4 flex items-center space-x-2 sm:space-x-3 md:space-x-4">
          {/* Placeholder Person 2 */}
          <div
            className={`transition-all duration-1000 ease-out delay-1100 ${
              animationStage >= 2 ? "opacity-100 translate-x-0 scale-100" : "opacity-0 translate-x-0 scale-75"
            }`}
          >
            <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 bg-white rounded-full flex items-center justify-center shadow-xl">
              <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-22 md:h-22 bg-gradient-to-b from-[#FFE8E8] to-[#FFD1D1] rounded-full flex items-center justify-center relative">
                <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-gray-200 rounded-full flex items-center justify-center">
                  <div className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 bg-gray-300 rounded-full"></div>
                </div>
                <div className="absolute -top-1 -right-1 text-red-400 text-sm">♥</div>
              </div>
            </div>
          </div>

          {/* Finder */}
          <div
            className={`transition-all duration-1000 ease-out delay-900 ${
              animationStage >= 2 ? "opacity-100 translate-x-0 scale-100" : "opacity-0 translate-x-4 scale-75"
            }`}
          >
            <div className="w-18 h-18 sm:w-20 sm:h-20 md:w-22 md:h-22 bg-white rounded-full flex items-center justify-center shadow-lg">
              <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-18 md:h-18 bg-blue-500 rounded-lg flex items-center justify-center">
                <div className="w-8 h-6 sm:w-9 sm:h-7 md:w-10 md:h-8 bg-white rounded-sm"></div>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div
            className={`transition-all duration-1000 ease-out delay-700 ${
              animationStage >= 2 ? "opacity-100 translate-x-0 scale-100" : "opacity-0 translate-x-8 scale-75"
            }`}
          >
            <div className="w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20 bg-white rounded-full flex items-center justify-center shadow-lg">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-green-500 rounded-full flex items-center justify-center">
                <div className="w-6 h-5 sm:w-7 sm:h-6 md:w-8 md:h-7 bg-white rounded-sm"></div>
              </div>
            </div>
          </div>

          {/* Mail */}
          <div
            className={`transition-all duration-1000 ease-out delay-500 ${
              animationStage >= 2 ? "opacity-100 translate-x-0 scale-100" : "opacity-0 translate-x-12 scale-75"
            }`}
          >
            <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-18 md:h-18 bg-blue-400 rounded-full flex items-center justify-center shadow-lg">
              <div className="w-7 h-5 sm:w-8 sm:h-6 md:w-9 md:h-7 bg-white rounded-sm"></div>
            </div>
          </div>
        </div>

        <div
          className={`absolute inset-0 transition-all duration-1500 ease-out delay-1500 ${
            animationStage >= 3 ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="absolute top-4 left-1/4 w-3 h-3 sm:w-4 sm:h-4 bg-yellow-300 rounded-full opacity-70 animate-pulse"></div>
          <div className="absolute top-8 right-1/4 w-2 h-2 sm:w-3 sm:h-3 bg-green-400 rounded-full opacity-60 animate-pulse delay-300"></div>
          <div className="absolute bottom-6 left-1/3 w-2 h-2 sm:w-3 sm:h-3 bg-blue-300 rounded-full opacity-50 animate-pulse delay-700"></div>
        </div>
      </div>

      {/* Text Content */}
      <div className="relative text-center px-6">
        <h2 className="text-white text-lg sm:text-xl font-medium mb-2">{text.subtitle || "Уеб Дизайн+"}</h2>
        <h1 className="whitespace-pre-line text-white font-bold text-4xl sm:text-5xl md:text-6xl leading-tight mb-8">
          {text.title_line1 || "Едно мощно"} <br className="sm:hidden" />
          {text.title_line2 || "свързано изживяване."}
        </h1>
        <Link href="/tell-us-business">
          <Button className="bg-black text-white hover:bg-gray-800 font-semibold px-8 py-3 rounded-full text-lg">
            {text.cta_button || "Започнете днес"}
          </Button>
        </Link>
      </div>
    </section>
  )
}
