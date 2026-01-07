"use client"

import Image from "next/image"
import { useRef } from "react"
import { ChevronLeft, ChevronRight, Play } from 'lucide-react'
import { Button } from "@/components/ui/button"
import Link from "next/link"

const slides = [
  {
    id: "doc-corridor",
    caption:
      "Автоматизираното управление на полици осигурява бърз достъп до всички данни за клиенти и застрахователно покритие.",
    img: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/images%20%2866%29-yqLGpUbPtrXRxlDXkqviHVd9hPq6Jf.jpeg",
    alt: "Top-down view of insurance professionals reviewing custom insurance software benefits on laptop",
  },
  {
    id: "mac-workflows",
    caption:
      "Системата за управление на полици позволява бърза обработка на заявки и проследяване на статуса в реално време.",
    img: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/insurance-verification-software-n5kRMt3xTWWKGXLbWMPWfE4hJd648Y.webp",
    alt: "Insurance agent presenting insurance verification form on tablet to client",
  },
  {
    id: "secure-comms",
    caption:
      "Интегрираната платформа за застрахователни услуги осигурява пълна прозрачност и контрол върху всички процеси.",
    img: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/images%20%2867%29-Iv80MymCrc3xYOJ2dPOvKwU3mTeimf.jpeg",
    alt: "Professional in yellow pointing at screen with 'Find Perfect Solution' text in modern office",
  },
]

export default function IndustryHospitalCareInsurance() {
  const railRef = useRef<HTMLDivElement>(null)
  const scroll = (dir: "left" | "right") => {
    const el = railRef.current
    if (!el) return
    const dist = Math.min(el.clientWidth, 1100)
    el.scrollBy({ left: dir === "left" ? -dist : dist, behavior: "smooth" })
  }

  return (
    <section id="hospital-care" className="w-full bg-[#f5f5f7] py-12 sm:py-16">
      <div className="mx-auto hidden max-w-7xl items-end justify-between gap-4 px-4 sm:flex sm:px-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-fuchsia-600">Управление на полици</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
            Бърз достъп и обработка на заявки.
          </h2>
        </div>
        <Button asChild className="rounded-full bg-blue-600 hover:bg-blue-700">
          <Link href="/tell-us-business">Научете повече</Link>
        </Button>
      </div>

      <div className="mx-auto block px-4 sm:hidden">
        <p className="text-sm font-semibold uppercase tracking-wide text-fuchsia-600">Управление на полици</p>
        <h2 className="mt-3 text-4xl font-semibold leading-tight tracking-tight text-zinc-900">
          Бърз достъп и обработка на заявки.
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
