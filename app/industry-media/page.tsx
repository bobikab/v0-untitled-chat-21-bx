import type { Metadata } from "next"
import IndustryClientPage from "./industry-client"

export const metadata: Metadata = {
  title: "Медицински Софтуер за Болници и Медицински Центрове | EHR, HMS, ERS системи",
  description:
    "Разработваме иновативни системи за управление на болници и медицински центрове - Електронно здравно досие (EHR), Болнична информационна система (HMS), Спешна помощ (ERS), Онлайн резервации, Дистанционен мониторинг (RPM) и HTA решения.",
  keywords: [
    "медицински софтуер",
    "болнична информационна система",
    "EHR система България",
    "електронно здравно досие",
    "HMS софтуер",
    "система за болници",
    "медицински център софтуер",
    "спешна помощ ERS",
    "онлайн резервации болница",
    "дистанционен мониторинг пациенти",
    "RPM система",
    "HTA софтуер",
    "оценка здравни технологии",
    "медицинска информационна система",
    "дигитализация здравеопазване",
    "телемедицина България",
    "healthcare software Bulgaria",
    "болнично управление",
    "пациентско досие",
    "медицински софтуер България",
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
    url: "https://farmacademy.bg/industry",
    title: "Медицински Софтуер за Болници | EHR, HMS, ERS системи",
    description:
      "Специализирани решения за дигитализация на болници и медицински центрове. Разработваме EHR, HMS, ERS, онлайн резервации, RPM и HTA системи с фокус върху сигурност и ефективност.",
    siteName: "Farm Academy",
    images: [
      {
        url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/HMA-Infographic-Telehealth-EDmUE6w28caI36glImcpALW1WQPzcj.png",
        width: 1200,
        height: 630,
        alt: "Медицински софтуер за болници и здравни заведения",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Медицински Софтуер за Болници | EHR, HMS, ERS системи",
    description:
      "Разработваме иновативни системи за управление на болници - EHR, HMS, ERS, онлайн резервации, RPM и HTA решения.",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/HMA-Infographic-Telehealth-EDmUE6w28caI36glImcpALW1WQPzcj.png",
    ],
  },
  alternates: {
    canonical: "https://farmacademy.bg/industry",
    languages: {
      "bg-BG": "https://farmacademy.bg/industry",
    },
  },
  category: "Healthcare Technology",
}

export default function IndustryPage() {
  return <IndustryClientPage />
}
