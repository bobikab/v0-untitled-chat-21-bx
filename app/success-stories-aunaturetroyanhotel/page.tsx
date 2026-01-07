import SuccessStoriesClient from "./SuccessStoriesClient"

export const metadata = {
  title:
    "AU NATURE Troyan Hotel - Уеб Дизайн за Хотел | Онлайн Резервации и Елегантен Сайт | Дигитална Трансформация в Хотелиерството",
  description:
    "История на успеха на AU NATURE Troyan Hotel - Модерен уебсайт с онлайн резервационна система, интерактивна карта с атракции и елегантен адаптивен дизайн. Silvana Patova споделя как новата платформа aunature-troyanhotel.com увеличи броя на резервациите и подобри дигиталното присъствие на бутиковия хотел в Троян. Професионален уеб дизайн за хотели в България с фокус върху потребителско изживяване и естетика.",
  keywords:
    "AU NATURE Troyan Hotel, уеб дизайн за хотели, хотелски уебсайт, онлайн резервации хотел, бутиков хотел България, хотел Троян, дигитални решения за хотели, модерен хотелски сайт, резервационна система, интерактивна карта хотел, мобилен дизайн хотел, уеб платформа за настаняване, хотелиерски бизнес онлайн, Silvana Patova, aunature-troyanhotel.com, адаптивен дизайн хотел, дигитална трансформация хотелиерство, уебсайт за къщи за гости, туристически уебсайт, online booking hotel Bulgaria, hotel website design, boutique hotel web design, responsive hotel website, accommodation booking system, hotel digital marketing, Bulgarian hotel website",
  openGraph: {
    title: "AU NATURE Troyan Hotel - Модерен Уеб Дизайн с Онлайн Резервации и Интерактивна Карта",
    description:
      "Открийте как AU NATURE Troyan Hotel трансформира присъствието си онлайн с модерна уеб платформа. Интегрирана система за резервации, интерактивна карта с локални атракции и елегантен мобилен дизайн, който отразява спокойствието и връзката с природата. Реална история на успеха от Silvana Patova на aunature-troyanhotel.com.",
    type: "article",
    locale: "bg_BG",
    url: "https://yourdomain.com/success-stories-aunaturetroyanhotel",
    siteName: "AU NATURE Troyan Hotel",
    images: [
      {
        url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-11-05%20at%2016.00.06-i5riefn3maa61tU5P8nUZGg0CDGox2.png",
        width: 1200,
        height: 630,
        alt: "AU NATURE Troyan Hotel - Модерен Уеб Дизайн с Онлайн Резервации",
      },
    ],
    article: {
      publishedTime: "2024-01-15T00:00:00Z",
      modifiedTime: new Date().toISOString(),
      authors: ["Silvana Patova"],
      tags: [
        "уеб дизайн за хотели",
        "онлайн резервации",
        "бутиков хотел",
        "хотел Троян",
        "дигитална трансформация",
        "модерен хотелски сайт",
      ],
    },
  },
  twitter: {
    card: "summary_large_image",
    title: "AU NATURE Troyan Hotel - Уеб Дизайн с Онлайн Резервации",
    description:
      "Дигитална трансформация на бутиков хотел в Троян с онлайн резервации, интерактивна карта и елегантен адаптивен дизайн. История на успеха от Silvana Patova - aunature-troyanhotel.com",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-11-05%20at%2016.00.06-i5riefn3maa61tU5P8nUZGg0CDGox2.png",
    ],
    creator: "@aunature",
  },
  alternates: {
    canonical: "https://yourdomain.com/success-stories-aunaturetroyanhotel",
    languages: {
      "bg-BG": "https://yourdomain.com/bg/success-stories-aunaturetroyanhotel",
      en: "https://yourdomain.com/en/success-stories-aunaturetroyanhotel",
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
  authors: [{ name: "Silvana Patova", url: "https://aunature-troyanhotel.com" }],
  publisher: "AU NATURE Troyan Hotel",
  category: "Хотелиерство и Туризъм",
  classification: "Business Success Story",
  other: {
    "geo.region": "BG-58",
    "geo.placename": "Troyan, Bulgaria",
    "geo.position": "42.8942;24.7167",
    ICBM: "42.8942, 24.7167",
  },
}

export default function SuccessStoriesPage() {
  return <SuccessStoriesClient />
}
