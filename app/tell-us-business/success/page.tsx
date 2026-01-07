"use client"

import Navigation from "@/components/navigation"
import { CheckCircle } from "lucide-react"
import Link from "next/link"

export default function BusinessInquirySuccessPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      <main className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Success Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-50 mb-6">
              <CheckCircle className="text-green-500" size={48} strokeWidth={2} />
            </div>
            <h1 className="text-4xl md:text-5xl font-semibold mb-4 text-gray-900">Благодарим ви!</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Вашето запитване беше изпратено успешно.
            </p>
          </div>

          {/* What's Next Section */}
          <div className="bg-gray-50 rounded-2xl p-8 mb-8">
            <h2 className="text-2xl font-semibold mb-6 text-center text-gray-900">Какво следва?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 mb-4">
                  <span className="text-xl font-semibold text-blue-600">1</span>
                </div>
                <h3 className="font-medium mb-2 text-gray-900">Потвърждение по имейл</h3>
                <p className="text-sm text-gray-600">Ще получите имейл с потвърждение на вашето запитване</p>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 mb-4">
                  <span className="text-xl font-semibold text-blue-600">2</span>
                </div>
                <h3 className="font-medium mb-2 text-gray-900">Преглед на запитването</h3>
                <p className="text-sm text-gray-600">
                  Нашият екип ще прегледа вашето запитване и нуждите на вашия бизнес
                </p>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 mb-4">
                  <span className="text-xl font-semibold text-blue-600">3</span>
                </div>
                <h3 className="font-medium mb-2 text-gray-900">Свържем се с вас</h3>
                <p className="text-sm text-gray-600">
                  Член на екипа на BeNeXt Business ще ви се обади в рамките на 1-2 работни дни
                </p>
              </div>
            </div>
          </div>

          {/* Additional Info */}
          <div className="bg-white border border-gray-200 rounded-2xl p-8 mb-8">
            <h3 className="text-xl font-semibold mb-4 text-gray-900">Междувременно</h3>
            <p className="text-gray-600 mb-6">
              Докато чакате нашия отговор, можете да разгледате нашите продукти и решения за бизнеса.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/"
                className="inline-flex items-center justify-center bg-blue-400 hover:bg-blue-500 text-white py-3 px-8 rounded-full text-base font-semibold transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105"
              >
                Разгледай продуктите
              </Link>
              <Link
                href="/all"
                className="inline-flex items-center justify-center bg-white hover:bg-gray-50 text-blue-600 border-2 border-blue-600 py-3 px-8 rounded-full text-base font-semibold transition-all duration-200"
              >
                Виж всички категории
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div className="text-center text-gray-600">
            <p className="mb-2">Имате спешен въпрос?</p>
            <p>
              Свържете се с нас на{" "}
              <a href="mailto:business@benext.bg" className="text-blue-600 hover:underline">
                business@benext.bg
              </a>
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
