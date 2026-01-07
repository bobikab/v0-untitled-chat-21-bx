import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Разработка на Онлайн Магазин | Пълна Система за Управление | NeXT България",
  description:
    "Професионална разработка на онлайн магазин с пълна система за управление. Интегрирано решение за е-commerce, производство, логистика и склад. Най-добрата платформа за онлайн търговия в България от BeNext.",
  keywords: [
    // Primary keywords - online store development
    "разработка на онлайн магазин",
    "разработка на онлайн магазин българия",
    "разработка на онлайн магазин софия",
    "изработка на онлайн магазин",
    "създаване на онлайн магазин",
    "направа на онлайн магазин",
    "фирма за онлайн магазини",
    "фирма за онлайн магазини българия",

    // E-commerce related
    "е-commerce разработка",
    "e-commerce платформа българия",
    "онлайн магазин платформа",
    "система за онлайн магазин",
    "уеб магазин разработка",
    "интернет магазин разработка",
    "професионален онлайн магазин",
    "изработка на уеб магазин",

    // Management systems
    "система за управление на магазин",
    "erp система за онлайн магазин",
    "crm за онлайн магазин",
    "управление на онлайн магазин",
    "софтуер за онлайн магазин",
    "платформа за електронна търговия",

    // Integrated solutions
    "интегрирана система за онлайн търговия",
    "онлайн магазин със склад",
    "онлайн магазин с логистика",
    "онлайн магазин с производство",
    "пълна система за е-commerce",

    // Business solutions
    "онлайн магазин за бизнес",
    "корпоративен онлайн магазин",
    "b2b онлайн магазин",
    "b2c онлайн магазин",
    "онлайн магазин за фирми",

    // Technology specific
    "персонализиран онлайн магазин",
    "онлайн магазин по поръчка",
    "индивидуален онлайн магазин",
    "модерен онлайн магазин",
    "иновативен онлайн магазин",

    // Location specific
    "разработка на онлайн магазин софия",
    "онлайн магазин разработчици българия",
    "най-добра фирма за онлайн магазини българия",

    // Service related
    "поддръжка на онлайн магазин",
    "оптимизация на онлайн магазин",
    "seo за онлайн магазин",
    "дизайн на онлайн магазин",

    // Brand
    "benext онлайн магазин",
    "next онлайн магазин",
    "benext българия",
  ],
  authors: [{ name: "NeXT" }],
  creator: "NeXT",
  publisher: "NeXT",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/ipad-air",
    languages: {
      "bg-BG": "/ipad-air",
      bg: "/ipad-air",
    },
  },
  openGraph: {
    type: "website",
    locale: "bg_BG",
    url: "/ipad-air",
    siteName: "NeXT",
    title: "Разработка на Онлайн Магазин | Пълна Система за Управление | NeXT",
    description:
      "Професионална разработка на онлайн магазин с пълна система за управление. Интегрирано решение за е-commerce, производство, логистика и склад. Най-добрата платформа за онлайн търговия в България.",
    images: [
      {
        url: "/og-ipad-air.png",
        width: 1200,
        height: 630,
        alt: "Разработка на Онлайн Магазин - Пълна Система за Управление",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Разработка на Онлайн Магазин | Пълна Система за Управление",
    description:
      "Професионална разработка на онлайн магазин с интегрирано решение за е-commerce, производство, логистика и склад.",
    images: ["/og-ipad-air.png"],
    creator: "@benext",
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
}

export default function IpadAirLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      {/* JSON-LD Structured Data for better SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Разработка на Онлайн Магазин",
            description:
              "Професионална разработка на онлайн магазин с пълна система за управление. Интегрирано решение за е-commerce, производство, логистика и склад.",
            provider: {
              "@type": "Organization",
              name: "NeXT",
              alternateName: ["BeNext", "benext"],
              url: process.env.NEXT_PUBLIC_BASE_URL || "https://benext.bg",
              logo: `${process.env.NEXT_PUBLIC_BASE_URL || "https://benext.bg"}/logo.png`,
              address: {
                "@type": "PostalAddress",
                addressCountry: "BG",
                addressLocality: "София",
              },
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "sales",
                availableLanguage: ["Bulgarian", "English"],
              },
            },
            serviceType: "Разработка на Онлайн Магазин",
            areaServed: {
              "@type": "Country",
              name: "България",
            },
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Услуги за Онлайн Магазини",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Разработка на Онлайн Магазин",
                    description:
                      "Професионална разработка на персонализиран онлайн магазин с модерен дизайн и функционалност",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Система за Управление на Магазин",
                    description: "Интегрирана ERP/CRM система за пълно управление на онлайн магазин, склад и логистика",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "E-commerce Платформа",
                    description: "Цялостна платформа за електронна търговия с интеграция на производство и логистика",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Поддръжка и Оптимизация",
                    description: "Непрекъсната поддръжка, SEO оптимизация и подобрения на онлайн магазина",
                  },
                },
              ],
            },
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "127",
              bestRating: "5",
              worstRating: "1",
            },
            offers: {
              "@type": "AggregateOffer",
              priceCurrency: "BGN",
              lowPrice: "2999",
              highPrice: "49999",
              offerCount: "4",
            },
          }),
        }}
      />

      {/* Breadcrumb Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Начало",
                item: process.env.NEXT_PUBLIC_BASE_URL || "https://benext.bg",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Разработка на Онлайн Магазин",
                item: `${process.env.NEXT_PUBLIC_BASE_URL || "https://benext.bg"}/ipad-air`,
              },
            ],
          }),
        }}
      />

      {/* FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "Колко струва разработката на онлайн магазин?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Цената за разработка на онлайн магазин варира в зависимост от функционалностите и сложността. Предлагаме решения от базови онлайн магазини до пълни интегрирани системи с управление на склад, производство и логистика.",
                },
              },
              {
                "@type": "Question",
                name: "Колко време отнема разработката на онлайн магазин?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Времето за разработка зависи от сложността на проекта. Базов онлайн магазин може да бъде готов за 2-4 седмици, докато пълна интегрирана система може да отнеме 2-6 месеца.",
                },
              },
              {
                "@type": "Question",
                name: "Какви функционалности включва системата за управление?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Нашата система включва управление на продукти, поръчки, клиенти, склад, логистика, производство, финанси, отчети и анализи. Всичко е интегрирано в една платформа за максимална ефективност.",
                },
              },
              {
                "@type": "Question",
                name: "Предлагате ли поддръжка след пускането на магазина?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Да, предлагаме пълна техническа поддръжка, актуализации, SEO оптимизация и непрекъснато развитие на вашия онлайн магазин.",
                },
              },
            ],
          }),
        }}
      />
      {children}
    </>
  )
}
