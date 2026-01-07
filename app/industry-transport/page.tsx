import type { Metadata } from "next"
import IndustryClientPage from "./industry-client"

export const metadata: Metadata = {
  title: "Система за логистика и транспорт | TMS софтуер за управление на превози | Farm Academy",
  description:
    "Водеща система за логистика и транспорт в България. Разработваме TMS софтуер, система за управление на автопарк, GPS проследяване на превозни средства, оптимизация на маршрути, управление на товари и логистични процеси. Дигитализирайте вашата транспортна компания с нашите иновативни решения.",
  keywords: [
    "система за логистика и транспорт",
    "система за логистика",
    "система за транспорт",
    "TMS система България",
    "софтуер за логистика и транспорт",
    "транспортна управленска система",
    "софтуер за управление на превози",
    "логистична система България",
    "система за управление на транспорт",
    "TMS софтуер България",
    "Fleet Management система",
    "система за управление на автопарк",
    "GPS система за проследяване",
    "система за оптимизация на маршрути",
    "система за управление на товари",
    "WMS складова система",
    "спедиторска система България",
    "софтуер за превозвачи",
    "транспортен софтуер",
    "логистичен софтуер България",
    "система за управление на доставки",
    "телематична система",
    "дигитална логистика",
    "автоматизация на транспорт",
    "транспортни решения България",
    "логистични системи",
    "система за проследяване на товари",
    "софтуер за транспортна компания",
    "cloud TMS система",
    "система за логистични процеси",
    "интегрирана транспортна система",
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
    url: "https://farmacademy.bg/industry-transport",
    title: "Система за логистика и транспорт | TMS софтуер България | Farm Academy",
    description:
      "Професионална система за логистика и транспорт. Разработваме TMS софтуер за управление на превози, GPS проследяване, оптимизация на маршрути и управление на автопарк. Дигитализирайте транспортните процеси с най-добрата логистична система в България.",
    siteName: "Farm Academy",
    images: [
      {
        url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Transportation%20Management%20System%20Feature%20Image-Y8VDJ0ySsd4MZaPGbd7EkeohUZZPzJ.webp",
        width: 1200,
        height: 630,
        alt: "Система за логистика и транспорт - TMS софтуер за управление на превози",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Система за логистика и транспорт | TMS софтуер България",
    description:
      "Водеща система за логистика и транспорт. TMS софтуер за управление на превози, GPS проследяване, оптимизация на маршрути и управление на товари. Иновативни логистични решения за България.",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Transportation%20Management%20System%20Feature%20Image-Y8VDJ0ySsd4MZaPGbd7EkeohUZZPzJ.webp",
    ],
  },
  alternates: {
    canonical: "https://farmacademy.bg/industry-transport",
    languages: {
      "bg-BG": "https://farmacademy.bg/industry-transport",
    },
  },
  category: "Система за логистика и транспорт",
}

export default function IndustryPage() {
  return <IndustryClientPage />
}
