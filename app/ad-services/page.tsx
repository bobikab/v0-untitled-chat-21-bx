import Navigation from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Pause, ChevronDown } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Рекламни Дейности и Услуги | Рекламна Агенция NeXT | Създаване на Съдържание",
  description:
    "Водеща рекламна агенция в България. Създаваме професионално рекламно съдържание - текстове, снимки, банери, видео реклами. Рекламни дейности за Facebook, Instagram, Google Ads, TikTok, LinkedIn. Дигитален маркетинг с доказани резултати.",
  keywords: [
    "рекламни дейности",
    "рекламни агенции",
    "рекламна агенция",
    "създаване на съдържание",
    "рекламно съдържание",
    "текстове за реклами",
    "банери за реклами",
    "видео реклами",
    "дизайн на реклами",
    "Facebook реклами",
    "Instagram реклами",
    "Google Ads",
    "TikTok реклами",
    "LinkedIn реклами",
    "дигитален маркетинг",
    "социални медии реклами",
    "рекламни кампании",
    "управление на реклами",
    "изработка на реклами",
    "професионални реклами",
    "рекламни услуги",
    "маркетингова агенция",
    "онлайн реклама",
    "дигитална реклама",
    "ангажираност в социалните медии",
    "рекламна стратегия",
    "креативни реклами",
    "рекламни материали",
    "графичен дизайн за реклами",
    "копирайтинг",
  ],
  openGraph: {
    title: "Рекламни Дейности и Услуги | Рекламна Агенция NeXT",
    description:
      "Професионална рекламна агенция за създаване на съдържание - текстове, снимки, банери, видео реклами. Рекламни дейности за всички платформи.",
    type: "website",
    locale: "bg_BG",
  },
  alternates: {
    canonical: "https://yourdomain.com/ad-services",
  },
}

