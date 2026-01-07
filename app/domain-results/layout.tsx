import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Търсене на Домейни | Най-добрите Цени на Домейни | NeXT България",
  description:
    "Търсете и регистрирайте домейни с най-добрите цени в България. Резервирайте вашия идеален домейн днес. Проверка на наличност, лични консултации и поддержка на български език.",
  keywords: [
    // Primary domain search keywords
    "търсене на домейни България",
    "регистрация на домейни България",
    "най-добри цени домейни България",
    "дешеви домейни България",
    "домейн регистратор България",
    "проверка домейни България",
    "резервиране домейни България",

    // Specific domain extensions
    ".bg домейни",
    ".bg домейни цена",
    ".com домейни България",
    ".net домейни България",
    ".org домейни България",
    "международни домейни България",

    // Domain pricing keywords
    "цена домейни България",
    "най-евтини домейни България",
    "домейни без скрити такси",
    "домейни с поддържка на български",
    "домейни с управление на DNS",

    // Domain search features
    "проверка наличност домейни",
    "поиск на подходящи домейни",
    "базена от домейни",
    "достъпни домейни България",
    "резервирани домейни България",

    // Business domain keywords
    "домейни за бизнес България",
    "корпоративни домейни България",
    "домейни за начинаещи България",
    "домейни за нови сайтове България",
    "домейни за online магазин България",

    // Long-tail keywords
    "как да купя домейн България",
    "кой е най-добрия домейн регистратор България",
    "домейни с и без защита България",
    "преаребиране на домейни България",
    "домейни за форуми България",

    // Comparison keywords
    "домейни по-евтини от",
    "домейни с най-добър сервис България",
    "надеждни домейн регистратори България",
    "бързо регистрирани домейни България",
  ],
  authors: [{ name: "NeXT" }],
  creator: "NeXT",
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || "https://benext.bg"),
  alternates: {
    canonical: "/domain-results",
    languages: {
      "bg-BG": "/domain-results",
      bg: "/domain-results",
    },
  },
  openGraph: {
    type: "website",
    locale: "bg_BG",
    url: "/domain-results",
    siteName: "NeXT",
    title: "Търсене на Домейни | Най-добрите Цени на Домейни | NeXT България",
    description:
      "Търсете и регистрирайте домейни с най-добрите цени в България. Проверка на наличност и резервиране на вашия идеален домейн днес.",
    images: [
      {
        url: "/og-domain-search.png",
        width: 1200,
        height: 630,
        alt: "Търсене на Домейни - NeXT България",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Търсене на Домейни | Най-добрите Цени | NeXT България",
    description:
      "Регистрирайте домейни с най-добрите цени в България. Резервирайте днес със 100% поддържка на български.",
    images: ["/og-domain-search.png"],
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

export default function DomainResultsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
