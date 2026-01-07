"use client"

import type React from "react"

import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, ChevronRight, PlayCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useRef } from "react"

type Cta = {
  label: string
  href: string
  variant?: "default" | "secondary" | "outline"
  icon?: React.ReactNode
}

type Card = {
  id: string
  tag: string
  title: string
  image: string
  imageAlt: string
  ctas: Cta[]
}

const cards: Card[] = [
  {
    id: "nasluka",
    tag: "История на Успех",
    title: "Nasluka - Онлайн магазин за риболовни принадлежности с модерна платформа и автоматизирано управление.",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-10-05%20at%2023.50.31-Q9HMJUArKEl4pU9RJw3nDMWmL5WSiC.png",
    imageAlt: "Nasluka fishing equipment product page",
    ctas: [
      { label: "Прочетете повече", href: "/success-stories-nasluka" },
      {
        label: "Гледайте видеото",
        href: "/success-stories-nasluka",
        variant: "outline",
        icon: <PlayCircle className="ml-2 h-4 w-4" aria-hidden="true" />,
      },
    ],
  },
  {
    id: "farm-academy",
    tag: "Клиентски Случай",
    title: "Farm Academy - Дигитална платформа за устойчиво земеделие и образователни решения за фермери.",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-11-05%20at%2016.01.29-JmJm7DRUT3vf7rdv54SZyfCT0BNbXd.png",
    imageAlt: "Farm Academy sustainable agriculture solutions platform",
    ctas: [{ label: "Вижте историята", href: "/success-stories-farm-academy" }],
  },
  {
    id: "aunature",
    tag: "История на Успех",
    title: "AuNature Troyan Hotel - Модерна система за резервации и управление на хотелски комплекс.",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-11-05%20at%2015.59.27-rZWcqLPfE6y79bnWxh2HhVgtu19cNy.png",
    imageAlt: "AuNature Troyan Hotel nature resort website",
    ctas: [{ label: "Вижте историята", href: "/success-stories-aunaturetroyanhotel" }],
  },
  {
    id: "madiks",
    tag: "Клиентски Случай",
    title:
      "Madiks Groundbaits - Комплексна система за производство, автоматично генериране на заплати и печалби с интегриран онлайн магазин.",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-10-05%20at%2023.33.06-m3Sh6PbvHbwDxvzOmOQRCjKEvZMb0L.png",
    imageAlt: "Madiks Groundbaits production management system",
    ctas: [{ label: "Прочетете повече", href: "/success-stories-madiks" }],
  },
]

export default function BusinessFeatureCarousel() {
  const scrollerRef = useRef<HTMLDivElement>(null)

  const scrollBy = (dir: "left" | "right") => {
    const el = scrollerRef.current
    if (!el) return
    const delta = (el.clientWidth || 800) * 0.9
    el.scrollBy({ left: dir === "left" ? -delta : delta, behavior: "smooth" })
  }

  return (
    <section aria-label="Featured for business" className="bg-[#111113] py-14 md:py-20">
      <div className="mx-auto max-w-[1400px] px-4 md:px-6">
        <div
          ref={scrollerRef}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-8 md:gap-8"
          aria-roledescription="carousel"
        >
          {cards.map((card) => (
            <article
              key={card.id}
              className="group relative w-[88%] min-w-[880px] max-w-[980px] snap-center shrink-0 overflow-hidden rounded-3xl bg-white shadow-xl md:w-[920px]"
            >
              {/* Media */}
              <div className="relative aspect-[16/9] w-full">
                <Image
                  src={card.image || "/placeholder.svg"}
                  alt={card.imageAlt}
                  fill
                  sizes="(max-width: 980px) 88vw, 920px"
                  className="object-cover"
                  priority={card.id === "nasluka"}
                />
              </div>

              {/* Content */}
              <div className="flex flex-col items-center justify-center gap-4 px-6 py-8 text-center md:px-10 md:py-10">
                <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">{card.tag}</p>
                <h3 className="max-w-3xl text-2xl font-semibold leading-tight text-zinc-900 md:text-3xl">
                  {card.title}
                </h3>

                <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                  {card.ctas.map((cta, i) => {
                    const variant = cta.variant ?? "default"
                    return (
                      <Button
                        asChild
                        key={cta.label}
                        variant={variant === "outline" ? "outline" : "default"}
                        className={
                          variant === "outline"
                            ? "border-zinc-300 text-zinc-900 hover:bg-zinc-50"
                            : "bg-sky-600 hover:bg-sky-700"
                        }
                      >
                        <Link href={cta.href} aria-label={cta.label}>
                          <span className="inline-flex items-center">
                            {cta.label}
                            {cta.icon}
                          </span>
                        </Link>
                      </Button>
                    )
                  })}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Carousel controls */}
        <div className="mt-2 flex justify-center gap-3">
          <button
            type="button"
            onClick={() => scrollBy("left")}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-700 bg-zinc-800 text-white hover:bg-zinc-700 focus:outline-none focus:ring-2 focus:ring-white"
            aria-label="Scroll left"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollBy("right")}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-700 bg-zinc-800 text-white hover:bg-zinc-700 focus:outline-none focus:ring-2 focus:ring-white"
            aria-label="Scroll right"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  )
}