export default function AdServicesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AdvertisingAgency",
    name: "NeXT Рекламна Агенция",
    description: "Професионална рекламна агенция за създаване на рекламно съдържание и управление на рекламни кампании",
    url: "https://yourdomain.com/ad-services",
    serviceType: [
      "Рекламни дейности",
      "Създаване на съдържание",
      "Дигитален маркетинг",
      "Социални медии реклами",
      "Видео реклами",
      "Графичен дизайн",
    ],
    areaServed: {
      "@type": "Country",
      name: "България",
    },
    offers: [
      {
        "@type": "Offer",
        name: "Стартов Пакет",
        description: "Основно рекламно съдържание за малки бизнеси",
        category: "Рекламни услуги",
      },
      {
        "@type": "Offer",
        name: "Професионален Пакет",
        description: "Пълен пакет с видео реклами и управление на кампании",
        price: "499",
        priceCurrency: "BGN",
        category: "Рекламни дейности",
      },
      {
        "@type": "Offer",
        name: "Корпоративен Пакет",
        description: "Комплексни рекламни решения с персонализирана стратегия",
        category: "Дигитален маркетинг",
      },
    ],
  }

  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Navigation */}
      <Navigation />

      {/* Page Header */}
      <div className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <h1 className="text-2xl font-semibold">Рекламни Дейности и Услуги</h1>
          <Link href="/tell-us-business">
            <Button className="bg-[#c4f542] text-black hover:bg-[#b5e632] font-medium rounded-full px-6">
              Започнете сега
            </Button>
          </Link>
        </div>
      </div>

      {/* App Notification Bar */}
      <div className="bg-gray-100 py-3">
        <div className="mx-auto flex items-center justify-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-pink-500 via-purple-500 to-blue-500">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-black">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="8" stroke="#FF0080" strokeWidth="2" />
                <circle cx="12" cy="12" r="5" stroke="#00FF00" strokeWidth="2" />
                <circle cx="12" cy="12" r="2" stroke="#00D4FF" strokeWidth="2" fill="#00D4FF" />
              </svg>
            </div>
          </div>
          <p className="text-sm text-gray-900">Създаваме съдържание, което ангажира.</p>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative h-[calc(100vh-180px)] min-h-[600px] overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/design-mode/bus-20200625073244216.jpg"
            alt="Рекламна агенция за създаване на съдържание - текстове, снимки, банери, видео реклами"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>

        {/* Content */}
        <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
          {/* Logo */}
          <div className="mb-8 flex items-center gap-2">
            <Image src="/next-logo.png" alt="NeXT Рекламна Агенция" width={32} height={32} className="h-8 w-8" />
            <span className="text-3xl font-semibold text-white">Рекламни Дейности</span>
          </div>

          <h2 className="mb-12 max-w-4xl text-6xl font-bold leading-tight text-white md:text-7xl lg:text-8xl">
            Създаваме рекламно съдържание.
            <br />
            Генерираме резултати.
          </h2>

          {/* CTA Button */}
          <Link href="/tell-us-business">
            <Button className="bg-[#c4f542] text-black hover:bg-[#b5e632] text-lg font-medium rounded-full px-10 py-6 h-auto">
              Започнете сега
            </Button>
          </Link>
        </div>

        {/* Pause Button */}
        <button
          className="absolute bottom-8 right-8 flex h-12 w-12 items-center justify-center rounded-full bg-black/50 backdrop-blur-sm transition-colors hover:bg-black/70"
          aria-label="Pause video"
        >
          <Pause className="h-6 w-6 text-white" />
        </button>
      </section>

      {/* Features and Pricing Section */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16 space-y-8 text-center">
            <p className="text-3xl leading-relaxed text-gray-900">
              <span className="font-semibold text-black">Професионална рекламна агенция</span>
              <span className="text-gray-600"> за създаване на текстове, снимки и банери.</span>
              <br />
              <span className="text-gray-600">Всяко рекламно съдържание е оптимизирано за </span>
              <span className="font-semibold text-black">максимална ангажираност</span>
              <span className="text-gray-600">.</span>
            </p>

            <p className="text-3xl leading-relaxed text-gray-900">
              <span className="font-semibold text-black">Видео реклами и графичен дизайн</span>
              <span className="text-gray-600"> за всички платформи -</span>
              <br />
              <span className="text-gray-600">Facebook реклами, Instagram реклами, Google Ads, TikTok и </span>
              <span className="font-semibold text-black">LinkedIn реклами</span>
              <span className="text-gray-600">.</span>
            </p>

            <p className="text-3xl leading-relaxed text-gray-900">
              <span className="font-semibold text-black">Рекламни кампании и дигитален маркетинг</span>
              <span className="text-gray-600"> с доказани резултати и</span>
              <br />
              <span className="text-gray-600">детайлна аналитика за </span>
              <span className="font-semibold text-black">постоянна оптимизация</span>
              <span className="text-gray-600">.</span>
              <sup className="text-lg">1</sup>
            </p>
          </div>

          {/* Pricing Tiers */}
          <div className="grid gap-8 md:grid-cols-3">
            {/* Starter Package */}
            <div className="flex flex-col items-center rounded-2xl bg-white p-8 text-center shadow-sm">
              <h3 className="mb-4 text-2xl font-semibold text-black">Стартов Пакет</h3>
              <p className="mb-8 text-gray-600 leading-relaxed">
                Идеален за малки бизнеси. Включва основно съдържание - текстове, снимки и банери за социални медии.
                <sup>2</sup>
              </p>
              <Link href="/tell-us-business" className="mt-auto">
                <Button className="bg-[#c4f542] text-black hover:bg-[#b5e632] font-medium rounded-full px-8">
                  Поръчайте сега
                </Button>
              </Link>
            </div>

            {/* Professional Package */}
            <div className="flex flex-col items-center rounded-2xl bg-white p-8 text-center shadow-sm">
              <h3 className="mb-4 text-2xl font-semibold text-black">Професионален</h3>
              <p className="mb-8 text-gray-600 leading-relaxed">
                Пълен пакет с видео реклами, дизайни и управление на кампании. Месечна цена от 499 лв или годишно за
                4999 лв.
                <sup>3</sup>
              </p>
              <Link href="/tell-us-business" className="mt-auto">
                <Button className="bg-[#c4f542] text-black hover:bg-[#b5e632] font-medium rounded-full px-8">
                  Изберете план
                </Button>
              </Link>
            </div>

            {/* Enterprise Package */}
            <div className="flex flex-col items-center rounded-2xl bg-white p-8 text-center shadow-sm">
              <h3 className="mb-4 text-2xl font-semibold text-black">Корпоративен</h3>
              <p className="mb-8 text-gray-600 leading-relaxed">
                Комплексни рекламни решения с персонализирана стратегия, аналитика и постоянна оптимизация.
                <sup>3</sup>
              </p>
              <div className="mt-auto flex flex-col gap-3 sm:flex-row">
                <Link href="/tell-us-business">
                  <Button className="bg-[#c4f542] text-black hover:bg-[#b5e632] font-medium rounded-full px-6">
                    Свържете се
                  </Button>
                </Link>
                <Link href="/tell-us-business">
                  <Button variant="outline" className="rounded-full px-6 border-gray-300 bg-transparent">
                    Научете повече
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="relative overflow-hidden rounded-3xl bg-white shadow-xl">
            <Image
              src="/images/design-mode/google-banner-size-options.png"
              alt="Размери на рекламни банери за Google Ads - мобилни устройства и компютри"
              width={1600}
              height={600}
              className="w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex items-center justify-center">
            <Image
              src="/images/design-mode/image-20-1.png"
              alt="Управление на рекламни кампании в Google Ads с метрики и статистики"
              width={800}
              height={400}
              className="max-w-3xl"
            />
          </div>
        </div>
      </section>

      {/* More Ways Section */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-16 text-center text-5xl font-bold text-black md:text-6xl">
            Повече начини за успешни рекламни дейности.
          </h2>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-[3rem] bg-gray-100 p-12">
              <div className="space-y-8">
                <div>
                  <h3 className="mb-4 text-2xl font-semibold text-black">
                    Изберете вашата рекламна платформа.{" "}
                    <span className="font-normal text-gray-600">
                      Facebook реклами, Instagram реклами, Google Ads, TikTok реклами и LinkedIn реклами. Управлявайте
                      всички рекламни кампании от едно място с детайлна аналитика и оптимизация в реално време.
                    </span>
                  </h3>
                </div>

                {/* Platform Images Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="overflow-hidden rounded-2xl bg-gray-200">
                    <Image
                      src="/images/design-mode/Untitled20design20-202023-05-19T101321.483.png"
                      alt="Facebook Ads Manager - управление на Facebook реклами"
                      width={300}
                      height={300}
                      className="h-64 w-full object-cover"
                    />
                    <p className="py-4 text-center text-lg font-medium text-black">Facebook Реклами</p>
                  </div>
                  <div className="overflow-hidden rounded-2xl bg-gray-200">
                    <Image
                      src="/images/design-mode/D5USjk8LTrb0JO4R_hr8TvR2YMlDzwRIj8SsP1lhWXthd5LA4oUHXb68j67o1mrAieLX4cfvzgg6IB8vphk52IRA-9kQdJadJ8UFGmvFt8d2XO3BLIbfNkwax1JWkIv3Z8EycPg4JQ6NkaJj69UR7iQ.png"
                      alt="Google Ads кампании и статистики за онлайн реклама"
                      width={300}
                      height={300}
                      className="h-64 w-full object-cover"
                    />
                    <p className="py-4 text-center text-lg font-medium text-black">Google Ads</p>
                  </div>
                  <div className="overflow-hidden rounded-2xl bg-gray-200">
                    <Image
                      src="/images/design-mode/2460154_Blogfeaturedimage-LinkedInads_093024.webp"
                      alt="LinkedIn реклами и B2B таргетиране"
                      width={300}
                      height={300}
                      className="h-64 w-full object-cover"
                    />
                    <p className="py-4 text-center text-lg font-medium text-black">LinkedIn Реклами</p>
                  </div>
                  <div className="overflow-hidden rounded-2xl bg-gray-200">
                    <Image
                      src="/images/design-mode/686b7db84aee5acbf1061776_Meta%20Ads%20Manager%20-%20Connect%20assets.png"
                      alt="Instagram реклами чрез Meta Business Suite"
                      width={300}
                      height={300}
                      className="h-64 w-full object-cover"
                    />
                    <p className="py-4 text-center text-lg font-medium text-black">Instagram Реклами</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Pick Your Budget Container */}
            <div className="rounded-[3rem] bg-gray-100 p-12">
              <div className="flex h-full flex-col justify-between space-y-8">
                <div>
                  <h3 className="mb-4 text-2xl font-semibold text-black">
                    Изберете вашия рекламен бюджет.{" "}
                    <span className="font-normal text-gray-600">
                      От 200 до 20000 лева месечно за рекламни дейности. Гъвкави планове с пълна прозрачност и детайлни
                      отчети за всяка изразходвана лева.
                    </span>
                  </h3>
                </div>

                {/* Large Budget Display */}
                <div className="flex items-center justify-center py-12">
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-4">
                      <span className="text-[120px] font-bold leading-none text-black">500</span>
                      <div className="flex flex-col gap-2">
                        <div className="h-4 w-4 rounded-full bg-black"></div>
                        <div className="h-3 w-3 rounded-full bg-black"></div>
                      </div>
                    </div>
                    <p className="mt-4 text-4xl font-semibold text-black">ЛВ</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Explore New Content Section */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-12 text-center text-4xl font-bold text-black md:text-5xl">
            Разгледайте нови рекламни формати и дизайни всяка седмица:
          </h2>

          <div className="relative">
            <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
              {/* Content Card 1 */}
              <div className="flex-shrink-0">
                <div className="w-96 overflow-hidden rounded-3xl bg-gradient-to-br from-blue-700 to-blue-900">
                  <div className="relative h-64">
                    <Image
                      src="/images/design-mode/LinkedIn-Sales-Navigator-500.jpg"
                      alt="LinkedIn Sales Navigator за B2B реклами"
                      width={600}
                      height={400}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <div className="mt-4">
                  <p className="text-sm text-gray-600">B2B Реклами</p>
                  <p className="text-lg font-medium text-black">LinkedIn Таргетиране</p>
                </div>
              </div>
            </div>

            {/* Pause Button */}
            <button
              className="absolute bottom-8 right-8 flex h-12 w-12 items-center justify-center rounded-full bg-white/80 backdrop-blur-sm transition-colors hover:bg-white"
              aria-label="Pause carousel"
            >
              <Pause className="h-6 w-6 text-gray-700" />
            </button>
          </div>
        </div>
      </section>

      {/* Custom Plans Section */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-12 text-center text-5xl font-bold text-black md:text-6xl">
            Намерете рекламна стратегия, която работи за вас.
            <br />И с вашия бизнес.
          </h2>

          <div className="rounded-[3rem] bg-gray-100 p-12 md:p-16">
            <div className="grid items-center gap-12 md:grid-cols-2">
              {/* Image */}
              <div className="flex justify-center">
                <Image
                  src="/images/design-mode/2460154_Blogfeaturedimage-LinkedInads_093024.webp"
                  alt="Персонализирани рекламни планове и маркетингови стратегии"
                  width={600}
                  height={700}
                  className="max-w-md rounded-2xl"
                />
              </div>

              <div className="space-y-6">
                <div className="inline-block rounded-full bg-gray-300 px-4 py-2">
                  <span className="text-sm font-medium text-gray-700">Ново</span>
                </div>

                <div className="space-y-4">
                  <p className="text-lg leading-relaxed text-gray-900">
                    <span className="font-semibold text-black">
                      Персонализирани рекламни планове, които разбират вашите нужди.
                    </span>{" "}
                    <span className="text-gray-600">
                      Започнете с рекламна стратегия за дигитален маркетинг, създадена специално за вашия бизнес. Нашата
                      рекламна агенция автоматично генерира предварително изградени планове въз основа на вашата
                      индустрия и целева аудитория. Използвайте нашите рекламни услуги, за да изградите присъствие в
                      социалните медии, след което го поддържайте със стратегии за растеж – или изградете своя собствена
                      рекламна кампания. Ще намерите всичко необходимо за успешни рекламни дейности.
                    </span>
                    <sup className="text-sm text-gray-600">4</sup>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Section */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-12 text-center text-5xl font-bold text-black md:text-6xl">
            Метрики за рекламни кампании, които ви държат в крак.
          </h2>

          <div className="rounded-[3rem] bg-gray-100 p-12 md:p-16">
            <div className="space-y-8">
              <p className="text-lg leading-relaxed text-gray-900">
                <span className="font-semibold text-black">
                  Супер заредете вашите рекламни дейности с NeXT Analytics.
                </span>{" "}
                <span className="text-gray-600">
                  Получавайте метрики в реално време и прогрес на вашите рекламни кампании за дигитален маркетинг, за да
                  останете информирани и мотивирани, докато растете. Проследявайте импресии, кликове, конверсии и ROI на
                  всички ваши реклами на едно място.
                </span>
              </p>

              <div className="flex justify-center">
                <Image
                  src="/images/design-mode/image-20-1.png"
                  alt="Аналитика на рекламни кампании с метрики и статистики в реално време"
                  width={1200}
                  height={600}
                  className="w-full max-w-5xl rounded-2xl shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Personalized Recommendations Section */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="rounded-[3rem] bg-gray-100 p-12 md:p-16">
            <div className="grid items-center gap-12 md:grid-cols-2">
              <div className="space-y-6">
                <p className="text-lg leading-relaxed text-gray-900">
                  <span className="font-semibold text-black">Получавайте персонализирани препоръки в „За вас".</span>{" "}
                  <span className="text-gray-600">
                    От първия ден нашата платформа се запознава с вашия бизнес и това, което вашата аудитория обича да
                    вижда. И докато продължавате да я използвате, ще виждате персонализирани препоръки въз основа на
                    най-добре представящите се формати, платформи, съдържание и таргетиране за вашата индустрия.
                  </span>
                </p>
              </div>

              {/* Image */}
              <div className="flex justify-center">
                <Image
                  src="/images/design-mode/Untitled20design20-202023-05-19T101321.483.png"
                  alt="Персонализирани препоръки за рекламни кампании"
                  width={600}
                  height={700}
                  className="max-w-md rounded-2xl shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-12 text-center text-5xl font-bold text-black md:text-6xl">
            Запознайте се с рекламните платформи на NeXT:
          </h2>

          <div className="rounded-[3rem] bg-gray-100 p-12 md:p-16">
            <div className="relative">
              <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
                {/* Platform Card 1 - Facebook */}
                <div className="flex-shrink-0">
                  <div className="w-80 overflow-hidden rounded-3xl bg-gray-200">
                    <Image
                      src="/images/design-mode/686b7db84aee5acbf1061776_Meta%20Ads%20Manager%20-%20Connect%20assets.png"
                      alt="Facebook Ads Manager"
                      width={320}
                      height={400}
                      className="h-80 w-full object-cover"
                    />
                  </div>
                  <p className="mt-4 text-center text-lg font-medium text-black">Facebook Ads</p>
                </div>

                {/* Platform Card 2 - Google */}
                <div className="flex-shrink-0">
                  <div className="w-80 overflow-hidden rounded-3xl bg-gray-200">
                    <Image
                      src="/images/design-mode/D5USjk8LTrb0JO4R_hr8TvR2YMlDzwRIj8SsP1lhWXthd5LA4oUHXb68j67o1mrAieLX4cfvzgg6IB8vphk52IRA-9kQdJadJ8UFGmvFt8d2XO3BLIbfNkwax1JWkIv3Z8EycPg4JQ6NkaJj69UR7iQ.png"
                      alt="Google Ads"
                      width={320}
                      height={400}
                      className="h-80 w-full object-cover"
                    />
                  </div>
                  <p className="mt-4 text-center text-lg font-medium text-black">Google Ads</p>
                </div>

                {/* Platform Card 3 - LinkedIn with Learn More */}
                <div className="flex-shrink-0">
                  <div className="relative w-80 overflow-hidden rounded-3xl bg-gray-400">
                    <Image
                      src="/images/design-mode/2460154_Blogfeaturedimage-LinkedInads_093024.webp"
                      alt="LinkedIn Ads"
                      width={320}
                      height={400}
                      className="h-80 w-full object-cover"
                    />
                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
                      <Link href="/tell-us-business">
                        <Button className="bg-[#c4f542] text-black hover:bg-[#b5e632] font-medium rounded-full px-8">
                          Научете повече
                        </Button>
                      </Link>
                    </div>
                  </div>
                  <p className="mt-4 text-center text-lg font-medium text-black">LinkedIn Ads</p>
                </div>

                {/* Platform Card 4 - TikTok */}
                <div className="flex-shrink-0">
                  <div className="w-80 overflow-hidden rounded-3xl bg-gray-200">
                    <Image
                      src="/images/design-mode/bus-20200625073244216.jpg"
                      alt="TikTok Ads"
                      width={320}
                      height={400}
                      className="h-80 w-full object-cover"
                    />
                  </div>
                  <p className="mt-4 text-center text-lg font-medium text-black">TikTok Ads</p>
                </div>
              </div>

              {/* Pause Button */}
              <button
                className="absolute bottom-8 right-8 flex h-12 w-12 items-center justify-center rounded-full bg-white/80 backdrop-blur-sm transition-colors hover:bg-white"
                aria-label="Pause carousel"
              >
                <Pause className="h-6 w-6 text-gray-700" />
              </button>
            </div>
          </div>

          {/* Summary Section */}
          <div className="mt-8 rounded-[3rem] bg-gray-100 p-12 md:p-16">
            <div className="flex justify-center">
              <Image
                src="/images/design-mode/google-banner-size-options.png"
                alt="Размери на рекламни банери за всички устройства"
                width={800}
                height={600}
                className="max-w-4xl rounded-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Real-time Analytics Section */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="rounded-[3rem] bg-gray-100 p-12 md:p-16">
            <div className="grid items-center gap-12 md:grid-cols-2">
              <div className="space-y-6">
                <div className="inline-block rounded-full bg-gray-300 px-4 py-2">
                  <span className="text-sm font-medium text-gray-700">Ново</span>
                </div>

                <div className="space-y-4">
                  <p className="text-lg leading-relaxed text-gray-900">
                    <span className="font-semibold text-black">
                      Аналитика в реално време от вашите рекламни кампании.
                    </span>{" "}
                    <span className="text-gray-600">
                      Свържете всички ваши рекламни акаунти за дигитален маркетинг, за да виждате персонални статистики
                      като изразходвани средства, конверсии и ROI, докато рекламните ви дейности работят. Проследяването
                      на метрики в реално време за вашите реклами също активира Performance Bar, който сравнява вашите
                      резултати с индустриални стандарти за рекламни агенции.
                    </span>
                    <sup className="text-sm text-gray-600">1</sup>
                  </p>
                </div>
              </div>

              {/* Analytics Visual */}
              <div className="flex justify-center">
                <Image
                  src="/images/design-mode/image-20-1.png"
                  alt="Аналитика на рекламни дейности в реално време: импресии, кликове и конверсии"
                  width={600}
                  height={500}
                  className="max-w-lg rounded-2xl shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Media Section */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-bold text-black mb-6 md:text-6xl">
              Последвайте NeXT Рекламна Агенция в социалните мрежи
              <br />
              за още повече вдъхновение за реклами.
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Бъдете в крак с най-новите рекламни тенденции, успешни рекламни кампании,
              <br />
              празнувания и новини от нашата рекламна агенция за дигитален маркетинг.
            </p>
            <Link href="/tell-us-business">
              <Button className="bg-[#c4f542] text-black hover:bg-[#b5e632] font-medium rounded-full px-8 py-6 text-lg h-auto">
                Последвайте @nextads
              </Button>
            </Link>
          </div>

          <div className="relative mt-16">
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
              {/* Campaign Example 1 */}
              <div className="flex-shrink-0">
                <div className="w-80 overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 to-blue-800">
                  <div className="relative h-80 flex flex-col justify-end p-8">
                    <Image
                      src="/images/design-mode/bus-20200625073244216.jpg"
                      alt="3 Перфектни Седмици на Реклами"
                      width={320}
                      height={320}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div className="relative z-10">
                      <p className="text-white text-2xl font-bold">3 Перфектни Седмици</p>
                      <p className="text-white text-2xl font-bold">на Реклами</p>
                      <p className="text-white text-lg mt-1">Експресно Издание</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Campaign Example 2 */}
              <div className="flex-shrink-0">
                <div className="w-80 overflow-hidden rounded-3xl">
                  <Image
                    src="/images/design-mode/2460154_Blogfeaturedimage-LinkedInads_093024.webp"
                    alt="Екип от рекламни специалисти"
                    width={320}
                    height={320}
                    className="h-80 w-full object-cover"
                  />
                </div>
              </div>

              {/* Campaign Example 3 - Brand Spotlight */}
              <div className="flex-shrink-0">
                <div className="w-80 overflow-hidden rounded-3xl bg-gradient-to-br from-orange-600 to-red-600">
                  <div className="relative h-80 flex flex-col justify-between p-8">
                    <div>
                      <p className="text-white text-lg font-medium">Бранд</p>
                      <p className="text-white text-lg font-medium">В Светлината</p>
                      <p className="text-white text-4xl font-bold mt-2">Вашият</p>
                      <p className="text-white text-4xl font-bold">Бизнес</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Campaign Example 4 */}
              <div className="flex-shrink-0">
                <div className="w-80 overflow-hidden rounded-3xl">
                  <Image
                    src="/images/design-mode/D5USjk8LTrb0JO4R_hr8TvR2YMlDzwRIj8SsP1lhWXthd5LA4oUHXb68j67o1mrAieLX4cfvzgg6IB8vphk52IRA-9kQdJadJ8UFGmvFt8d2XO3BLIbfNkwax1JWkIv3Z8EycPg4JQ6NkaJj69UR7iQ.png"
                    alt="Google Ads кампания"
                    width={320}
                    height={320}
                    className="h-80 w-full object-cover"
                  />
                </div>
              </div>

              {/* Campaign Example 5 */}
              <div className="flex-shrink-0">
                <div className="w-80 overflow-hidden rounded-3xl">
                  <div className="relative h-80">
                    <Image
                      src="/images/design-mode/686b7db84aee5acbf1061776_Meta%20Ads%20Manager%20-%20Connect%20assets.png"
                      alt="Meta Ads Manager"
                      width={320}
                      height={320}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute top-6 left-6">
                      <div className="bg-[#c4f542] text-black text-xs font-medium px-3 py-1 rounded-full">
                        Време за Растеж
                      </div>
                    </div>
                    <div className="absolute bottom-6 left-6">
                      <p className="text-white text-3xl font-bold drop-shadow-lg">Вашата</p>
                      <p className="text-white text-3xl font-bold drop-shadow-lg">Кампания</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Campaign Example 6 */}
              <div className="flex-shrink-0">
                <div className="w-80 overflow-hidden rounded-3xl">
                  <Image
                    src="/images/design-mode/Untitled20design20-202023-05-19T101321.483.png"
                    alt="Успешни рекламни кампании"
                    width={320}
                    height={320}
                    className="h-80 w-full object-cover"
                  />
                </div>
              </div>

              {/* Campaign Example 7 */}
              <div className="flex-shrink-0">
                <div className="w-80 overflow-hidden rounded-3xl">
                  <div className="relative h-80 bg-gradient-to-br from-purple-600 to-pink-600">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <p className="text-white text-5xl font-bold drop-shadow-2xl tracking-wider">ЗАПОЧНЕТЕ</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Pause Button */}
            <button
              className="absolute bottom-8 right-8 flex h-12 w-12 items-center justify-center rounded-full bg-white/80 backdrop-blur-sm transition-colors hover:bg-white shadow-lg"
              aria-label="Pause carousel"
            >
              <Pause className="h-6 w-6 text-gray-700" />
            </button>
          </div>
        </div>
      </section>

      {/* Bundle Section */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-[3rem] bg-gray-100 p-12">
              <div className="space-y-8">
                <div className="flex items-center gap-2">
                  <Image src="/next-logo.png" alt="Next" width={32} height={32} className="h-8 w-8" />
                  <span className="text-3xl font-semibold">Пакет</span>
                </div>

                <h3 className="text-3xl font-semibold text-black leading-tight">
                  Обединете рекламни услуги с пет други маркетингови решения. И се насладете на повече за по-малко.
                </h3>

                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Image src="/next-logo.png" alt="Next" width={24} height={24} className="h-6 w-6" />
                    <span className="text-2xl font-medium text-red-500">Съдържание</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <Image src="/next-logo.png" alt="Next" width={24} height={24} className="h-6 w-6" />
                    <span className="text-2xl font-medium text-[#c4f542]">Реклами</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <Image src="/next-logo.png" alt="Next" width={24} height={24} className="h-6 w-6" />
                    <span className="text-2xl font-medium text-gray-700">Дизайн</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <Image src="/next-logo.png" alt="Next" width={24} height={24} className="h-6 w-6" />
                    <span className="text-2xl font-medium text-red-500">Видео</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <Image src="/next-logo.png" alt="Next" width={24} height={24} className="h-6 w-6" />
                    <span className="text-2xl font-medium text-orange-500">Аналитика</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <Image src="/next-logo.png" alt="Next" width={24} height={24} className="h-6 w-6" />
                    <span className="text-2xl font-medium text-blue-500">SEO</span>
                  </div>
                </div>

                <div className="flex flex-col gap-3 pt-4 sm:flex-row">
                  <Link href="/tell-us-business">
                    <Button className="bg-black text-white hover:bg-gray-800 font-medium rounded-full px-8 py-6 h-auto text-base">
                      Опитайте безплатно<sup>3</sup>
                    </Button>
                  </Link>
                  <Link href="/tell-us-business">
                    <Button
                      variant="outline"
                      className="rounded-full px-8 py-6 h-auto text-base border-gray-300 bg-transparent hover:bg-gray-50"
                    >
                      Научете повече
                    </Button>
                  </Link>
                </div>
              </div>
            </div>

            {/* Content Creation Container */}
            <div className="rounded-[3rem] bg-gray-100 p-12">
              <div className="flex h-full flex-col space-y-8">
                <div className="flex items-center gap-2">
                  <Image src="/next-logo.png" alt="Next" width={32} height={32} className="h-8 w-8" />
                  <span className="text-3xl font-semibold">Съдържание</span>
                </div>

                <h3 className="text-3xl font-semibold text-black leading-tight">
                  Достъп до над 100 милиона креативни ресурса. Запазете и изтеглете рекламни шаблони.
                </h3>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <Link href="/tell-us-business">
                    <Button className="bg-black text-white hover:bg-gray-800 font-medium rounded-full px-8 py-6 h-auto text-base">
                      Опитайте безплатно<sup>5</sup>
                    </Button>
                  </Link>
                  <Link href="/tell-us-business">
                    <Button
                      variant="outline"
                      className="rounded-full px-8 py-6 h-auto text-base border-gray-300 bg-transparent hover:bg-gray-50"
                    >
                      Научете повече
                    </Button>
                  </Link>
                </div>

                <div className="flex flex-1 items-end justify-center pt-8">
                  <div className="relative">
                    <Image
                      src="/images/design-mode/LinkedIn-Sales-Navigator-500.jpg"
                      alt="Библиотека с рекламни шаблони и креативи"
                      width={300}
                      height={350}
                      className="max-w-xs rounded-2xl"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="mb-16 text-center text-5xl font-bold text-black md:text-6xl">Въпроси? Отговори.</h2>

          <div className="space-y-0 divide-y divide-gray-200">
            <details className="group py-6">
              <summary className="flex cursor-pointer items-center justify-between text-left text-2xl font-semibold text-black">
                <span>Какви рекламни дейности и съдържание създавате?</span>
                <ChevronDown className="h-6 w-6 flex-shrink-0 text-gray-400 transition-transform group-open:rotate-180" />
              </summary>
              <div className="mt-4 text-lg text-gray-600 leading-relaxed">
                Нашата рекламна агенция създава текстове за реклами, професионални снимки, банери за всички размери,
                видео реклами, дизайни за социални медии и пълни рекламни кампании с аналитика. Предлагаме цялостни
                рекламни услуги за дигитален маркетинг.
              </div>
            </details>

            <details className="group py-6">
              <summary className="flex cursor-pointer items-center justify-between text-left text-2xl font-semibold text-black">
                <span>На кои рекламни платформи работите?</span>
                <ChevronDown className="h-6 w-6 flex-shrink-0 text-gray-400 transition-transform group-open:rotate-180" />
              </summary>
              <div className="mt-4 text-lg text-gray-600 leading-relaxed">
                Работим с всички основни платформи за рекламни дейности - Facebook реклами, Instagram реклами, Google
                Ads, TikTok реклами, LinkedIn реклами и YouTube реклами. Оптимизираме рекламното съдържание специално за
                всяка платформа за максимална ангажираност.
              </div>
            </details>

            <details className="group py-6">
              <summary className="flex cursor-pointer items-center justify-between text-left text-2xl font-semibold text-black">
                <span>Колко време отнема създаването на рекламна кампания?</span>
                <ChevronDown className="h-6 w-6 flex-shrink-0 text-gray-400 transition-transform group-open:rotate-180" />
              </summary>
              <div className="mt-4 text-lg text-gray-600 leading-relaxed">
                Стандартната рекламна кампания за дигитален маркетинг е готова за 5-7 работни дни. За спешни рекламни
                проекти предлагаме експресно изпълнение на рекламни дейности за 2-3 дни с допълнителна такса.
              </div>
            </details>

            <details className="group py-6">
              <summary className="flex cursor-pointer items-center justify-between text-left text-2xl font-semibold text-black">
                <span>Предлагате ли управление на рекламни кампании и дигитален маркетинг?</span>
                <ChevronDown className="h-6 w-6 flex-shrink-0 text-gray-400 transition-transform group-open:rotate-180" />
              </summary>
              <div className="mt-4 text-lg text-gray-600 leading-relaxed">
                Да, нашата рекламна агенция предлага пълно управление на рекламни кампании включително настройка на
                реклами, оптимизация на рекламни дейности, A/B тестване и месечни отчети с детайлна аналитика на
                резултатите от рекламите.
              </div>
            </details>

            <details className="group py-6">
              <summary className="flex cursor-pointer items-center justify-between text-left text-2xl font-semibold text-black">
                <span>Какви са цените за рекламни услуги?</span>
                <ChevronDown className="h-6 w-6 flex-shrink-0 text-gray-400 transition-transform group-open:rotate-180" />
              </summary>
              <div className="mt-4 text-lg text-gray-600 leading-relaxed">
                Цените за рекламни дейности варират според обема и сложността. Стартовите пакети за реклами започват от
                299 лв месечно, професионалните рекламни услуги от 499 лв, а корпоративните решения за дигитален
                маркетинг са с индивидуална оферта.
              </div>
            </details>

            <details className="group py-6">
              <summary className="flex cursor-pointer items-center justify-between text-left text-2xl font-semibold text-black">
                <span>Гарантирате ли резултати от рекламните кампании?</span>
                <ChevronDown className="h-6 w-6 flex-shrink-0 text-gray-400 transition-transform group-open:rotate-180" />
              </summary>
              <div className="mt-4 text-lg text-gray-600 leading-relaxed">
                Нашата рекламна агенция работи с доказани стратегии за дигитален маркетинг и постоянна оптимизация на
                рекламни дейности за максимални резултати. Предоставяме детайлни отчети и прозрачност за всяка рекламна
                кампания, за да виждате реалната стойност от рекламните услуги.
              </div>
            </details>
          </div>
        </div>
      </section>
    </div>
  )
}
