"use client"

import Image from "next/image"
import Link from "next/link"
import { useRef } from "react"
import { ChevronLeft, ChevronRight, Play } from "lucide-react"
import { Button } from "@/components/ui/button"

type Slide = {
  id: string
  title: string
  image: string
  alt: string
}

const slides: Slide[] = [
  {
    id: "patient-video",
    title:
      "Модерни инструменти за визуализация на данни и аналитика за оптимизация на медийни работни процеси и проследяване на производителността.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/export-1-TMlM1hBsRJPpZOywHYVgpfSgfrnyig.webp",
    alt: "Софтуер за визуализация на данни показващ цветен клетъчен анализ и топлинна карта",
  },
  {
    id: "watch-conditions",
    title:
      "Оптимизирано управление на медийни активи и системи за планиране на продукция за ефективна доставка на съдържание.",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/images%20%2876%29-H1LUVwuRIM7nbCJwZjCo7vxfZNMh8J.jpeg",
    alt: "Софтуер за управление на продукция на десктоп монитор",
  },
  {
    id: "home-support",
    title:
      "Комплексни решения за стрийминг платформи с многоустройствена поддръжка и възможности за управление на съдържание.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/8.-Stremio-eJNxnsPx3p6JwodRw8qv4xhssTtIld.webp",
    alt: "Стрийминг платформа Stremio показваща множество филмови постери на различни устройства",
  },
]

export default function IndustryCareAtHomeMedia() {
  const railRef = useRef<HTMLDivElement>(null)

  const scroll = (dir: "left" | "right") => {
    const el = railRef.current
    if (!el) return
    const distance = el.clientWidth
    el.scrollBy({ left: dir === "left" ? -distance : distance, behavior: "smooth" })
  }

  return (
    <section id="care-at-home" className="w-full bg-white py-12 sm:py-16">
      {/* Desktop header with button on the right */}
      <div className="mx-auto hidden max-w-7xl items-end justify-between gap-4 px-4 sm:flex sm:px-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-violet-600">Управление на Съдържание</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
            Мощни инструменти за медиен работен процес и разпространение.
          </h2>
        </div>
        <Button asChild className="rounded-full bg-blue-600 hover:bg-blue-700">
          <Link href="/tell-us-business">Научете повече</Link>
        </Button>
      </div>

      {/* Mobile header with vertical stack layout */}
      <div className="mx-auto block px-4 sm:hidden">
        <p className="text-sm font-semibold uppercase tracking-wide text-violet-600">Управление на Съдържание</p>
        <h2 className="mt-3 text-4xl font-semibold leading-tight tracking-tight text-zinc-900">
          Мощни инструменти за медиен работен процес и разпространение.
        </h2>
        <Button asChild className="mt-6 rounded-full bg-blue-600 hover:bg-blue-700">
          <Link href="/tell-us-business">Научете повече</Link>
        </Button>
      </div>

      {/* Full-bleed carousel where each item = full page width */}
      <div className="relative mt-6">
        {/* Full-bleed wrapper */}
        <div className="relative left-1/2 w-screen -translate-x-1/2">
          <div
            ref={railRef}
            aria-roledescription="carousel"
            className="flex snap-x snap-mandatory overflow-x-auto pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {slides.map((s, i) => (
              <article key={s.id} className="relative min-w-full snap-center px-4 sm:px-6">
                <div className="relative overflow-hidden rounded-3xl">
                  <div className="relative h-[56vw] min-h-[360px] max-h-[720px] w-full">
                    <Image
                      src={s.image || "/placeholder.svg"}
                      alt={s.alt}
                      fill
                      sizes="100vw"
                      priority={i === 0}
                      className="object-cover"
                    />
                    {/* gradient + caption */}
                    <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-b from-black/35 via-black/10 to-black/25" />
                    <div className="absolute left-5 top-5 max-w-[70%] text-white sm:left-6 sm:top-6">
                      <p className="text-base font-semibold leading-snug drop-shadow sm:text-lg">{s.title}</p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-2 flex max-w-7xl items-center justify-center gap-3 px-4 sm:justify-end sm:px-6">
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
            aria-label="Previous slide"
            onClick={() => scroll("left")}
          >
            <ChevronLeft className="h-6 w-6" />
          </Button>
          <Button
            size="icon"
            variant="secondary"
            className="h-12 w-12 rounded-full bg-zinc-200 text-zinc-600 hover:bg-zinc-300"
            aria-label="Next slide"
            onClick={() => scroll("right")}
          >
            <ChevronRight className="h-6 w-6" />
          </Button>
        </div>
      </div>
    </section>
  )
}
