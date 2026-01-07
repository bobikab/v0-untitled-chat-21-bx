"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Lock, MoveRight } from 'lucide-react'

function useInViewOnce(threshold = 0.2) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setInView(true)
            io.disconnect()
            break
          }
        }
      },
      { threshold }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])

  return { ref, inView }
}

/**
 * Privacy section: dark navy background with a rounded black card.
 * The inner card scales and fades in when it enters the viewport.
 */
export default function BePrivacySection() {
  const { ref, inView } = useInViewOnce(0.15)

  return (
    <section
      aria-labelledby="be-privacy-title"
      className="relative w-full bg-[#0f1d3a] py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div
          ref={ref}
          className="mx-auto rounded-[48px] bg-black px-6 py-14 shadow-[0_10px_60px_rgba(0,0,0,0.45)] md:px-16 md:py-20 lg:rounded-[64px]"
          style={{
            opacity: inView ? 1 : 0,
            transform: `scale(${inView ? 1 : 0.96}) translateY(${inView ? 0 : 12}px)`,
            transition: "opacity 600ms ease, transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <div className="mx-auto max-w-3xl text-center text-zinc-200">
            <div className="mb-6 flex items-center justify-center gap-3">
              <Lock className="h-7 w-7 text-zinc-100" aria-hidden="true" />
              <Image
                src="/icons/apple-logo.svg"
                alt="Apple logo"
                width={26}
                height={26}
                className="opacity-90"
                priority
              />
            </div>

            <h2
              id="be-privacy-title"
              className="text-3xl font-extrabold tracking-tight text-white md:text-5xl"
            >
              The most private
              <br className="hidden md:block" /> digital assistant.
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-balance text-base leading-7 text-zinc-300 md:text-lg md:leading-8">
              Siri learns what you need — not who you are. What you ask isn’t associated with your
              account. On‑device intelligence keeps your audio on your iPhone, iPad, Apple Watch, or
              Apple Vision Pro unless you choose to share it. Personalization stays personal while
              maintaining your privacy.
            </p>

            <div className="mt-8">
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-sky-400 hover:text-sky-300 focus:outline-none focus:ring-2 focus:ring-sky-500/40"
                aria-label="Learn more about Privacy at Apple"
              >
                Learn more about Privacy at Apple
                <MoveRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative wide rounded backdrop to mimic the reference framing */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-6 top-8 mx-auto h-[88%] rounded-[60px] bg-[#0b1a36] md:inset-x-12" />
      </div>
    </section>
  )
}
