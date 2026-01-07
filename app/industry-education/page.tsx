import type { Metadata } from "next"
import IndustryClientPage from "./industry-client"

export const metadata: Metadata = {
  title: "Софтуер за Образование | Образователни Центрове, LMS Система, Онлайн Курсове",
  description:
    "Водещ софтуер за образование в България - LMS системи, платформи за онлайн обучение, управление на образователни центрове и курсове. Виртуални класни стаи, електронни дневници, дистанционно обучение, e-learning решения и образователни технологии за училища, университети и обучителни центрове.",
  keywords: [
    "софтуер за образование",
    "софтуер за образование България",
    "образователен софтуер",
    "софтуер за образователни центрове",
    "софтуер за курсове",
    "софтуер за обучение",
    "софтуер за училища",
    "софтуер за университети",
    "LMS система",
    "LMS система България",
    "система за управление на обучението",
    "платформа за онлайн обучение",
    "платформа за дистанционно обучение",
    "виртуална класна стая",
    "е-learning платформа",
    "e-learning система България",
    "дистанционно обучение софтуер",
    "онлайн курсове платформа",
    "система за онлайн курсове",
    "образователна платформа",
    "образователна технология",
    "edtech България",
    "образователен CRM",
    "управление на студенти",
    "система за управление на студенти",
    "електронен дневник",
    "цифров дневник",
    "училищна информационна система",
    "университетска система",
    "академична система",
    "система за обучителен център",
    "софтуер за езикови школи",
    "софтуер за частни училища",
    "видеоконферентна платформа за обучение",
    "интерактивно обучение",
    "геймификация в образованието",
    "мобилно обучение",
    "адаптивно обучение",
    "персонализирано обучение",
    "оценяване на студенти",
    "система за изпити",
    "онлайн тестове",
    "управление на учебен процес",
    "учебни материали",
    "курсов календар",
    "присъствие на студенти",
    "електронна библиотека",
    "learning management system Bulgaria",
    "educational software",
    "virtual classroom software",
    "online learning platform",
    "student information system",
    "school management software",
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
    url: "https://farmacademy.bg/industry-education",
    title: "Софтуер за Образование | Образователни Центрове и LMS Системи България",
    description:
      "Иновативен софтуер за образование и образователни центрове - LMS платформи, виртуални класни стаи, системи за онлайн обучение и курсове. Дигитализирайте училища, университети и обучителни центрове с нашите технологии за дистанционно обучение, управление на студенти, електронни дневници и e-learning решения.",
    siteName: "Farm Academy",
    images: [
      {
        url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ISOIEC-42001-Certification-1024-x-578-px-20-tCyNBCyhNbGSVcx1jzAtJu0utbdLRv.png",
        width: 1200,
        height: 630,
        alt: "Софтуер за образование - LMS системи и платформи за онлайн обучение",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Софтуер за Образование | LMS Системи и Онлайн Обучение България",
    description:
      "Водещ софтуер за образование в България - LMS платформи, виртуални класни стаи, системи за управление на образователни центрове и курсове, дистанционно обучение, електронни дневници и образователни технологии.",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ISOIEC-42001-Certification-1024-x-578-px-20-tCyNBCyhNbGSVcx1jzAtJu0utbdLRv.png",
    ],
  },
  alternates: {
    canonical: "https://farmacademy.bg/industry-education",
    languages: {
      "bg-BG": "https://farmacademy.bg/industry-education",
    },
  },
  category: "Educational Technology",
}

export default function IndustryPage() {
  return <IndustryClientPage />
}
