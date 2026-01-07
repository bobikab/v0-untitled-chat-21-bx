import SuccessStoriesClient from "./SuccessStoriesClient"

export const metadata = {
  title: "Farm Academy - Онлайн Магазин за Био Добавки за Земеделието | История на Успех | Уникален Дизайн и Анимации",
  description:
    "Открийте историята как създадохме farm-academy.eu - иновативен онлайн магазин за био добавки за земеделието с уникален уеб дизайн, интерактивни анимации и модерна функционалност. Платформа със свежест и страст към иновативното земеделие и устойчивото развитие в България.",
  keywords:
    "Farm Academy, онлайн магазин земеделие, био добавки за земеделието, земеделски продукти България, иновативно земеделие, уникален уеб дизайн, интерактивни анимации, устойчиво земеделие, органични добавки, farm-academy.eu, агрикултурни решения, земеделски иновации, био продукти за растения, екологично земеделие, модерен земеделски магазин, уеб дизайн България, е-комърс земеделие, агро технологии",
  openGraph: {
    title: "Farm Academy - Онлайн Магазин за Био Добавки | Иновативен Дизайн и Анимации",
    description:
      "Създадохме farm-academy.eu - онлайн магазин за био добавки за земеделието с уникален дизайн, впечатляващи анимации и свежест. Иновативна платформа със страст към устойчивото и иновативно земеделие в България.",
    type: "article",
    locale: "bg_BG",
    url: "https://farm-academy.eu/success-stories-farm-academy",
    siteName: "Farm Academy",
    images: [
      {
        url: "/images/farm-academy/logo.png",
        width: 1200,
        height: 630,
        alt: "Farm Academy - Онлайн Магазин за Био Добавки за Земеделието",
      },
    ],
    article: {
      publishedTime: "2024-01-15T00:00:00Z",
      modifiedTime: new Date().toISOString(),
      author: "Farm Academy",
      tags: ["земеделие", "био добавки", "иновации", "уеб дизайн", "е-комърс", "България"],
    },
  },
  twitter: {
    card: "summary_large_image",
    title: "Farm Academy - Онлайн Магазин за Био Добавки за Земеделието",
    description:
      "Иновативна платформа за био добавки с уникален дизайн, анимации и страст към иновативното земеделие. Открийте нашата история на успех.",
    images: ["/images/farm-academy/logo.png"],
    creator: "@farmacademy",
  },
  alternates: {
    canonical: "https://farm-academy.eu/success-stories-farm-academy",
    languages: {
      "bg-BG": "https://farm-academy.eu/bg/success-stories-farm-academy",
      en: "https://farm-academy.eu/en/success-stories-farm-academy",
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
  other: {
    "article:section": "История на Успех",
    "article:tag": "Онлайн Магазин, Био Добавки, Земеделие, Иновации, Уеб Дизайн",
    "geo.region": "BG",
    "geo.placename": "България",
    "application-name": "Farm Academy",
    "apple-mobile-web-app-title": "Farm Academy",
    "msapplication-TileColor": "#4a7c59",
  },
}

export default function SuccessStoriesPage() {
  return <SuccessStoriesClient />
}
