import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"
import SBSubheader from "@/components/sb-subheader"
import Navigation from "@/components/navigation"
import SBConnectSection from "@/components/sb-connect-section"
import SBSmartInvestmentSection from "@/components/sb-smart-investment-section"
import SBBusinessSupportSection from "@/components/sb-business-support-section"
import SiteFooter from "@/components/site-footer"

export const metadata: Metadata = {
  title: "SEO Оптимизация и Одит на Сайт | Професионални SEO Услуги | NeXT Хостинг",
  description:
    "Професионална SEO оптимизация и одит на сайт от експерти. Подобрете класирането си в Google, увеличете органичния трафик и развийте бизнеса си с нашите SEO услуги. Безплатна консултация!",
  keywords: [
    "SEO оптимизация",
    "одит на сайт",
    "SEO услуги",
    "оптимизация за търсачки",
    "SEO консултация",
    "подобряване на класиране в Google",
    "органичен трафик",
    "SEO експерти",
    "уеб одит",
    "SEO анализ",
    "локално SEO",
    "технически SEO",
    "оптимизация на съдържание",
    "link building",
    "keyword research",
  ],
  authors: [{ name: "NeXT Хостинг SEO Екип" }],
  openGraph: {
    title: "SEO Оптимизация и Одит на Сайт | Професионални SEO Услуги",
    description:
      "Професионална SEO оптимизация от експерти. Подобрете класирането си в Google и увеличете трафика към вашия сайт.",
    type: "website",
    locale: "bg_BG",
    url: "https://yourdomain.com/small-business",
    siteName: "NeXT Хостинг",
    images: [
      {
        url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/seo-1000-fqRZEWbECfHSu4PF1iblf2ALaxy4t8.jpg",
        width: 2000,
        height: 900,
        alt: "SEO оптимизация и уеб одит услуги",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SEO Оптимизация и Одит на Сайт | NeXT Хостинг",
    description: "Професионална SEO оптимизация от експерти. Подобрете класирането си в Google.",
    images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/seo-1000-fqRZEWbECfHSu4PF1iblf2ALaxy4t8.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://yourdomain.com/small-business",
    languages: {
      "bg-BG": "https://yourdomain.com/small-business",
    },
  },
}

export default function SmallBusinessPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "NeXT Хостинг - SEO Оптимизация",
    description:
      "Професионална SEO оптимизация и одит на сайт. Подобрете класирането си в Google и увеличете органичния трафик.",
    url: "https://yourdomain.com/small-business",
    logo: "https://yourdomain.com/logo.png",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/seo-1000-fqRZEWbECfHSu4PF1iblf2ALaxy4t8.jpg",
    priceRange: "$$",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "127",
    },
    areaServed: {
      "@type": "Country",
      name: "Bulgaria",
    },
    serviceType: [
      "SEO Оптимизация",
      "Одит на Сайт",
      "SEO Консултация",
      "Технически SEO",
      "Оптимизация на Съдържание",
      "Link Building",
      "Локално SEO",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "SEO Услуги",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "SEO Одит на Сайт",
            description: "Пълен технически и SEO одит на вашия уебсайт с детайлни препоръки за подобрение.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "SEO Оптимизация",
            description: "Професионална SEO оптимизация за подобряване на класирането ви в Google и другите търсачки.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "SEO Консултация",
            description: "Експертна консултация за вашата SEO стратегия и подход.",
          },
        },
      ],
    },
  }

  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Какво е SEO оптимизация?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "SEO оптимизацията е процес на подобряване на видимостта на уебсайт в органичните резултати на търсачките като Google. Включва технически оптимизации, оптимизация на съдържание, link building и други техники за постигане на по-високо класиране.",
        },
      },
      {
        "@type": "Question",
        name: "Какво включва одитът на сайт?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Одитът на сайт включва детайлен анализ на техническите аспекти на вашия уебсайт, SEO оптимизацията, скоростта на зареждане, mobile-friendliness, структурата на съдържанието и други фактори, които влияят на класирането в търсачките.",
        },
      },
      {
        "@type": "Question",
        name: "Колко време отнема да видя резултати от SEO?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "SEO е дългосрочна стратегия. Обикновено първите резултати могат да се видят след 3-6 месеца, но значителните подобрения в класирането обикновено отнемат 6-12 месеца в зависимост от конкуренцията във вашата ниша.",
        },
      },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }} />

      <main className="min-h-screen bg-white text-zinc-900">
        {/* Header stack: white background for both navigation and the product header */}
        <div className="bg-white">
          <Navigation />
          <SBSubheader />
        </div>

        <section className="mx-auto max-w-5xl px-4 sm:px-6 pt-16 sm:pt-24 pb-10">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight">
            {"Професионална SEO Оптимизация"}
            <br />
            {"и Одит на Вашия Сайт"}
          </h1>
          <p className="mt-6 max-w-3xl text-lg sm:text-xl text-zinc-700">
            {
              "Ние правим професионални одити на сайта ви и предлагаме най-доброто SEO. Нашите SEO експерти са готови да ви помогнат да подобрите видимостта на вашия уебсайт, да увеличите органичния трафик и да постигнете топ позиции в Google и другите търсачки. Специализираме се в технически SEO, оптимизация на съдържание, link building и локално SEO."
            }
          </p>

          <div className="mt-6 flex flex-wrap gap-4">
            <Link
              href="/tell-us-business"
              className="text-blue-600 hover:text-blue-700 font-medium underline-offset-4 hover:underline text-lg"
            >
              {"Поръчайте безплатна SEO консултация"}{" "}
              <span aria-hidden="true" className="ml-0.5">
                ›
              </span>
            </Link>
            <Link
              href="/tell-us-business"
              className="text-blue-600 hover:text-blue-700 font-medium underline-offset-4 hover:underline text-lg"
            >
              {"Поръчайте SEO одит"}{" "}
              <span aria-hidden="true" className="ml-0.5">
                ›
              </span>
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <h2 className="text-xl font-semibold text-zinc-900 mb-3">Нашите SEO Услуги:</h2>
              <ul className="space-y-2 text-zinc-700">
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">✓</span>
                  <span>Технически SEO одит и оптимизация</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">✓</span>
                  <span>Оптимизация на съдържание и ключови думи</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">✓</span>
                  <span>Link building и backlink анализ</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">✓</span>
                  <span>Локално SEO за местни бизнеси</span>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-zinc-900 mb-3">Защо да изберете нас:</h2>
              <ul className="space-y-2 text-zinc-700">
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">✓</span>
                  <span>Сертифицирани SEO специалисти</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">✓</span>
                  <span>Доказани резултати и case studies</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">✓</span>
                  <span>Прозрачни отчети и анализи</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">✓</span>
                  <span>24/7 поддръжка и консултации</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="w-full" aria-label="SEO оптимизация визуализация">
          <div className="relative w-full">
            <Image
              src="/images/design-mode/seo-1000.jpg"
              alt="SEO оптимизация - подобрете класирането си в Google с професионални SEO услуги и одит на уебсайт"
              priority
              sizes="100vw"
              className="w-full h-auto"
              width={2000}
              height={900}
            />
          </div>
        </section>

        {/* New: Connect, collaborate, run better */}
        <SBConnectSection />
        <SBBusinessSupportSection />
        <SBSmartInvestmentSection />

        <section className="bg-gradient-to-b from-zinc-50 to-white py-16 sm:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 text-center">
            <h2 className="text-3xl sm:text-5xl font-bold text-zinc-900 mb-6">
              Готови за по-добро класиране в Google?
            </h2>
            <p className="text-lg sm:text-xl text-zinc-700 mb-8 max-w-3xl mx-auto">
              Свържете се с нашите SEO експерти днес за безплатна консултация и SEO одит на вашия сайт. Нека заедно
              подобрим вашето онлайн присъствие и увеличим трафика към вашия бизнес.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/tell-us-business"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
              >
                Безплатна SEO Консултация
              </Link>
              <Link
                href="/tell-us-business"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-blue-600 bg-white hover:bg-zinc-50 rounded-lg border-2 border-blue-600 transition-colors"
              >
                Поръчай SEO Одит
              </Link>
            </div>
          </div>
        </section>

        {/* Footer */}
        <SiteFooter forceLight />
      </main>
    </>
  )
}
