"use client"

import Navigation from "@/components/navigation"
import AppleFooter from "@/components/apple-footer"
import { useEffect, useState } from "react"
import ComplianceCard from "@/components/compliance-card"

export default function CompliancePage() {
  const [isSticky, setIsSticky] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY
      // Adjust this value based on the height of your main navigation
      if (offset > 60) {
        // Assuming main nav is around 60px tall
        setIsSticky(true)
      } else {
        setIsSticky(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation forceWhite={true} /> {/* Assuming a light background for this page */}
      {/* Secondary Navigation */}
      <nav className={`w-full bg-white border-b border-gray-200 z-20 ${isSticky ? "sticky top-0 shadow-sm" : ""}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ul className="flex justify-center space-x-8 py-3 text-sm font-semibold text-gray-600">
            <li>
              <a href="#training" className="hover:text-blue-600">
                Обучение
              </a>
            </li>
            <li>
              <a href="#policies" className="hover:text-blue-600">
                Политики
              </a>
            </li>
            <li>
              <a href="#third-parties" className="hover:text-blue-600">
                Трети страни
              </a>
            </li>
            <li>
              <a href="#speak-up" className="hover:text-blue-600">
                Говорете
              </a>
            </li>
          </ul>
        </div>
      </nav>
      {/* Hero Section */}
      <section className="bg-white py-20 md:py-28 lg:py-36 text-center px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8 text-gray-900">Етика и съответствие</h1>
          <p className="text-lg md:text-xl lg:text-2xl text-gray-700 mb-10 leading-relaxed">
            Bulgare осъществява бизнеса си етично, честно и в пълно съответствие със закона. Вярваме, че начинът, по
            който се държим, е от решаващо значение за успеха на Bulgare в създаването на най-добрите продукти в света.
            Нашите политики за съответствие и бизнес поведение са основни за начина, по който правим бизнес и как
            прилагаме нашите ценности всеки ден.
          </p>
          <blockquote className="text-2xl md:text-3xl lg:text-4xl font-semibold italic text-gray-800 mb-4">
            „Правим правилното нещо, дори когато не е лесно.“
          </blockquote>
          <p className="text-lg md:text-xl text-gray-600">Тим Кук</p>
        </div>
      </section>
      {/* Compliance Cards Section */}
      <section className="bg-white py-16 md:py-24 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 gap-8">
          <ComplianceCard
            title="Нашата политика за бизнес поведение"
            subtitle="Честност, уважение, поверителност и съответствие"
            imageUrl="/placeholder.svg?height=400&width=600"
            imageAlt="Модерен интериор на магазин Bulgare"
          />
          <ComplianceCard
            title="Да бъдем отговорни"
            imageUrl="/placeholder.svg?height=400&width=600"
            imageAlt="Хора, работещи заедно в офис"
          />
        </div>
      </section>
      <AppleFooter />
    </div>
  )
}
