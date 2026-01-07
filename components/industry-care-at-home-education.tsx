"use client"

import Image from "next/image"
import Link from "next/link"
import { useRef } from "react"
import { ChevronLeft, ChevronRight, Play } from 'lucide-react'
import { Button } from "@/components/ui/button"

type Slide = {
  id: string
  title: string
  image: string
  alt: string
}

const slides: Slide[] = [
  {
    id: "online-course",
    title:
      "Интерактивното оценяване в реално време осигурява незабавна обратна връзка и подобрява ученето на студентите.",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/e-learning-500x500-66f9723a0e5f0-s9OoAd0hlYWW9LWsA9BaR9u8u4jumI.webp",
    alt: "Person using laptop for online course with video call",
  },
  {
    id: "education-software-overlay",
    title:
      "Автоматизираното записване на присъствия и оценки икономисва време и осигурява точна документация на напредъка.",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/images%20%2871%29-c5mVTPbp8dESbWyG2SlmgIqjVgNu0H.jpeg",
    alt: "Education software text overlay on laptop learning scene",
  },
  {
    id: "floop-platform",
    title:
      "Аналитиката на обучението предоставя ценни insights за ангажираността на студентите и ефективността на курсовете.",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/639875d3c356932d39f4373f_6257f2528a39951c3a8afcb9_5ee208fb752d8092be9afba1_s_8C5685A3EDC0D3DF712010B2681E58CB74C931B1A7F91179489495D0DCF08BE3_1591871187739_Floop2x-tkK2BDy8DURmpjjYg6wrgeOASjR248.jpeg",
    alt: "Floop educational platform showing interactive math assignment with feedback",
  },
]

export default function IndustryCareAtHomeEducation() {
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
          <p className="text-sm font-semibold uppercase tracking-wide text-violet-600">Онлайн обучение</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
            Интерактивно обучение с пълен контрол в реално време.
          </h2>
        </div>
        <Button asChild className="rounded-full bg-blue-600 hover:bg-blue-700">
          <Link href="/tell-us-business">Научете повече</Link>
        </Button>
      </div>

      {/* Mobile header with vertical stack layout */}
      <div className="mx-auto block px-4 sm:hidden">
        <p className="text-sm font-semibold uppercase tracking-wide text-violet-600">Онлайн обучение</p>
        <h2 className="mt-3 text-4xl font-semibold leading-tight tracking-tight text-zinc-900">
          Интерактивно обучение с пълен контрол в реално време.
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
