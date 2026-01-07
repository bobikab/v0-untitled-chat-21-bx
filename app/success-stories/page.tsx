import SuccessStoriesClient from "./SuccessStoriesClient"

export const metadata = {
  title: "Истории на Успех - Дигитални Решения за Бизнеса | Мадикс, Farm Academy, AuNature, Nasluka",
  description:
    "Открийте как помогнахме на Мадикс да автоматизира производството и да увеличи печалбите с 40%. Вижте успешните истории на Nasluka, Farm Academy и AuNature Troyan Hotel. Комплексни дигитални решения за производство, онлайн магазини и бизнес системи в България.",
  keywords:
    "истории на успех, дигитална трансформация, онлайн магазин България, система за производство, автоматизация на бизнес процеси, управление на производството, онлайн магазин за риболов, Farm Academy, AuNature hotel, Мадикс успех, бизнес софтуер България",
  openGraph: {
    title: "Истории на Успех - Клиенти | Дигитални Решения за Бизнес Трансформация",
    description:
      "Прочетете как Мадикс постигна 100% автоматизация на производството и 40% ръст на онлайн продажбите. Успешни проекти с Nasluka, Farm Academy и AuNature Troyan Hotel.",
    type: "website",
    locale: "bg_BG",
    url: "https://yourdomain.com/success-stories",
    siteName: "Мадикс Дигитални Решения",
    images: [
      {
        url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/new-madiks-IPtE9zUvYDeJMarmEnrZe8Hzim1Ljz.png",
        width: 1200,
        height: 630,
        alt: "Мадикс - Истории на Успех",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Истории на Успех - Дигитални Решения за Бизнес Трансформация",
    description:
      "Мадикс постигна 100% автоматизация на производството. Вижте успешните истории на нашите клиенти - Nasluka, Farm Academy, AuNature.",
    images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/new-madiks-IPtE9zUvYDeJMarmEnrZe8Hzim1Ljz.png"],
  },
  alternates: {
    canonical: "https://yourdomain.com/success-stories",
    languages: {
      "bg-BG": "https://yourdomain.com/bg/success-stories",
      en: "https://yourdomain.com/en/success-stories",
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
}

export default function SuccessStoriesPage() {
  return <SuccessStoriesClient />
}
