import Image from "next/image"
import Link from "next/link"
import { ChevronRight } from "lucide-react"
import BusinessFeatureCarousel from "@/components/business-feature-carousel"
import BusinessNextStep from "@/components/business-next-step"
import type { Metadata } from "next"

import Navigation from "@/components/navigation"
import AppleFooter from "@/components/apple-footer"

export const metadata: Metadata = {
  title: "Успешни Клиенти | Истории на Успех и Бизнес Трансформация",
  description:
    "Открийте вдъхновяващи истории на успех от нашите клиенти. Вижте как водещи компании в България трансформираха своите бизнеси - от малки предприятия до големи корпорации. Реални резултати, доказани решения.",
  keywords: [
    "успешни клиенти",
    "истории на успех",
    "бизнес трансформация",
    "корпоративни решения",
    "малки предприятия",
    "големи корпорации",
    "бизнес иновации",
    "дигитална трансформация",
    "клиентски отзиви",
    "референции",
  ],
  openGraph: {
    title: "Вижте Нашите Успешни Клиенти | Реални Истории на Успех",
    description:
      "Открийте как водещи компании постигнаха забележителни резултати с нашите решения. Вдъхновяващи истории от малки стартъпи до големи корпорации.",
    type: "website",
    locale: "bg_BG",
    siteName: "Нашите Клиенти",
    images: [
      {
        url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-10-05%20at%2023.33.49-aNp2EiWVAjgRSKBCaGMlkQzdEEy6DI.png",
        width: 1200,
        height: 630,
        alt: "Успешни бизнес клиенти - Дашборд със статистики",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Успешни Клиенти | Истории на Бизнес Трансформация",
    description:
      "Вдъхновяващи истории от компании, които постигнаха забележителни резултати. От малки предприятия до големи корпорации.",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-10-05%20at%2023.33.49-aNp2EiWVAjgRSKBCaGMlkQzdEEy6DI.png",
    ],
  },
  alternates: {
    canonical: "/business",
    languages: {
      "bg-BG": "/business",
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

export default function BusinessPage() {
  return (
    <main className="min-h-screen bg-[#f5f5f7] text-zinc-900">
      {/* Site navigation (existing component) */}
      <Navigation />

      {/* Hero */}
      <section aria-labelledby="business-hero-title" className="bg-[#f5f5f7] border-b border-zinc-200">
        <div className="mx-auto max-w-5xl px-6 py-16 md:py-24 text-center">
          <p className="text-sm font-semibold tracking-wide text-zinc-500">Нашите Клиенти</p>
          <h1
            id="business-hero-title"
            className="mt-3 text-4xl leading-[1.05] font-extrabold tracking-tight md:text-6xl lg:text-7xl"
          >
            <span className="block">Вижте нашите</span>
            <span className="block">успешни клиенти.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-base md:text-lg text-zinc-600">
            Открийте как водещи компании и предприемачи трансформираха своите бизнеси с нашите решения. От малки
            стартъпи до големи корпорации — техните истории на успех вдъхновяват и показват какво е възможно.
          </p>
        </div>
      </section>

      {/* Cards */}
      <section aria-label="Choose your business size" className="py-12 md:py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-6 md:grid-cols-2 md:gap-10">
          {/* Small Business card */}
          <Link
            href="/tell-us-business"
            className="group relative block overflow-hidden rounded-3xl bg-black shadow-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
          >
            <div className="relative h-[380px] md:h-[460px]">
              <Image
                src="/images/design-mode/Screenshot%202025-10-05%20at%2023.33.49.png"
                alt="Small business team working together in an office"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                priority
              />
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            </div>
            <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 text-white">
              <p className="text-xs md:text-sm font-medium text-zinc-300">Малки Предприятия</p>
              <h3 className="mt-1 text-2xl md:text-3xl font-semibold leading-tight">
                Ефективност
                <span className="hidden sm:inline"> </span>
                <span className="block sm:inline">в действие.</span>
              </h3>
              <span className="mt-3 inline-flex items-center text-sky-300 hover:text-sky-200">
                Научете повече
                <ChevronRight className="ml-1 h-4 w-4" aria-hidden="true" />
              </span>
            </div>
          </Link>

          {/* Enterprise card */}
          <Link
            href="/tell-us-business"
            className="group relative block overflow-hidden rounded-3xl bg-black shadow-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
          >
            <div className="relative h-[380px] md:h-[460px]">
              <Image
                src="/images/design-mode/Screenshot%202025-10-05%20at%2023.47.43.png"
                alt="Enterprise team using technology in a control room"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            </div>
            <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 text-white">
              <p className="text-xs md:text-sm font-medium text-zinc-300">Големи Корпорации</p>
              <h3 className="mt-1 text-2xl md:text-3xl font-semibold leading-tight">
                Иновации.
                <span className="hidden sm:inline"> </span>
                <span className="block sm:inline">Без компромиси.</span>
              </h3>
              <span className="mt-3 inline-flex items-center text-sky-300 hover:text-sky-200">
                Научете повече
                <ChevronRight className="ml-1 h-4 w-4" aria-hidden="true" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* Carousel */}
      <BusinessFeatureCarousel />

      {/* Next Step CTA section */}
      <BusinessNextStep />

      {/* Footer */}
      <footer role="contentinfo" className="bg-white">
        <AppleFooter />
      </footer>
    </main>
  )
}
