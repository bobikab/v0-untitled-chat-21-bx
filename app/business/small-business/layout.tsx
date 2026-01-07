import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Разработка на Информативен и Фирмен Уебсайт | Изработка на Уебсайт | BeNext.bg",
  description:
    "Професионална разработка на информативен и фирмен уебсайт в България. Изработка на уебсайт с модерен дизайн, SEO оптимизация и сигурност. Създаване на корпоративен уебсайт за вашия бизнес. Експертна изработка на сайтове.",
  keywords: [
    "информативен уебсайт",
    "фирмен уебсайт",
    "изработка на уебсайт",
    "разработка на уебсайт",
    "създаване на уебсайт",
    "корпоративен уебсайт",
    "бизнес уебсайт",
    "уеб дизайн",
    "изработка на сайт",
    "уеб разработка",
    "професионален уебсайт",
    "дизайн на уебсайт",
    "SEO оптимизация",
    "уебсайт за фирма",
    "бизнес сайт",
    "изработка на фирмен сайт",
    "разработка на информативен сайт",
    "създаване на бизнес уебсайт",
    "уеб решения",
    "дигитално присъствие",
  ],
  openGraph: {
    title: "Разработка на Информативен и Фирмен Уебсайт | BeNext.bg",
    description:
      "Професионална изработка на уебсайт за вашия бизнес. Модерен дизайн, SEO оптимизация, сигурност и поддръжка. Създайте перфектния корпоративен уебсайт днес.",
    url: "https://benext.bg/business/small-business",
    siteName: "BeNext.bg - Разработка на Уебсайти",
    locale: "bg_BG",
    type: "website",
    images: [
      {
        url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/decarbonization-sustainability-hero-banner-1920x1080-w0IYOhKred1yVNZE2JS6Y5ITubGG7q.jpg",
        width: 1920,
        height: 1080,
        alt: "Професионална разработка на информативен и фирмен уебсайт",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Разработка на Информативен и Фирмен Уебсайт",
    description: "Професионална изработка на уебсайт за вашия бизнес. Модерен дизайн, SEO оптимизация и сигурност.",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/decarbonization-sustainability-hero-banner-1920x1080-w0IYOhKred1yVNZE2JS6Y5ITubGG7q.jpg",
    ],
  },
  alternates: {
    canonical: "https://benext.bg/business/small-business",
    languages: {
      "bg-BG": "https://benext.bg/business/small-business",
    },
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
  verification: {
    google: "your-google-verification-code",
  },
}

export default function SmallBusinessLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            name: "BeNext.bg - Разработка на Уебсайти",
            description:
              "Професионална разработка на информативен и фирмен уебсайт. Изработка на уебсайт с модерен дизайн, SEO оптимизация и сигурност за вашия бизнес.",
            url: "https://benext.bg/business/small-business",
            telephone: "+359888827634",
            areaServed: {
              "@type": "Country",
              name: "България",
            },
            priceRange: "$$",
            address: {
              "@type": "PostalAddress",
              addressCountry: "BG",
            },
            availableLanguage: ["Bulgarian"],
            serviceType: [
              "Разработка на информативен уебсайт",
              "Изработка на фирмен уебсайт",
              "Създаване на корпоративен уебсайт",
              "Уеб дизайн",
              "SEO оптимизация",
              "Уеб разработка",
            ],
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "150",
            },
            offers: {
              "@type": "Offer",
              description: "Професионална разработка на уебсайт за малък и среден бизнес",
              availability: "https://schema.org/InStock",
            },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Разработка на Информативен и Фирмен Уебсайт",
            description:
              "Професионална изработка на уебсайт за вашия бизнес с модерен дизайн, SEO оптимизация и сигурност",
            url: "https://benext.bg/business/small-business",
            inLanguage: "bg-BG",
            isPartOf: {
              "@type": "WebSite",
              name: "BeNext.bg",
              url: "https://benext.bg",
            },
            breadcrumb: {
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Начало",
                  item: "https://benext.bg",
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Бизнес",
                  item: "https://benext.bg/business",
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: "Разработка на Уебсайт",
                  item: "https://benext.bg/business/small-business",
                },
              ],
            },
            mainEntity: {
              "@type": "Service",
              serviceType: "Разработка на Уебсайт",
              provider: {
                "@type": "Organization",
                name: "BeNext.bg",
                telephone: "+359888827634",
              },
            },
          }),
        }}
      />
      {children}
    </>
  )
}
