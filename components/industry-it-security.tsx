"use client"

import type React from "react"

import { useRef } from "react"
import { ChevronLeft, ChevronRight, Plus, Cog, MonitorSmartphone, ShieldCheck, Fingerprint } from "lucide-react"

type Card = {
  id: string
  eyebrow: string
  title: string
  Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>
}

const cards: Card[] = [
  { id: "zero-touch", eyebrow: "Бърза интеграция", title: "Интеграция с вашите системи.", Icon: Cog },
  { id: "device-mgmt", eyebrow: "Управление на курсове", title: "Всичко под контрол.", Icon: MonitorSmartphone },
  { id: "security", eyebrow: "Защитена архитектура", title: "Сигурност на данните.", Icon: ShieldCheck },
  { id: "biometrics", eyebrow: "Образователна аналитика", title: "Виждане на всяка метрика.", Icon: Fingerprint },
]

export default function IndustryItSecurity() {
  const railRef = useRef<HTMLDivElement>(null)

  const scroll = (dir: "left" | "right") => {
    const el = railRef.current
    if (!el) return
    const distance = Math.max(el.clientWidth * 0.9, 320)
    el.scrollBy({ left: dir === "left" ? -distance : distance, behavior: "smooth" })
  }

  return (
    <section id="it-security" className="w-full bg-[#1c1c1e] py-16 text-white sm:py-24">
      {/* Header */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="text-teal-400 font-semibold tracking-wide">Образователни операции и контрол</p>
        <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-5xl">Просто и надеждно. В какъвто мащаб.</h2>
        <p className="mt-4 max-w-3xl text-zinc-300">
          Нашите системи се интегрират в съществуващата ви образователна инфраструктура, така че можете да управлявате
          неограничен брой курсове, студенти и преподаватели с лекота.
        </p>
      </div>

      {/* Cards rail – full bleed */}
      <div className="relative mt-8">
        <div className="relative left-1/2 w-screen -translate-x-1/2">
          <div
            ref={railRef}
            className="flex gap-6 overflow-x-auto px-4 pb-8 sm:px-6 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            aria-roledescription="carousel"
          >
            {cards.map(({ id, eyebrow, title, Icon }) => (
              <article
                key={id}
                className="relative min-w-[320px] sm:min-w-[420px] md:min-w-[520px] lg:min-w-[560px] snap-start rounded-2xl bg-black p-6"
                aria-label={title}
              >
                <p className="text-zinc-400 text-sm font-medium">{eyebrow}</p>
                <h3 className="mt-2 text-2xl font-semibold leading-snug">{title}</h3>

                <div className="mt-10 flex items-end justify-between">
                  <Icon className="h-9 w-9 text-teal-400" />
                  <button
                    type="button"
                    aria-label="More details"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900/60 text-zinc-200 hover:bg-zinc-800"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Rail controls aligned to container */}
        <div className="mx-auto mt-1 flex max-w-7xl justify-end gap-3 px-4 sm:px-6">
          <button
            type="button"
            onClick={() => scroll("left")}
            aria-label="Previous"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-zinc-800 text-zinc-200 hover:bg-zinc-700"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => scroll("right")}
            aria-label="Next"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-zinc-800 text-zinc-200 hover:bg-zinc-700"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  )
}
