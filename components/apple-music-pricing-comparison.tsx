import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckIcon } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import NextLogo from "@/components/next-logo"
import type {
  SubscriptionsPricingHeader,
  SubscriptionsComparisonPlan,
  SubscriptionsPricingFeature,
  SubscriptionsPromotionalCard,
  SubscriptionsStudentBanner,
} from "@/lib/subscriptions-data"

interface AppleMusicPricingComparisonProps {
  header: SubscriptionsPricingHeader
  plans: SubscriptionsComparisonPlan[]
  features: SubscriptionsPricingFeature[]
  promotionalCards: SubscriptionsPromotionalCard[]
  studentBanner: SubscriptionsStudentBanner
}

export default function AppleMusicPricingComparison({
  header,
  plans,
  features,
  promotionalCards,
  studentBanner,
}: AppleMusicPricingComparisonProps) {
  const hostingFeatures = [
    {
      id: 1,
      feature_text: "Над 500 GB SSD хранилище и повече от 30 предварително конфигурирани приложения",
      student_plan: true,
      individual_plan: true,
      family_plan: true,
    },
    {
      id: 2,
      feature_text: "Заявете всеки домейн, поддомейн или email просто като поискате от техническата поддръжка",
      student_plan: true,
      individual_plan: true,
      family_plan: true,
    },
    {
      id: 3,
      feature_text: "Безплатен пробен период без ангажимент¹⁰",
      student_plan: true,
      individual_plan: true,
      family_plan: true,
    },
    {
      id: 4,
      feature_text: "Неограничен bandwidth и трафик",
      student_plan: true,
      individual_plan: true,
      family_plan: true,
    },
    {
      id: 5,
      feature_text: "Безплатни SSL сертификати и автоматично подновяване",
      student_plan: true,
      individual_plan: true,
      family_plan: true,
    },
    {
      id: 6,
      feature_text: "Достъпен на всички устройства чрез уеб панел",
      student_plan: true,
      individual_plan: true,
      family_plan: true,
    },
    {
      id: 7,
      feature_text: "NeXT Мониторинг приложение — включващо най-голямата система за проследяване на uptime в света",
      student_plan: false,
      individual_plan: true,
      family_plan: true,
    },
    {
      id: 8,
      feature_text: "Достъпен на други поддържани устройства и платформи",
      student_plan: false,
      individual_plan: true,
      family_plan: true,
    },
    {
      id: 9,
      feature_text: "99.99% Uptime гаранция с компенсация",
      student_plan: false,
      individual_plan: true,
      family_plan: true,
    },
    {
      id: 10,
      feature_text: "Пълен каталог с безплатни backup-и",
      student_plan: false,
      individual_plan: true,
      family_plan: true,
    },
    {
      id: 11,
      feature_text: "Автоматични обновления и патчове за сигурност⁵",
      student_plan: false,
      individual_plan: true,
      family_plan: true,
    },
    {
      id: 12,
      feature_text:
        "Качете 100+ сайта в библиотеката, достъп до целия акаунт от всяко устройство, работете онлайн или офлайн",
      student_plan: false,
      individual_plan: true,
      family_plan: true,
    },
    {
      id: 13,
      feature_text: "Вижте какво управляват вашите екипни членове",
      student_plan: false,
      individual_plan: false,
      family_plan: true,
    },
    {
      id: 14,
      feature_text: "Неограничен достъп за до шест членове на екипа",
      student_plan: false,
      individual_plan: false,
      family_plan: true,
    },
    {
      id: 15,
      feature_text: "Персонална инфраструктура за всеки член на екипа",
      student_plan: false,
      individual_plan: false,
      family_plan: true,
    },
    {
      id: 16,
      feature_text: "Персонализирани препоръки за всеки член на екипа",
      student_plan: false,
      individual_plan: false,
      family_plan: true,
    },
  ]

  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <NextLogo className="w-8 h-8" />
          </div>
          <h2 className="text-5xl font-bold text-[#1d1d1f] mb-4">
            Изберете перфектния
            <br />
            хостинг план
          </h2>
          <p className="text-lg text-[#86868b] mb-8">Гъвкави решения за всяка нужда и бюджет.</p>
          <p className="text-sm text-[#86868b] mb-12">Всички планове включват 30 дни гаранция за връщане на парите.</p>
        </div>

        {/* Feature Comparison Table */}
        <div className="overflow-x-auto mb-20">
          <div className="bg-gray-100 overflow-hidden">
            <div className="grid grid-cols-4 gap-4 p-6 bg-gray-100 border-b border-white">
              <div></div>
              <div className="text-center">
                <h3 className="text-xl font-bold text-[#1d1d1f] mb-1">Стартов</h3>
                <p className="text-lg text-[#86868b] mb-4">9,99 лв./месец</p>
                <Link href="/tell-us-business">
                  <Button className="bg-[#fa2d55] hover:bg-[#e0284c] text-white rounded-full px-6 py-3 text-sm font-medium w-full">
                    Започнете
                  </Button>
                </Link>
              </div>
              <div className="text-center">
                <h3 className="text-xl font-bold text-[#1d1d1f] mb-1">Професионален</h3>
                <p className="text-lg text-[#86868b] mb-4">29,99 лв./месец</p>
                <Link href="/tell-us-business">
                  <Button className="bg-[#fa2d55] hover:bg-[#e0284c] text-white rounded-full px-6 py-3 text-sm font-medium w-full">
                    Изберете
                  </Button>
                </Link>
              </div>
              <div className="text-center">
                <h3 className="text-xl font-bold text-[#1d1d1f] mb-1">Бизнес</h3>
                <p className="text-lg text-[#86868b] mb-4">99,99 лв./месец</p>
                <Link href="/tell-us-business">
                  <Button className="bg-[#fa2d55] hover:bg-[#e0284c] text-white rounded-full px-6 py-3 text-sm font-medium w-full">
                    Започнете
                  </Button>
                </Link>
              </div>
            </div>

            <div className="divide-y divide-white">
              {hostingFeatures.map((feature) => (
                <div key={feature.id} className="grid grid-cols-4 gap-4 p-6 hover:bg-gray-200">
                  <div className="font-medium text-[#1d1d1f]">{feature.feature_text}</div>
                  <div className="text-center">
                    {feature.student_plan && <CheckIcon className="w-5 h-5 text-[#fa2d55] mx-auto" />}
                  </div>
                  <div className="text-center">
                    {feature.individual_plan && <CheckIcon className="w-5 h-5 text-[#fa2d55] mx-auto" />}
                  </div>
                  <div className="text-center">
                    {feature.family_plan && <CheckIcon className="w-5 h-5 text-[#fa2d55] mx-auto" />}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <Card className="bg-white overflow-hidden">
            <CardContent className="p-8 text-center flex flex-col items-center">
              <div className="flex items-center justify-center gap-2 mb-4">
                <NextLogo className="w-6 h-6" />
                <span className="text-2xl font-semibold text-[#1d1d1f]">Хостинг</span>
              </div>
              <h3 className="text-3xl font-bold text-[#1d1d1f] mb-4">
                Вземете 3 месеца NeXT Хостинг безплатно с отговарящи на условията устройства.
              </h3>
              <div className="flex gap-4 mb-8">
                <Link href="#" className="text-[#0071e3] hover:underline">
                  Научете повече ›
                </Link>
              </div>
              <Image
                src="/images/design-mode/web-hosting-company.jpeg"
                alt="NeXT Хостинг"
                width={300}
                height={200}
                className="rounded-lg"
              />
            </CardContent>
          </Card>
          <Card className="bg-white overflow-hidden">
            <CardContent className="p-8 text-center flex flex-col items-center">
              <div className="flex items-center justify-center gap-2 mb-4">
                <NextLogo className="w-6 h-6" />
                <span className="text-2xl font-semibold text-[#1d1d1f]">Комплект</span>
              </div>
              <h3 className="text-3xl font-bold text-[#1d1d1f] mb-4">
                Обединете до 6 NeXT услуги. И се насладете на повече за по-малко.
              </h3>
              <div className="flex gap-4 mb-8">
                <Link href="#" className="text-[#0071e3] hover:underline">
                  Изпробвайте безплатно³
                </Link>
                <Link href="#" className="text-[#0071e3] hover:underline">
                  Научете повече ›
                </Link>
              </div>
              <div className="grid grid-cols-3 gap-4">
                {[
                  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/best-dedicated-server-hosting-1300x620-1-YaTUvikgE54CfTs73bAOGgW0tDVDQy.jpg",
                  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/greenhosting6_green-20h8W7Q6iRdStjS5lKxnEYpQ948wZO.webp",
                  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/5-things-web-hosting-feature-1024x768-pcxQwX7z6Jh12wWf9jT8Zs9y4M6OQr.jpg",
                  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Paris_servers_DSC00190-5FeZAtQaGKSUPpuLi8kcYObpj6sbuU.jpg",
                  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/web-hosting-company-aEWV4Tz1WwY6eF4rcpkoJ2fYj3KyoY.jpeg",
                  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/best-dedicated-server-hosting-1300x620-1-YaTUvikgE54CfTs73bAOGgW0tDVDQy.jpg",
                ].map((imgUrl, idx) => (
                  <Image
                    key={idx}
                    src={imgUrl || "/placeholder.svg"}
                    alt={`Service ${idx + 1}`}
                    width={64}
                    height={64}
                    className="rounded-xl"
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div
          className="relative py-12 px-8 text-white text-center overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${studentBanner.gradient_start} 0%, ${studentBanner.gradient_end} 100%)`,
          }}
        >
          <h3 className="text-4xl font-bold mb-4">
            Специални цени
            <br />
            за стартиращи проекти
          </h3>
          <Link href="/tell-us-business">
            <Button className="bg-white text-black hover:bg-gray-100 rounded-full px-8 py-3 text-lg font-medium mb-4">
              Вижте офертите
            </Button>
          </Link>
          <Link href="#" className="text-white underline text-lg hover:no-underline">
            Научете как да кандидатствате
          </Link>
        </div>
      </div>
    </section>
  )
}
