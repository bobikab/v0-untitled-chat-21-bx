"use client"

import type React from "react"

import { Apple, Music, Tv, Cloud, Gamepad2, ChevronLeft, ChevronRight } from "lucide-react"
import Link from "next/link"
import { useRef } from "react"

type Service = {
  id: string
  icon: React.ReactNode
  eyebrow: string
  title: string
  body: string
  href: string
}

const services: Service[] = [
  {
    id: "one",
    icon: <Apple className="h-6 w-6" aria-hidden="true" />,
    eyebrow: "Apple One",
    title: "The best of Apple. All in one.",
    body: "",
    href: "#",
  },
  {
    id: "music",
    icon: <Music className="h-6 w-6 text-rose-500" aria-hidden="true" />,
    eyebrow: "Apple Music",
    title: "100 million songs to their ears.",
    body: "",
    href: "#",
  },
  {
    id: "tv",
    icon: <Tv className="h-6 w-6" aria-hidden="true" />,
    eyebrow: "Apple TV+",
    title: "No more rom-compromises.",
    body: "",
    href: "#",
  },
  {
    id: "icloud",
    icon: <Cloud className="h-6 w-6 text-sky-500" aria-hidden="true" />,
    eyebrow: "iCloud+",
    title: "Plenty of storage for the whole house.",
    body: "",
    href: "#",
  },
  {
    id: "arcade",
    icon: <Gamepad2 className="h-6 w-6 text-rose-500" aria-hidden="true" />,
    eyebrow: "Apple Arcade",
    title: "Game together, from separate rooms.",
    body: "",
    href: "#",
  },
]

export default function SharingServicesSection() {
  const scrollerRef = useRef<HTMLDivElement>(null)

  const scrollBy = (dir: "prev" | "next") => {
    const el = scrollerRef.current
    if (!el) return
    const amount = Math.round(el.clientWidth * 0.85)
    el.scrollBy({ left: dir === "next" ? amount : -amount, behavior: "smooth" })
  }

  return (
    <section aria-label="Services" className="bg-[#f5f6f8]">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 py-12 md:py-16">
        <div className="rounded-[48px] bg-neutral-100/60 ring-1 ring-black/5 p-6 sm:p-8 md:p-10">
          <div
            ref={scrollerRef}
            className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory px-0 sm:px-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            aria-label="Apple services"
          >
            {services.map((s) => (
              <article
                key={s.id}
                className="snap-start shrink-0 w-[260px] sm:w-[300px] md:w-[340px] rounded-2xl bg-white ring-1 ring-black/5 shadow-sm p-5 sm:p-6"
              >
                <div className="flex items-center gap-2">
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-neutral-50 ring-1 ring-black/5 text-neutral-900">
                    {s.icon}
                  </div>
                  <span className="text-xs font-medium text-neutral-500">{s.eyebrow}</span>
                </div>
                <h4 className="mt-4 text-lg sm:text-xl font-semibold text-neutral-900">{s.title}</h4>
                {!!s.body && <p className="mt-2 text-sm text-neutral-700">{s.body}</p>}
                <div className="mt-4">
                  <Link href={s.href} className="text-sky-600 hover:text-sky-700 text-sm font-medium">
                    Learn more ›
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Controls */}
          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              type="button"
              aria-label="Previous"
              onClick={() => scrollBy("prev")}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white ring-1 ring-black/10 text-neutral-700 hover:bg-neutral-50"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next"
              onClick={() => scrollBy("next")}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white ring-1 ring-black/10 text-neutral-700 hover:bg-neutral-50"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
