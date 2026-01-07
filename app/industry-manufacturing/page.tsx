import type { Metadata } from "next"
import IndustryClientPage from "./industry-client"

export const metadata: Metadata = {
  title: "Разработка на софтуер за производство | CAD, PLM, ERP системи за фабрики",
  description:
    "Разработваме иновативни софтуерни решения за производство - CAD системи, PLM платформи, ERP софтуер, управление на качеството, IoT мониторинг и автоматизация на производствени процеси.",
  keywords: [
    "разработка на софтуер за производство",
    "производствен софтуер България",
    "CAD софтуер разработка",
    "PLM система",
    "ERP за производство",
    "софтуер за фабрики",
    "автоматизация производство",
    "управление качество производство",
    "IoT мониторинг производство",
    "цифрова трансформация производство",
    "система за контрол производство",
    "софтуерни решения за индустрия",
    "промишлен софтуер",
    "MES система",
    "производствено управление",
    "разработка на промишлени системи",
    "дигитализация производство",
    "оптимизация производствени процеси",
    "manufacturing software development",
    "промишлена автоматизация",
  ],
  authors: [{ name: "Farm Academy" }],
  creator: "Farm Academy",
  publisher: "Farm Academy",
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
  openGraph: {
    type: "website",
    locale: "bg_BG",
    url: "https://farmacademy.bg/industry-manufacturing",
    title: "Разработка на софтуер за производство | CAD, PLM, ERP системи",
    description:
      "Специализирани решения за дигитализация на производството. Разработваме CAD, PLM, ERP, управление на качеството, IoT мониторинг и системи за автоматизация.",
    siteName: "Farm Academy",
    images: [
      {
        url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/cloud-startup-pages-products-design.png-sgkGCSFnhEMswon5qsQlBtK4OYDhyi.webp",
        width: 1200,
        height: 630,
        alt: "Софтуер за производство и управление на фабрики",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Разработка на софтуер за производство | CAD, PLM, ERP системи",
    description:
      "Разработваме иновативни софтуерни решения за производство - CAD, PLM, ERP и автоматизация на производствени процеси.",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/cloud-startup-pages-products-design.png-sgkGCSFnhEMswon5qsQlBtK4OYDhyi.webp",
    ],
  },
  alternates: {
    canonical: "https://farmacademy.bg/industry-manufacturing",
    languages: {
      "bg-BG": "https://farmacademy.bg/industry-manufacturing",
    },
  },
  category: "Manufacturing Technology",
}

export default function IndustryPage() {
  return <IndustryClientPage />
}
