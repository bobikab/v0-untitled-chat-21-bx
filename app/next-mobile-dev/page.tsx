import CountrySelector from "@/components/country-selector"
import Navigation from "@/components/navigation"
import BulgareFooter from "@/components/apple-footer"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Разработка на Мобилни Приложения | iOS и Android Приложения | Изработка на Мобилни Приложения",
  description:
    "Професионална разработка на мобилни приложения за iOS и Android. Изработка на мобилни приложения за App Store и Google Play Store. Експертна разработка и изработка на иновативни мобилни решения за вашия бизнес.",
  keywords:
    "мобилни приложения, разработка на мобилни приложения, изработка на мобилни приложения, iOS приложения, Android приложения, разработка на iOS приложения, разработка на Android приложения, изработка на приложения, App Store, Google Play Store, мобилна разработка, създаване на мобилни приложения, разработка на приложения България",
  openGraph: {
    title: "Разработка на Мобилни Приложения | iOS и Android | Изработка",
    description:
      "Професионална разработка и изработка на мобилни приложения за iOS и Android. Експертни решения за App Store и Google Play Store.",
    type: "website",
    locale: "bg_BG",
  },
  alternates: {
    canonical: "/next-mobile-dev",
  },
}

export default function NextMobileDevPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Разработка на Мобилни Приложения",
    description:
      "Професионална разработка и изработка на мобилни приложения за iOS и Android платформи. Пълен цикъл на разработка от концепция до публикуване в App Store и Google Play Store.",
    provider: {
      "@type": "Organization",
      name: "NeXT",
    },
    areaServed: "BG",
    serviceType: "Разработка на мобилни приложения",
    offers: {
      "@type": "Offer",
      description: "Разработка на iOS и Android приложения",
    },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <main className="min-h-screen bg-white">
        <CountrySelector />
        <Navigation solidWhite={true} />

        {/* Hero Section */}
        <section className="py-20 px-4 sm:px-6 bg-white">
          <div className="max-w-5xl mx-auto text-center">
            {/* App Icon */}
            <div className="flex justify-center mb-6">
              <div className="w-24 h-24 bg-gradient-to-br from-orange-500 to-orange-600 rounded-3xl shadow-lg flex items-center justify-center">
                <svg
                  className="w-14 h-14 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-label="Икона за мобилни приложения"
                >
                  <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z" />
                </svg>
              </div>
            </div>

            <h2 className="text-2xl font-semibold text-gray-900 mb-8">Разработка и Изработка на Мобилни Приложения</h2>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-8 leading-tight">
              Професионална разработка на мобилни приложения за iOS и Android.
            </h1>

            <p className="text-xl md:text-2xl text-gray-700 leading-relaxed mb-12 max-w-4xl mx-auto">
              Ние се специализираме в разработката и изработката на мобилни приложения за iOS и Google Play Store.
              Нашата експертна разработка на мобилни приложения включва пълен цикъл - от концепция до публикуване в App
              Store и Google Play Store. Разработваме иновативни iOS и Android приложения с корпоративна облачна
              инфраструктура и AI технологии. Вижте примери от нашата разработка на мобилни приложения по-долу.
            </p>

            <Link
              href="/tell-us-business"
              className="inline-block bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-full px-8 py-4 text-lg font-semibold hover:from-orange-600 hover:to-orange-700 transition-all duration-300 shadow-lg hover:shadow-xl"
              aria-label="Започнете вашия проект за разработка на мобилно приложение"
            >
              Започнете вашия проект
            </Link>
          </div>
        </section>

        <section className="py-20 px-4 sm:px-6 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-4">
              Примери от нашата разработка на мобилни приложения за iOS и Android
            </h2>
            <p className="text-lg text-gray-600 text-center mb-12 max-w-3xl mx-auto">
              Ние разработваме и изработваме мобилни приложения за различни индустрии. Нашата разработка на мобилни
              приложения включва iOS приложения за App Store и Android приложения за Google Play Store - от електронна
              търгоговия до здравни и образователни решения.
            </p>
            <div className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-hide">
              {/* Image 1 - Travel App Mockups */}
              <div className="flex-shrink-0 snap-center">
                <img
                  src="/images/design-mode/original-5a0621b7a943fc636554615a823aa49d.webp"
                  alt="Разработка на мобилни приложения за пътувания - iOS и Android приложение за резервации"
                  className="h-[570px] w-auto object-contain"
                  loading="lazy"
                />
              </div>

              {/* Image 2 - Books App Mockups */}
              <div className="flex-shrink-0 snap-center">
                <img
                  src="/images/design-mode/original-f6259bbf64c79158f303c5a60e9c3089.webp"
                  alt="Изработка на мобилни приложения за четене и образование - iOS и Android"
                  className="h-[570px] w-auto object-contain"
                  loading="lazy"
                />
              </div>

              {/* Image 3 - E-commerce App Mockups */}
              <div className="flex-shrink-0 snap-center">
                <img
                  src="/images/design-mode/still-ab93e83c9a132b269524d63aabe733db.webp"
                  alt="Разработка на мобилни приложения за електронна търговия - iOS и Android eCommerce"
                  className="h-[570px] w-auto object-contain"
                  loading="lazy"
                />
              </div>

              {/* Image 4 - Health App Mockups */}
              <div className="flex-shrink-0 snap-center">
                <img
                  src="/images/design-mode/5-6.webp"
                  alt="Изработка на мобилни приложения за здраве и фитнес - iOS и Android health app"
                  className="h-[570px] w-auto object-contain"
                  loading="lazy"
                />
              </div>

              {/* Image 5 - iOS and Android Design Patterns */}
              <div className="flex-shrink-0 snap-center">
                <img
                  src="/images/design-mode/6-6.webp"
                  alt="Разработка на мобилни приложения - iOS Swift и Android Kotlin дизайн"
                  className="h-[570px] w-auto object-contain"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 px-4 sm:px-6 bg-gray-100">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Left Container - Progress Tracking */}
              <div className="bg-white rounded-3xl p-10 shadow-sm">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Професионална разработка
                  <br />
                  на мобилни приложения.
                </h2>
                <p className="text-gray-600 leading-relaxed mb-12">
                  Нашата разработка на мобилни приложения включва проследяване на всеки етап в реално време. Независимо
                  дали разработваме iOS приложение за App Store или Android приложение за Google Play Store, вие винаги
                  сте информирани. Ние се специализираме в изработката на иновативни мобилни приложения с пълна
                  прозрачност и професионализъм през целия процес на разработка.
                </p>

                {/* Progress Circle */}
                <div className="flex flex-col items-center mb-8">
                  <div className="relative w-48 h-48 mb-6">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle cx="96" cy="96" r="88" stroke="#e5e7eb" strokeWidth="8" fill="none" />
                      <circle
                        cx="96"
                        cy="96"
                        r="88"
                        stroke="#3b82f6"
                        strokeWidth="8"
                        fill="none"
                        strokeDasharray="552.92"
                        strokeDashoffset="165.88"
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <div className="text-sm font-semibold text-gray-900 mb-1">Днешно Кодиране</div>
                      <div className="text-5xl font-bold text-gray-900">3:41</div>
                      <div className="text-sm text-gray-600">от вашата 5-часова цел</div>
                    </div>
                  </div>

                  {/* Project Thumbnails */}
                  <div className="flex gap-3 items-end">
                    <div className="w-24 h-32 bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg shadow-md flex items-center justify-center">
                      <div className="text-white text-xs font-bold text-center px-2">
                        iOS
                        <br />
                        Приложение
                      </div>
                    </div>
                    <div className="w-24 h-32 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg shadow-md flex items-center justify-center">
                      <div className="text-white text-xs font-bold text-center px-2">
                        Android
                        <br />
                        Приложение
                      </div>
                    </div>
                    <div className="w-16 h-20 bg-gray-200 rounded-lg flex items-center justify-center">
                      <div className="text-4xl font-bold text-gray-400">3</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Container - Personalized Recommendations */}
              <div className="bg-white rounded-3xl p-10 shadow-sm">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Модерни технологии за
                  <br />
                  разработка на приложения.
                </h2>
                <p className="text-gray-600 leading-relaxed mb-12">
                  При разработката на мобилни приложения използваме най-модерните технологии - Swift за iOS приложения и
                  Kotlin за Android приложения. Нашата изработка на мобилни приложения гарантира оптимална
                  производителност, сигурност и потребителско изживяване в App Store и Google Play Store.
                </p>

                {/* For You Section */}
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-6">За Вас</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {/* Template Card 1 */}
                    <div>
                      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl aspect-[3/4] mb-3 flex items-center justify-center shadow-lg">
                        <div className="text-white text-center p-4">
                          <div className="text-3xl mb-2">📱</div>
                          <div className="font-bold">iOS Swift</div>
                          <div className="text-xs opacity-90 mt-1">Native App</div>
                        </div>
                      </div>
                      <h4 className="font-semibold text-gray-900 text-sm mb-1">Пълно Ръководство</h4>
                      <p className="text-xs text-gray-600">Интерактивен Урок</p>
                    </div>

                    {/* Template Card 2 */}
                    <div>
                      <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl aspect-[3/4] mb-3 flex items-center justify-center shadow-lg">
                        <div className="text-white text-center p-4">
                          <div className="text-3xl mb-2">🤖</div>
                          <div className="font-bold">Android Kotlin</div>
                          <div className="text-xs opacity-90 mt-1">Modern</div>
                        </div>
                      </div>
                      <h4 className="font-semibold text-gray-900 text-sm mb-1">Модерна Разработка</h4>
                      <p className="text-xs text-gray-600">Най-добри Практики</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 px-4 sm:px-6 bg-white">
          <div className="max-w-7xl mx-auto">
            {/* Headline */}
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 text-center mb-20 leading-tight">
              Пълен цикъл на разработка и
              <br />
              изработка на мобилни приложения.
            </h2>

            {/* Content Container */}
            <div className="bg-gray-100 rounded-[3rem] p-12">
              <div className="max-w-5xl mx-auto">
                <h3 className="text-3xl font-bold text-gray-900 mb-4">
                  Професионално публикуване на iOS и Android приложения.
                </h3>
                <p className="text-xl text-gray-600 mb-12 leading-relaxed">
                  Нашата разработка на мобилни приложения включва цялостния процес на публикуване в App Store и Google
                  Play Store. При изработката на мобилни приложения управляваме сертификатите, оптимизираме за различни
                  устройства и осигуряваме безпроблемно внедряване. Разработваме вашите iOS и Android приложения с фокус
                  върху качество, производителност и сигурност.
                </p>

                <div className="relative flex items-center justify-center">
                  {/* Left Cards */}
                  <div className="absolute left-0 flex flex-col gap-4 -translate-x-8">
                    <div className="w-40 h-52 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl shadow-xl flex items-center justify-center transform -rotate-6">
                      <div className="text-white text-center p-4">
                        <div className="text-2xl mb-2">📊</div>
                        <div className="font-bold text-sm">Аналитика</div>
                        <div className="text-xs opacity-75 mt-1">Реално време</div>
                      </div>
                    </div>
                    <div className="w-40 h-52 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-2xl shadow-xl flex items-center justify-center transform rotate-3">
                      <div className="text-white text-center p-4">
                        <div className="text-2xl mb-2">🌐</div>
                        <div className="font-bold text-sm">App Store</div>
                        <div className="text-xs opacity-75 mt-1">iOS</div>
                      </div>
                    </div>
                  </div>

                  {/* Center Image - Typography */}
                  <div className="relative z-10 mx-auto">
                    <img
                      src="/images/design-mode/1751322361-1719248390-typography-for-moblie-apps-1.avif"
                      alt="Типография и дизайн при разработка на мобилни приложения за iOS и Android"
                      className="w-[300px] h-auto rounded-[3.5rem] shadow-2xl"
                      loading="lazy"
                    />
                  </div>

                  {/* Right Cards */}
                  <div className="absolute right-0 flex flex-col gap-4 translate-x-8">
                    <div className="w-40 h-52 bg-gradient-to-br from-gray-800 to-gray-700 rounded-2xl shadow-xl flex items-center justify-center transform rotate-6">
                      <div className="text-white text-center p-4">
                        <div className="text-2xl mb-2">🔒</div>
                        <div className="font-bold text-sm">Сигурност</div>
                        <div className="text-xs opacity-75 mt-1">SSL/TLS</div>
                      </div>
                    </div>
                    <div className="w-40 h-52 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl shadow-xl flex items-center justify-center transform -rotate-3">
                      <div className="text-white text-center p-4">
                        <div className="text-2xl mb-2">🤖</div>
                        <div className="font-bold text-sm">Play Store</div>
                        <div className="text-xs opacity-75 mt-1">Android</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 px-4 sm:px-6 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 text-center mb-16">
              Въпроси за разработка на мобилни приложения
            </h2>

            <div className="space-y-1">
              <details className="group border-b border-gray-300">
                <summary className="flex items-center justify-between py-6 cursor-pointer list-none">
                  <span className="text-xl font-semibold text-gray-900">
                    Какво включва разработката на мобилни приложения?
                  </span>
                  <svg
                    className="w-6 h-6 text-gray-600 transition-transform group-open:rotate-180"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="pb-6 text-gray-600 leading-relaxed">
                  Нашата разработка на мобилни приложения включва пълен цикъл - от концепция до публикуване. Изработката
                  на мобилни приложения обхваща iOS приложения за App Store и Android приложения за Google Play Store.
                  Ние разработваме всякакви видове мобилни приложения - бизнес приложения, електронна търговия,
                  образователни платформи и здравни решения с модерни технологии.
                </div>
              </details>

              <details className="group border-b border-gray-300">
                <summary className="flex items-center justify-between py-6 cursor-pointer list-none">
                  <span className="text-xl font-semibold text-gray-900">
                    Колко струва разработката на мобилни приложения?
                  </span>
                  <svg
                    className="w-6 h-6 text-gray-600 transition-transform group-open:rotate-180"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="pb-6 text-gray-600 leading-relaxed">
                  Цената на разработка на мобилни приложения зависи от сложността, функционалностите и платформите (iOS,
                  Android или и двете). При изработката на мобилни приложения предлагаме гъвкави ценови модели и
                  безплатна консултация. Свържете се с нас за персонализирана оферта за разработка на вашето мобилно
                  приложение.
                </div>
              </details>

              <details className="group border-b border-gray-300">
                <summary className="flex items-center justify-between py-6 cursor-pointer list-none">
                  <span className="text-xl font-semibold text-gray-900">
                    Разработвате ли iOS и Android приложения едновременно?
                  </span>
                  <svg
                    className="w-6 h-6 text-gray-600 transition-transform group-open:rotate-180"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="pb-6 text-gray-600 leading-relaxed">
                  Да! Нашата разработка на мобилни приложения включва iOS, Android и уеб платформи. Изработката на
                  мобилни приложения с модерни технологии позволява ефективна разработка за множество платформи. Вашето
                  приложение ще бъде оптимизирано за App Store и Google Play Store с нативно изживяване за всяка
                  платформа.
                </div>
              </details>

              <details className="group border-b border-gray-300">
                <summary className="flex items-center justify-between py-6 cursor-pointer list-none">
                  <span className="text-xl font-semibold text-gray-900">
                    Предлагате ли поддръжка след разработката на приложението?
                  </span>
                  <svg
                    className="w-6 h-6 text-gray-600 transition-transform group-open:rotate-180"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="pb-6 text-gray-600 leading-relaxed">
                  Да, след разработката на мобилни приложения предлагаме пълна поддръжка и актуализации. Нашата
                  изработка на мобилни приложения включва следене на производителността, отстраняване на проблеми и
                  добавяне на нови функционалности. Вашето iOS или Android приложение винаги ще бъде актуално и
                  оптимизирано.
                </div>
              </details>

              <details className="group border-b border-gray-300">
                <summary className="flex items-center justify-between py-6 cursor-pointer list-none">
                  <span className="text-xl font-semibold text-gray-900">
                    Колко време отнема разработката на мобилно приложение?
                  </span>
                  <svg
                    className="w-6 h-6 text-gray-600 transition-transform group-open:rotate-180"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="pb-6 text-gray-600 leading-relaxed">
                  Времето за разработка на мобилни приложения зависи от сложността. Изработката на прости мобилни
                  приложения отнема 2-3 месеца, докато по-сложни iOS и Android приложения изискват 4-6 месеца. При
                  разработката на мобилни приложения работим с гъвкава методология и ви държим информирани на всеки
                  етап.
                </div>
              </details>

              <details className="group border-b border-gray-300">
                <summary className="flex items-center justify-between py-6 cursor-pointer list-none">
                  <span className="text-xl font-semibold text-gray-900">
                    Как започва процесът на разработка на мобилно приложение?
                  </span>
                  <svg
                    className="w-6 h-6 text-gray-600 transition-transform group-open:rotate-180"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="pb-6 text-gray-600 leading-relaxed">
                  Разработката на мобилни приложения започва с безплатна консултация за вашата идея. След това при
                  изработката на мобилни приложения създаваме детайлен план, дизайн и технически спецификации. Когато
                  одобрите плана, започваме разработката на вашето iOS или Android приложение с редовни актуализации.
                </div>
              </details>

              <details className="group border-b border-gray-300">
                <summary className="flex items-center justify-between py-6 cursor-pointer list-none">
                  <span className="text-xl font-semibold text-gray-900">
                    Кои технологии използвате при разработката на мобилни приложения?
                  </span>
                  <svg
                    className="w-6 h-6 text-gray-600 transition-transform group-open:rotate-180"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="pb-6 text-gray-600 leading-relaxed">
                  При разработката на мобилни приложения използваме Swift за iOS приложения, Kotlin за Android
                  приложения, React Native и Flutter за кросплатформени решения. Нашата изработка на мобилни приложения
                  избира оптималната технология за най-добра производителност в App Store и Google Play Store.
                </div>
              </details>
            </div>
          </div>
        </section>

        <section className="py-20 px-4 sm:px-6 bg-gray-100">
          <div className="max-w-4xl mx-auto text-center">
            {/* App Icon */}
            <div className="flex justify-center mb-8">
              <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl shadow-lg flex items-center justify-center">
                <svg
                  className="w-11 h-11 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-label="Разработка на мобилни приложения"
                >
                  <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z" />
                </svg>
              </div>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Експертна разработка и изработка на мобилни приложения.
            </h2>

            <p className="text-xl text-gray-600 leading-relaxed mb-10 max-w-3xl mx-auto">
              Нашата разработка на мобилни приложения ви води през всяка стъпка - от концепция до публикуване в App
              Store и Google Play Store. Изработката на мобилни приложения с фокус върху качество и иновации. Дори
              утвърдени компании се доверяват на нашата разработка на iOS и Android приложения за оптимизация и
              аналитика.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-6">
              <Link
                href="/tell-us-business"
                className="inline-flex items-center text-blue-600 hover:text-blue-700 font-semibold text-lg transition-colors"
                aria-label="Свържете се за разработка на мобилно приложение"
              >
                Свържете се с нас
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
              <Link
                href="/tell-us-business"
                className="inline-flex items-center text-blue-600 hover:text-blue-700 font-semibold text-lg transition-colors"
                aria-label="Корпоративна разработка на мобилни приложения"
              >
                Корпоративни Решения
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-20 px-4 sm:px-6 bg-gray-100">
          <div className="max-w-7xl mx-auto">
            <div className="bg-white rounded-[3rem] p-12 md:p-16">
              <div className="max-w-4xl mb-12">
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                  Надеждна разработка на мобилни приложения.
                </h2>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Нашата разработка на мобилни приложения гарантира непрекъсната работа с облачна инфраструктура. При
                  изработката на мобилни приложения осигуряваме безпроблемен достъп до вашите iOS и Android приложения
                  от всяко устройство. Разработката на мобилни приложения включва професионален мониторинг и бърза
                  реакция.
                </p>
              </div>

              {/* Device Mockups */}
              <div className="relative flex items-center justify-center min-h-[500px]">
                <img
                  src="/multiple-devices-showing-synchronized-development-.jpg"
                  alt="Разработка на мобилни приложения - синхронизирана среда за iOS и Android разработка"
                  className="w-full h-auto max-w-5xl"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>

        <BulgareFooter />
      </main>
    </>
  )
}
