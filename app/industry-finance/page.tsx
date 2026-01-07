import type { Metadata } from "next"
import IndustryClientPage from "./industry-client"

export const metadata: Metadata = {
  title: "Софтуер за Финанси и Счетоводство | ERP, CRM, Фактуриране и Финансов Анализ",
  description:
    "Разработваме иновативни финансови системи и счетоводен софтуер - ERP системи, CRM решения, автоматизирано фактуриране, финансов анализ, платежни системи, бюджетно планиране и бизнес интелигентност за финансовия сектор.",
  keywords: [
    "софтуер за финанси",
    "счетоводен софтуер България",
    "финансов софтуер",
    "ERP система България",
    "CRM система финанси",
    "автоматизация на фактуриране",
    "финансов анализ софтуер",
    "счетоводна система",
    "платежна система",
    "бюджетно планиране софтуер",
    "разработка финансов софтуер",
    "дигитализация финанси",
    "бизнес интелигентност",
    "финансови отчети автоматизация",
    "BI софтуер финанси",
    "облачна счетоводна система",
    "финансово управление софтуер",
    "разработка на софтуер за финанси",
    "счетоводство и финанси",
    "financial software Bulgaria",
    "accounting software development",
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
    url: "https://farmacademy.bg/industry-finance",
    title: "Софтуер за Финанси и Счетоводство | ERP, CRM, Фактуриране",
    description:
      "Специализирани решения за дигитализация на финансовия сектор. Разработваме ERP системи, CRM, автоматизирано фактуриране, финансов анализ, платежни системи и бизнес интелигентност с фокус върху сигурност и ефективност.",
    siteName: "Farm Academy",
    images: [
      {
        url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/images%20%2859%29-LyGPcO3UlO2YwrgKbP9thtzxQRKz9l.jpeg",
        width: 1200,
        height: 630,
        alt: "Софтуер за финанси, счетоводство и бизнес управление",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Софтуер за Финанси и Счетоводство | ERP, CRM системи",
    description:
      "Разработваме иновативни финансови системи - ERP, CRM, автоматизирано фактуриране, финансов анализ и бизнес интелигентност.",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/images%20%2859%29-LyGPcO3UlO2YwrgKbP9thtzxQRKz9l.jpeg",
    ],
  },
  alternates: {
    canonical: "https://farmacademy.bg/industry-finance",
    languages: {
      "bg-BG": "https://farmacademy.bg/industry-finance",
    },
  },
  category: "Financial Technology",
}

export default function IndustryPage() {
  return <IndustryClientPage />
}
