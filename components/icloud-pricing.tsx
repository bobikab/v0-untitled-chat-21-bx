import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export function ICloudPricing() {
  return (
    <section className="w-full bg-gradient-to-r from-[#007AFF] to-[#66B2FF] py-16 md:py-24 lg:py-32 text-white">
      <div className="container mx-auto px-4 md:px-6">
        {/* Description Text */}
        <p className="max-w-3xl mx-auto text-center text-base md:text-lg leading-relaxed mb-12 font-semibold">
          <span className="text-white">Нашите уеб услуги</span>
          <span className="text-white/80">
            {" "}
            са вградени в всеки проект. Те пазят вашите дизайни, файлове, данни и още много безопасни, автоматично
            архивирани и достъпни навсякъде - с безплатна консултация. Когато се обърнете към нас за Уеб Дизайн+,
            получавате още повече функционалности, уникални решения за вашия бизнес и подобрени функции за сигурност,
            които защитават вас и вашите данни. Това е цялата мощ на уеб дизайна. Плюс.
          </span>
          <sup>1</sup>
        </p>

        {/* Pricing Cards */}
        <div className="grid gap-6 md:grid-cols-3 max-w-5xl mx-auto mb-12">
          <Card className="bg-white text-gray-800 rounded-3xl shadow-lg overflow-hidden">
            <CardHeader className="text-center pt-6 pb-4">
              <CardTitle className="text-sm font-semibold text-gray-500">Лендинг Страници</CardTitle>
              <h3 className="text-3xl font-bold mt-2">500лв/проект</h3>
            </CardHeader>
            <CardContent className="text-center pb-6">
              <p className="text-5xl font-bold mb-4">Базов</p>
              <p className="text-sm text-gray-600 mb-6">Професионални лендинг страници за вашия бизнес.</p>
              <Link href="/tell-us-business">
                <Button className="bg-[#007AFF] text-white hover:bg-[#0066CC] font-semibold px-6 py-2 rounded-full">
                  Започнете
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="bg-white text-gray-800 rounded-3xl shadow-lg overflow-hidden">
            <CardHeader className="text-center pt-6 pb-4">
              <CardTitle className="text-sm font-semibold text-gray-500">Уеб Сайтове</CardTitle>
              <h3 className="text-3xl font-bold mt-2">1500лв/проект</h3>
            </CardHeader>
            <CardContent className="text-center pb-6">
              <p className="text-5xl font-bold mb-4">Стандарт</p>
              <p className="text-sm text-gray-600 mb-6">Пълнофункционални уеб сайтове с модерен дизайн.</p>
              <Link href="/tell-us-business">
                <Button className="bg-[#007AFF] text-white hover:bg-[#0066CC] font-semibold px-6 py-2 rounded-full">
                  Започнете
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="bg-white text-gray-800 rounded-3xl shadow-lg overflow-hidden">
            <CardHeader className="text-center pt-6 pb-4">
              <CardTitle className="text-sm font-semibold text-gray-500">Е-магазини</CardTitle>
              <h3 className="text-3xl font-bold mt-2">3000лв/проект</h3>
            </CardHeader>
            <CardContent className="text-center pb-6">
              <p className="text-5xl font-bold mb-4">Премиум</p>
              <p className="text-sm text-gray-600 mb-6">
                Пълнофункционални електронни магазини с всички необходими функции.
              </p>
              <Link href="/tell-us-business">
                <Button className="bg-[#007AFF] text-white hover:bg-[#0066CC] font-semibold px-6 py-2 rounded-full">
                  Започнете
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Footer Text and Compare Button */}
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-sm text-white/90 mb-6">
            Всеки план включва UX дизайн, респонсив дизайн, SEO оптимизация, хостинг поддръжка и техническа поддръжка.
            Допълнителните планове имат още повече функционалности.
          </p>
          <Button className="bg-black text-white hover:bg-gray-800 font-semibold px-8 py-3 rounded-full text-lg">
            Сравнете всички планове
          </Button>
        </div>
      </div>
    </section>
  )
}
