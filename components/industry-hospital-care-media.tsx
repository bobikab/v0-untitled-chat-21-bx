"use client"

import Image from "next/image"
import { useRef } from "react"
import { ChevronLeft, ChevronRight, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const slides = [
  {
    id: "doc-corridor",
    caption: "Професионален софтуер за видео монтаж с модерни функции за времева линия и цветова корекция.",
    img: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/images%20%2874%29-prPRjGcUCH6L1lUgzpdq5gVQEF4Qf7.jpeg",
    alt: "Интерфейс на софтуер за видео монтаж с времева линия и прозорец за преглед",
  },
  {
    id: "mac-workflows",
    caption:
      "Модерни инструменти за цветова корекция и постпродукция за създаване на впечатляващо визуално съдържание.",
    img: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/images%20%2873%29-dua9NiKlBriPDIA62U7jmrNagp611y.jpeg",
    alt: "Професионална работна станция за видео монтаж с множество монитори",
  },
  {
    id: "secure-comms",
    caption: "Индустриални решения за монтаж, използвани от медийни професионалисти по целия свят.",
    img: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6798be876eff08c6cdcbba63_puff-Daniel-Lez%CC%87uch-Unsplash-nXFQatAMBKMmUcoTZQUqVR6rnTXPlx.webp",
    alt: "Жена с драматично осветление създава медийно съдържание",
  },
]

export default function IndustryHospitalCareMedia() {
  const railRef = useRef<HTMLDivElement>(null)
  const scroll = (dir: "left" | "right") => {
    const el = railRef.current
    if (!el) return
    const dist = Math.min(el.clientWidth, 1100)
    el.scrollBy({ left: dir === "left" ? -dist : dist, behavior: "smooth" })
  }

  return (
    <section id="hospital-care" className="w-full bg-[#f5f5f7] py-12 sm:py-16">
      {/* Desktop header with button on the right */}
      <div className="mx-auto hidden max-w-7xl items-end justify-between gap-4 px-4 sm:flex sm:px-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-fuchsia-600">Видео Продукция</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
            Професионални инструменти за видео създатели.
          </h2>
        </div>
        <Button asChild className="rounded-full bg-blue-600 hover:bg-blue-700">
          <Link href="/tell-us-business">Научете повече</Link>
        </Button>
      </div>

      {/* Mobile header with vertical stack layout */}
      <div className="mx-auto block px-4 sm:hidden">
        <p className="text-sm font-semibold uppercase tracking-wide text-fuchsia-600">Видео Продукция</p>
        <h2 className="mt-3 text-4xl font-semibold leading-tight tracking-tight text-zinc-900">
          Професионални инструменти за видео създатели.
        </h2>
        <Button asChild className="mt-6 rounded-full bg-blue-600 hover:bg-blue-700">
          <Link href="/tell-us-business">Научете повече</Link>
        </Button>
      </div>

      <div className="relative mt-6">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6">
          <div
            ref={railRef}
            className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            aria-roledescription="carousel"
          >
            {slides.map((s, idx) => (
              <figure
                key={s.id}
                className="group relative min-w-[85%] snap-center overflow-hidden rounded-3xl bg-black sm:min-w-[60%] lg:min-w-[48%]"
              >
                <div className="relative h-[52vw] min-h-[340px] max-h-[640px] w-full">
                  <Image
                    src={s.img || "/placeholder.svg"}
                    alt={s.alt}
                    fill
                    sizes="(max-width: 640px) 90vw, (max-width: 1024px) 70vw, 50vw"
                    priority={idx === 0}
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-black/30" />
                  <figcaption className="absolute left-5 top-5 max-w-[70%] text-base font-semibold text-white drop-shadow sm:left-6 sm:top-6 sm:text-lg">
                    {s.caption}
                  </figcaption>
                </div>
              </figure>
            ))}
          </div>

          <div className="mt-2 flex items-center justify-center gap-3 sm:justify-end">
            <Button
              size="icon"
              variant="secondary"
              className="h-12 w-12 rounded-full bg-zinc-200 text-zinc-600 hover:bg-zinc-300 sm:mr-auto"
              aria-label="Play carousel"
            >
              <Play className="h-4 w-4 fill-current" />
            </Button>
            <Button
              size="icon"
              variant="secondary"
              className="h-12 w-12 rounded-full bg-zinc-200 text-zinc-600 hover:bg-zinc-300"
              aria-label="Previous slides"
              onClick={() => scroll("left")}
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>
            <Button
              size="icon"
              variant="secondary"
              className="h-12 w-12 rounded-full bg-zinc-200 text-zinc-600 hover:bg-zinc-300"
              aria-label="Next slides"
              onClick={() => scroll("right")}
            >
              <ChevronRight className="h-6 w-6" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
