import type { Metadata } from "next"
import IndustryClientPage from "./industry-client"

export const metadata: Metadata = {
  title: "Разработка на Софтуер за Автомобилната Индустрия | Вградени Системи, CAD, IoT решения",
  description:
    "Специализирани софтуерни решения за автомобилната индустрия - вградени системи за превозни средства, CAD софтуер за инженерство, IoT телеметрия, автономно управление, електрификация и connected car технологии. Иновативни решения за производители и доставчици.",
  keywords: [
    "софтуер за автомобилна индустрия",
    "automotive software development",
    "вградени системи автомобили",
    "embedded systems automotive",
    "CAD софтуер автомобили",
    "автомобилно инженерство",
    "IoT автомобили България",
    "connected car решения",
    "телеметрия превозни средства",
    "автономно управление",
    "ADAS системи",
    "електрификация автомобили",
    "EV софтуер",
    "vehicle software platform",
    "automotive IoT платформа",
    "CAN bus интеграция",
    "OBD софтуер",
    "автомобилна диагностика",
    "fleet management система",
    "софтуер за производители автомобили",
    "automotive tier suppliers",
    "infotainment системи",
    "V2X комуникация",
    "автомобилна киберсигурност",
    "разработка софтуер автомобили България",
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
    url: "https://farmacademy.bg/industry-automotive",
    title: "Разработка на Софтуер за Автомобилната Индустрия | Вградени Системи и IoT",
    description:
      "Иновативни софтуерни решения за автомобилната индустрия - вградени системи, CAD инженерство, IoT телеметрия, автономно управление, електрификация и connected car технологии за производители и tier suppliers.",
    siteName: "Farm Academy",
    images: [
      {
        url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/resource-image-automotive-software-development-12C42Zi486q0BgXv9GkUzvbSOjAkfv.jpg",
        width: 1200,
        height: 630,
        alt: "Разработка на софтуер за автомобилната индустрия - вградени системи и IoT решения",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Разработка на Софтуер за Автомобилната Индустрия",
    description:
      "Специализирани софтуерни решения за автомобилната индустрия - вградени системи, CAD софтуер, IoT телеметрия, автономно управление и електрификация.",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/resource-image-automotive-software-development-12C42Zi486q0BgXv9GkUzvbSOjAkfv.jpg",
    ],
  },
  alternates: {
    canonical: "https://farmacademy.bg/industry-automotive",
    languages: {
      "bg-BG": "https://farmacademy.bg/industry-automotive",
    },
  },
  category: "Automotive Technology",
}

export default function IndustryPage() {
  return <IndustryClientPage />
}
