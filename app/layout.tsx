import type React from "react"
import "./globals.css"
import type { Metadata, Viewport } from "next"
import { ThemeProvider } from "@/components/theme-provider"
import { CartProvider } from "@/contexts/cart-context"
import { AppDataProvider } from "@/contexts/app-data-context"

export const metadata: Metadata = {
  title: {
    default: "NeXT - Софтуерни и Хардуерни Решения | BeNext България",
    template: "%s | NeXT България",
  },
  description:
    "Открийте иновативния свят на NeXT и разгледайте всичко за софтуерни услуги, уеб разработка, мобилни приложения, персонализиран софтуер, хардуерни продукти и технологични решения. BeNext е водеща софтуерна компания в България за бизнес трансформация.",
  keywords: [
    // Primary brand keywords
    "benext",
    "be next",
    "NeXT",
    "NeXT България",
    "benext българия",

    // General software company keywords
    "софтуерна компания в България",
    "софтуерни фирми България",
    "ИТ компании в България",
    "технологични компании България",
    "най-добрите софтуерни компании в България",
    "топ софтуерни разработчици България",
    "софтуерна компания софия",

    // Web development
    "уеб разработка България",
    "фирма за уеб сайтове България",
    "разработка на уеб приложения България",
    "уеб дизайн и програмиране България",
    "цялостни уеб решения България",
    "уеб разработка софия",

    // Mobile development
    "разработка на мобилни приложения България",
    "фирма за мобилни приложения България",
    "Android разработчици България",
    "iOS разработчици България",
    "кросплатформени мобилни приложения България",
    "Flutter разработка България",
    "React Native разработка България",

    // Custom software
    "разработка на персонализиран софтуер България",
    "индивидуални софтуерни решения България",
    "фирма за бизнес софтуер България",
    "разработка на корпоративен софтуер България",
    "аутсорсинг на софтуерна разработка България",

    // Platforms and SaaS
    "разработка на платформи България",
    "SaaS разработка България",
    "облачен софтуер България",
    "продуктова софтуерна компания България",
    "партньор за софтуерни стартъпи България",

    // Technology specific
    ".NET разработчици България",
    "Java програмисти България",
    "Node.js разработка България",
    "React разработка България",
    "Python разработчици България",
    "фирма за изкуствен интелект България",
    "AI разработка българия",

    // High intent phrases
    "най-добра софтуерна компания в България",
    "уеб и мобилна разработка България",
    "българска софтуерна фирма за стартиращи компании",
    "разработка на софтуерни платформи България",
    "персонализиран бизнес софтуер България",

    // Hardware
    "хардуерни продукти българия",
    "технологични устройства българия",
    "компютърна техника българия",
  ],
  authors: [{ name: "NeXT" }],
  creator: "NeXT",
  publisher: "NeXT",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || "https://benext.bg"),
  alternates: {
    canonical: "/",
    languages: {
      "bg-BG": "/",
      bg: "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "bg_BG",
    url: "/",
    siteName: "NeXT",
    title: "NeXT - Софтуерни и Хардуерни Решения | BeNext България",
    description:
      "Открийте иновативния свят на NeXT и разгледайте всичко за софтуерни услуги, уеб разработка, мобилни приложения, персонализиран софтуер, хардуерни продукти и технологични решения.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "NeXT - Софтуерни и Хардуерни Решения",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NeXT - Софтуерни и Хардуерни Решения | BeNext България",
    description:
      "Открийте иновативния свят на NeXT и разгледайте всичко за софтуерни услуги, уеб разработка, мобилни приложения и хардуерни продукти.",
    images: ["/og-image.png"],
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
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32", type: "image/x-icon" },
      { url: "/favicon.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
    shortcut: "/favicon.ico",
  },
  manifest: "/site.webmanifest",
  verification: {
    google: "your-google-verification-code",
    yandex: "your-yandex-verification-code",
  },
    generator: 'v0.app'
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="bg" className="light overflow-x-hidden">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "NeXT",
              alternateName: ["BeNext", "benext"],
              url: process.env.NEXT_PUBLIC_BASE_URL || "https://benext.bg",
              logo: `${process.env.NEXT_PUBLIC_BASE_URL || "https://benext.bg"}/logo.png`,
              description:
                "Водеща софтуерна компания в България, специализирана в уеб разработка, мобилни приложения, персонализиран софтуер и хардуерни решения.",
              address: {
                "@type": "PostalAddress",
                addressCountry: "BG",
                addressLocality: "София",
              },
              sameAs: [
                "https://facebook.com/benext",
                "https://twitter.com/benext",
                "https://linkedin.com/company/benext",
                "https://instagram.com/benext",
              ],
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "customer service",
                availableLanguage: ["Bulgarian", "English"],
              },
              areaServed: "BG",
              knowsAbout: [
                "Софтуерна разработка",
                "Уеб разработка",
                "Мобилни приложения",
                "Персонализиран софтуер",
                "SaaS платформи",
                "Изкуствен интелект",
                "Хардуерни продукти",
              ],
              makesOffer: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Уеб разработка",
                    description: "Професионална разработка на уеб сайтове и уеб приложения",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Мобилни приложения",
                    description: "Разработка на iOS и Android мобилни приложения",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Персонализиран софтуер",
                    description: "Индивидуални софтуерни решения за бизнеса",
                  },
                },
              ],
            }),
          }}
        />
        <style>{`
        html, body {
          overflow-x: hidden;
          width: 100%;
        }
      `}</style>
      </head>
      <body
        className="antialiased overflow-x-hidden max-w-[100vw]"
        style={{ paddingTop: "calc(var(--country-selector-height, 44px) + 44px)" }}
      >
        <ThemeProvider defaultTheme="light" storageKey="apple-theme">
          <AppDataProvider>
            <CartProvider>
              <div className="overflow-x-hidden w-full">{children}</div>
            </CartProvider>
          </AppDataProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
