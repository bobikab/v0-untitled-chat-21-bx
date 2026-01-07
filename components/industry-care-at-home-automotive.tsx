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
      "Системите за автомобилна диагностика осигуряват бърза идентификация на проблеми и подобряват ефективността на поддръжката.",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-web-corp-solutions-automotive-ZV17J4A6ljHJiJmvmyRm2MMubELlVO.png",
    alt: "Engineer working on automotive diagnostic software with car blueprint on screen",
  },
  {
    id: "watch-conditions",
    title:
      "Виртуалните инженерни работни места позволяват симулации и тестване на компоненти преди физическото производство.",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/004_3%2BAutomotive%2Bsoftware%2Bdevelopment%2Band%2Btesting_retus-l5qxDKNI7OlJsAGHSGIxBKVhzxizWf.webp",
    alt: "Modern automotive engineering workspace with car on lift and CAD displays",
  },
  {
    id: "home-support",
    title: "Автономните системи използват изкуствен интелект за разпознаване на обекти и безопасно автономно шофиране.",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Automotive-Main-banner-1x2ntRTx0LuWKSh6bSAYgpnLqzxcHw.jpg",
    alt: "Holographic wireframe car visualization with autonomous driving detection on road",
  },
]

export default function IndustryCareAtHomeAutomotive() {
  const railRef = useRef<HTMLDivElement>(null)

  const scroll = (dir: "left" | "right") => {
    const el = railRef.current
    if (!el) return
    const distance = el.clientWidth
    el.scrollBy({ left: dir === "left" ? -distance : distance, behavior: "smooth" })
  }

  return (
    <section id="care-at-home" className="w-full bg-white py-12 sm:py-16">
      <div className="mx-auto hidden max-w-7xl items-end justify-between gap-4 px-4 sm:flex sm:px-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-violet-600">Автомобилна индустрия</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
            Инновации в автомобилната диагностика и автономни системи.
          </h2>
        </div>
        <Button asChild className="rounded-full bg-blue-600 hover:bg-blue-700">
          <Link href="/tell-us-business">Научете повече</Link>
        </Button>
      </div>

      <div className="mx-auto block px-4 sm:hidden">
        <p className="text-sm font-semibold uppercase tracking-wide text-violet-600">Автомобилна индустрия</p>
        <h2 className="mt-3 text-4xl font-semibold leading-tight tracking-tight text-zinc-900">
          Инновации в автомобилната диагностика и автономни системи.
        </h2>
        <Button asChild className="mt-6 rounded-full bg-blue-600 hover:bg-blue-700">
          <Link href="/tell-us-business">Научете повече</Link>
        </Button>
      </div>

      <div className="relative mt-6">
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
