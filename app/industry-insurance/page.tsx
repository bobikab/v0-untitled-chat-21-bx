import type { Metadata } from "next"
import IndustryClientPage from "./industry-client"

export const metadata: Metadata = {
  title: "Софтуер за Застраховане | Системи за Управление на Застрахователни Полици и Щети",
  description:
    "Разработваме иновативни софтуерни системи за застрахователни компании - управление на полици, обработка на щети, CRM за застраховки, автоматизация на процеси, изчисление на премии, фрод анализ и интеграция с партньори. Цифрова трансформация на застрахователния бизнес.",
  keywords: [
    "софтуер за застраховане",
    "система за застраховане",
    "застрахователен софтуер",
    "управление на полици",
    "обработка на щети",
    "CRM за застраховки",
    "автоматизация застраховане",
    "изчисление на премии",
    "фрод анализ застраховки",
    "дигитализация застраховане",
    "застрахователна платформа",
    "insurance software Bulgaria",
    "policy management system",
    "claims processing software",
    "застрахователен мениджмънт",
    "digital insurance platform",
    "insurtech България",
    "застрахователна технология",
    "онлайн застраховки",
    "автоматизация на щети",
    "анализ на риск",
    "застрахователна аналитика",
    "интеграция застраховки",
    "mobile insurance app",
    "застрахователно портал",
    "underwriting software",
    "застрахователна дистрибуция",
    "broker management system",
    "reinsurance platform",
    "застрахователен документооборот",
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
    url: "https://farmacademy.bg/industry-insurance",
    title: "Софтуер за Застраховане | Системи за Управление на Застрахователни Полици",
    description:
      "Специализирани софтуерни решения за застрахователни компании, брокери и агенти. Управление на полици, обработка на щети, CRM, автоматизация, фрод анализ и цифрова трансформация на застрахователния бизнес.",
    siteName: "Farm Academy",
    images: [
      {
        url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/img_7-1024x633-yzPj3jrPyvmA9kOA2v1bgtn3hqP7fG.jpg",
        width: 1200,
        height: 630,
        alt: "Софтуер за застраховане - управление на полици и щети",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Софтуер за Застраховане | Системи за Управление на Застрахователни Полици",
    description:
      "Разработваме иновативни софтуерни системи за застрахователни компании - управление на полици, обработка на щети, CRM, автоматизация и цифрова трансформация.",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/img_7-1024x633-yzPj3jrPyvmA9kOA2v1bgtn3hqP7fG.jpg",
    ],
  },
  alternates: {
    canonical: "https://farmacademy.bg/industry-insurance",
    languages: {
      "bg-BG": "https://farmacademy.bg/industry-insurance",
    },
  },
  category: "Insurance Technology",
}

export default function IndustryPage() {
  return <IndustryClientPage />
}
