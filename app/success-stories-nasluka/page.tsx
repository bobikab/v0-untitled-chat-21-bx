import SuccessStoriesClient from "./SuccessStoriesClient"

export const metadata = {
  title: "Наслука - История на Успех | Онлайн Магазин за Риболовни Принадлежности | Уеб Разработка България",
  description:
    "Разгледайте историята на успеха на Наслuka - водещ български онлайн магазин за риболовни принадлежности. Научете как персонализираният онлайн магазин и модерната администраторска система увеличиха продажбите с 60% и автоматизираха управлението на инвентара с 90%. Професионална уеб разработка, e-commerce решения и дигитална трансформация за бизнеса.",
  keywords:
    "Наслука онлайн магазин, риболовни принадлежности България, онлайн магазин за риболов, уеб разработка България, e-commerce решения, персонализиран онлайн магазин, администраторска система за магазин, дигитална трансформация бизнес, автоматизация на онлайн магазин, управление на инвентар, система за управление на продукти, онлайн търговия България, уеб дизайн за магазини, история на успех уеб разработка, nasluka-bg.com, риболовно оборудване онлайн, въдици и макари България, примамки за риболов, професионална уеб платформа, увеличаване на онлайн продажби, модерен онлайн магазин, SEO оптимизация магазин, мобилен онлайн магазин, responsive уеб дизайн България",
  openGraph: {
    title: "Наслука - История на Успех | Увеличение на Продажбите с 60% | Онлайн Магазин за Риболов",
    description:
      "Открийте как Наслука постигна 60% ръст на онлайн продажбите и 90% оптимизация на управлението на инвентара. Персонализиран онлайн магазин с над 2000 активни продукта, модерна администраторска част и 24/7 достъпност. Водеща история на успех в дигиталната трансформация на българския e-commerce сектор.",
    type: "website",
    locale: "bg_BG",
    url: "https://yourdomain.com/success-stories-nasluka",
    siteName: "Наслука",
    images: [
      {
        url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/nasluka-logo%20%281%29-xY4gxRraeMK8LMGhOj01I2zRBCJqRx.webp",
        width: 1200,
        height: 630,
        alt: "Наслука - Онлайн Магазин за Риболовни Принадлежности - История на Успех",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Наслука - Увеличение на Продажбите с 60% | E-commerce История на Успех",
    description:
      "Как персонализираният онлайн магазин и модерната администраторска система помогнаха на Наслука да постигне 60% ръст на продажбите. Вижте пълната история на успеха на водещия български онлайн магазин за риболовни принадлежности.",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/nasluka-logo%20%281%29-xY4gxRraeMK8LMGhOj01I2zRBCJqRx.webp",
    ],
  },
  alternates: {
    canonical: "https://yourdomain.com/success-stories-nasluka",
    languages: {
      "bg-BG": "https://yourdomain.com/bg/success-stories-nasluka",
      en: "https://yourdomain.com/en/success-stories-nasluka",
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
    "article:published_time": "2024-01-15T00:00:00Z",
    "article:modified_time": new Date().toISOString(),
    "article:author": "Наслука",
    "article:section": "Истории на Успех",
    "article:tag": "Уеб Разработка, E-commerce, Онлайн Магазин, Дигитална Трансформация, България",
  },
}

export default function SuccessStoriesPage() {
  return <SuccessStoriesClient />
}
