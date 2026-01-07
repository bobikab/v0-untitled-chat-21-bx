"use client"

import { Check, ArrowRight } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import Navigation from "@/components/navigation"
import AppleFooter from "@/components/apple-footer"
import { useSearchParams } from "next/navigation"
import { Suspense } from "react"

function SuccessContent() {
  const searchParams = useSearchParams()
  const orderNumber = searchParams.get("order")

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="text-center">
        {/* Success Icon */}
        <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-8">
          <Check className="h-10 w-10 text-white" />
        </div>

        {/* Success Message */}
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Плащането е успешно!</h1>
        <p className="text-xl text-gray-600 mb-8">Благодарим ви за поръчката. Вашите домейни са обработени успешно.</p>

        {/* Order Details */}
        <div className="bg-gray-50 rounded-lg p-6 mb-8 max-w-md mx-auto">
          <h3 className="text-lg font-semibold mb-4">Детайли за поръчката</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Номер на поръчката:</span>
              <span className="font-mono">#{orderNumber || "N/A"}</span>
            </div>
            <div className="flex justify-between">
              <span>Дата:</span>
              <span>{new Date().toLocaleDateString("bg-BG")}</span>
            </div>
            <div className="flex justify-between">
              <span>Статус:</span>
              <span className="text-green-600 font-medium">Завършена</span>
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="bg-blue-50 rounded-lg p-6 mb-8">
          <h3 className="text-lg font-semibold text-blue-900 mb-4">Следващи стъпки</h3>
          <ul className="text-left text-blue-800 space-y-2">
            <li className="flex items-start">
              <ArrowRight className="h-4 w-4 mt-1 mr-2 flex-shrink-0" />
              Ще получите имейл с потвърждение в рамките на няколко минути
            </li>
            <li className="flex items-start">
              <ArrowRight className="h-4 w-4 mt-1 mr-2 flex-shrink-0" />
              Вашите домейни ще бъдат активирани в рамките на 24 часа
            </li>
            <li className="flex items-start">
              <ArrowRight className="h-4 w-4 mt-1 mr-2 flex-shrink-0" />
              Можете да управлявате домейните си от вашия акаунт
            </li>
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white">
            <Link href="/account">Виж моя акаунт</Link>
          </Button>
          <Button asChild variant="outline" className="bg-transparent">
            <Link href="/">Към началната страница</Link>
          </Button>
        </div>

        {/* Support */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-2">Нужна ви е помощ?</p>
          <Link href="/contact" className="text-blue-600 hover:text-blue-800">
            Свържете се с нашия екип за поддръжка
          </Link>
        </div>
      </div>
    </div>
  )
}

export default function PaymentSuccessPage() {
  return (
    <>
      <Navigation solidWhite={true} />
      <div className="min-h-screen bg-white pt-[44px]">
        <Suspense
          fallback={
            <div className="max-w-4xl mx-auto px-4 py-16 text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            </div>
          }
        >
          <SuccessContent />
        </Suspense>
      </div>
      <AppleFooter />
    </>
  )
}
