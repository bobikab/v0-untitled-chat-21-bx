"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"

type SharingHeroProps = {
  title?: string
  subtitle?: string
  ctaLabel?: string
}

export default function SharingHero({
  title = "Share what you love\nwith who you love.",
  subtitle = `Set up a Family Sharing group and give five of your family members access
to the subscriptions you love for free. Keep track of your family finances,
locate loved ones, and more — all while everyone maintains privacy on their
own devices, so the whole household gets more of what they want.`,
  ctaLabel = "Get started",
}: SharingHeroProps) {
  return (
    <section
      className="
        relative w-full overflow-hidden
        bg-gradient-to-b from-[#3b82f6] via-[#3ec5ff] to-[#34d399]
        text-white
        pb-16 md:pb-24
        pt-24 md:pt-32
        rounded-b-[32px] md:rounded-b-[56px] lg:rounded-b-[72px]
      "
      aria-label="Family Sharing Hero"
    >
      {/* Decorative soft glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full blur-3xl"
        style={{ background: "radial-gradient(closest-side, rgba(255,255,255,0.35), transparent 70%)" }}
      />

      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6">
        {/* Mini breadcrumb/title area */}
        <div className="mb-6 md:mb-10 flex items-center justify-center gap-2 text-sm/6 font-medium opacity-90">
          <span className="inline-flex h-1.5 w-1.5 rounded-full bg-white/70" />
          <span>Family Sharing</span>
        </div>

        {/* Avatars row */}
        <div className="mb-8 md:mb-12 flex items-center justify-center gap-4 sm:gap-6">
          {AVATARS.map((a, i) => (
            <div
              key={i}
              className="relative h-16 w-16 sm:h-20 sm:w-20 md:h-24 md:w-24 rounded-full ring-4 ring-white/30"
              style={{
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0.08) 100%)",
              }}
            >
              <Image
                src={a.src || "/placeholder.svg"}
                alt={a.alt}
                fill
                sizes="(max-width: 640px) 64px, (max-width: 768px) 80px, 96px"
                className="object-cover rounded-full"
                priority={i === 2}
              />
            </div>
          ))}

          {/* Center icon avatar */}
          <div className="relative h-16 w-16 sm:h-20 sm:w-20 md:h-24 md:w-24 rounded-full ring-4 ring-white/30 bg-white/90 flex items-center justify-center">
            <Image
              src="/placeholder.svg?height=72&width=72"
              alt="Family Sharing icon"
              width={72}
              height={72}
              className="object-contain"
            />
          </div>

          {AVATARS.slice().reverse().map((a, i) => (
            <div
              key={`r-${i}`}
              className="relative h-16 w-16 sm:h-20 sm:w-20 md:h-24 md:w-24 rounded-full ring-4 ring-white/30"
              style={{
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0.08) 100%)",
              }}
            >
              <Image
                src={a.src || "/placeholder.svg"}
                alt={a.alt}
                fill
                sizes="(max-width: 640px) 64px, (max-width: 768px) 80px, 96px"
                className="object-cover rounded-full"
              />
            </div>
          ))}
        </div>

        {/* Headline */}
        <h1 className="mx-auto max-w-[900px] text-center text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight whitespace-pre-wrap">
          {title}
        </h1>

        {/* Subtitle */}
        <p className="mx-auto mt-5 max-w-[780px] text-center text-base md:text-lg text-white/90">
          {subtitle}
        </p>

        {/* CTA */}
        <div className="mt-8 flex justify-center">
          <Button
            className="
              rounded-full bg-white text-[#0b1220] hover:bg-white/90
              px-6 py-5 text-sm md:text-base font-semibold
              shadow-[0_8px_24px_rgba(0,0,0,0.18)]
            "
          >
            {ctaLabel}
          </Button>
        </div>
      </div>

      {/* Rounded bottom accent border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-10 md:h-14"
      >
        <div className="absolute inset-x-6 md:inset-x-10 bottom-0 h-px bg-white/50" />
      </div>
    </section>
  )
}

const AVATARS = [
  {
    src: "/placeholder.svg?height=144&width=144",
    alt: "Avatar with blue cap",
  },
  {
    src: "/placeholder.svg?height=144&width=144",
    alt: "Avatar with glasses",
  },
  {
    src: "/placeholder.svg?height=144&width=144",
    alt: "Avatar with green hair",
  },
  {
    src: "/placeholder.svg?height=144&width=144",
    alt: "Avatar with purple hair",
  },
]
