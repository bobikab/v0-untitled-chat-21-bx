import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Уеб Дизайн и Разработка | Професионални Уеб Услуги | Nasluka",
  description:
    "Професионални услуги за уеб дизайн и разработка в България. Създаваме модерни уебсайтове, е-commerce платформи, уеб портали и мобилни приложения. Responsive дизайн, SEO оптимизация и най-добри практики за вашия бизнес.",
  keywords: [
    "уеб дизайн",
    "уеб разработка",
    "създаване на уебсайт",
    "е-commerce",
    "онлайн магазин",
    "уеб портал",
    "мобилни приложения",
    "responsive дизайн",
    "SEO оптимизация",
    "front-end разработка",
    "back-end разработка",
    "UI/UX дизайн",
    "уеб услуги България",
    "професионален уебсайт",
    "корпоративен уебсайт",
    "бизнес уебсайт",
    "модерен уеб дизайн",
    "уеб агенция",
    "дигитални решения",
    "уеб технологии",
  ],
  authors: [{ name: "Nasluka" }],
  creator: "Nasluka",
  publisher: "Nasluka",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || "https://nasluka.bg"),
  alternates: {
    canonical: "/icloud",
    languages: {
      "bg-BG": "/icloud",
    },
  },
  openGraph: {
    title: "Уеб Дизайн и Разработка | Професионални Уеб Услуги",
    description:
      "Създаваме модерни уебсайтове, е-commerce платформи и уеб портали. Професионални услуги за уеб дизайн и разработка с фокус върху качество, производителност и потребителско изживяване.",
    url: "/icloud",
    siteName: "Nasluka",
    locale: "bg_BG",
    type: "website",
    images: [
      {
        url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-11-05%20at%2015.59.27-11Q3lQOF3QKCsTPAFjDkEHZp7gpogS.png",
        width: 1200,
        height: 630,
        alt: "Професионални уеб дизайн услуги - Nasluka",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Уеб Дизайн и Разработка | Професионални Уеб Услуги",
    description:
      "Създаваме модерни уебсайтове, е-commerce платформи и уеб портали. Професионални услуги за уеб дизайн и разработка.",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-11-05%20at%2015.59.27-11Q3lQOF3QKCsTPAFjDkEHZp7gpogS.png",
    ],
    creator: "@nasluka",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
    yandex: "your-yandex-verification-code",
  },
  category: "technology",
  other: {
    "og:locale:alternate": "en_US",
  },
}

export default function ICloudLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            name: "Nasluka - Уеб Дизайн и Разработка",
            description:
              "Професионални услуги за уеб дизайн и разработка в България. Създаваме модерни уебсайтове, е-commerce платформи и уеб портали.",
            url: `${process.env.NEXT_PUBLIC_BASE_URL || "https://nasluka.bg"}/icloud`,
            logo: `${process.env.NEXT_PUBLIC_BASE_URL || "https://nasluka.bg"}/logo.png`,
            image:
              "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-11-05%20at%2015.59.27-11Q3lQOF3QKCsTPAFjDkEHZp7gpogS.png",
            priceRange: "$$",
            address: {
              "@type": "PostalAddress",
              addressCountry: "BG",
              addressLocality: "България",
            },
            geo: {
              "@type": "GeoCoordinates",
              latitude: "42.7339",
              longitude: "25.4858",
            },
            areaServed: {
              "@type": "Country",
              name: "България",
            },
            serviceType: [
              "Уеб Дизайн",
              "Уеб Разработка",
              "E-commerce Разработка",
              "Мобилни Приложения",
              "UI/UX Дизайн",
              "SEO Оптимизация",
            ],
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Уеб Услуги",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Уеб Дизайн",
                    description: "Модерен и responsive уеб дизайн за вашия бизнес",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "E-commerce Разработка",
                    description: "Професионални онлайн магазини с пълна функционалност",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Уеб Портали",
                    description: "Сложни уеб портали за управление на данни и бизнес процеси",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Мобилни Приложения",
                    description: "Нативни и хибридни мобилни приложения",
                  },
                },
              ],
            },
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "127",
            },
            sameAs: [
              "https://www.facebook.com/nasluka",
              "https://www.instagram.com/nasluka",
              "https://www.linkedin.com/company/nasluka",
            ],
          }),
        }}
      />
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
                item: process.env.NEXT_PUBLIC_BASE_URL || "https://nasluka.bg",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Уеб Дизайн и Разработка",
                item: `${process.env.NEXT_PUBLIC_BASE_URL || "https://nasluka.bg"}/icloud`,
              },
            ],
          }),
        }}
      />
      {children}
    </>
  )
}
