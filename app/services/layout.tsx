import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Дигитални Услуги | Уеб разработка, CAD дизайн, Маркетинг, SEO | NeXT Bulgaria",
  description:
    "Професионални дигитални услуги в България: Уеб разработка и онлайн магазини, CAD дизайн и 3D визуализации, дигитален маркетинг и SEO оптимизация, мобилни приложения за iOS и Android, бизнес автоматизация, софтуерни решения и ИТ услуги.",
  keywords: [
    "уеб разработка България",
    "онлайн магазин",
    "CAD дизайн",
    "3D визуализация",
    "дигитален маркетинг",
    "SEO оптимизация",
    "реклама онлайн",
    "мобилни приложения",
    "iOS приложения",
    "Android приложения",
    "бизнес автоматизация",
    "софтуерни решения",
    "ИТ услуги България",
    "каталогови уебсайтове",
    "информативни сайтове",
    "корпоративни уебсайтове",
    "електронна търговия",
    "e-commerce Bulgaria",
    "web development Bulgaria",
  ],
  authors: [{ name: "NeXT Bulgaria" }],
  creator: "NeXT Bulgaria",
  publisher: "NeXT Bulgaria",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "Дигитални Услуги | Уеб разработка, CAD дизайн, Маркетинг | NeXT Bulgaria",
    description:
      "Професионална уеб разработка и онлайн магазини, CAD дизайн, дигитален маркетинг, SEO, мобилни приложения, бизнес автоматизация и ИТ услуги в България.",
    url: "https://yourdomain.com/services",
    siteName: "NeXT Bulgaria",
    images: [
      {
        url: "/images/services-hero-scene.png",
        width: 1200,
        height: 630,
        alt: "NeXT Bulgaria Дигитални Услуги",
      },
    ],
    locale: "bg_BG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Дигитални Услуги | NeXT Bulgaria",
    description:
      "Професионални дигитални услуги: Уеб разработка, CAD дизайн, маркетинг, SEO, мобилни приложения и ИТ решения.",
    images: ["/images/services-hero-scene.png"],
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
    canonical: "https://yourdomain.com/services",
    languages: {
      "bg-BG": "https://yourdomain.com/services",
      "en-US": "https://yourdomain.com/en/services",
    },
  },
}

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            name: "NeXT Bulgaria - Дигитални Услуги",
            description:
              "Професионални дигитални услуги в България: Уеб разработка, онлайн магазини, CAD дизайн, маркетинг, SEO, мобилни приложения и ИТ услуги",
            url: "https://yourdomain.com/services",
            logo: "https://yourdomain.com/next-logo.png",
            image: "/images/services-hero-scene.png",
            address: {
              "@type": "PostalAddress",
              addressCountry: "BG",
              addressLocality: "София",
            },
            priceRange: "$$",
            serviceType: [
              "Уеб разработка",
              "Онлайн магазини",
              "CAD дизайн",
              "3D визуализации",
              "Дигитален маркетинг",
              "SEO оптимизация",
              "Реклама",
              "Мобилни приложения",
              "Бизнес автоматизация",
              "Софтуерни решения",
              "ИТ услуги",
              "Каталогови уебсайтове",
              "Информативни сайтове",
            ],
            areaServed: {
              "@type": "Country",
              name: "България",
            },
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "127",
            },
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
                item: "https://yourdomain.com",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Услуги",
                item: "https://yourdomain.com/services",
              },
            ],
          }),
        }}
      />
      {children}
    </>
  )
}
