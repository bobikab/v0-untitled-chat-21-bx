"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"

function clamp(n: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, n))
}

/**
 * Hero: "Winding down"
 * - Large gradient heading
 * - Subtle scroll animation on the speaker image (scale + translate)
 */
export default function BeWindingDown() {
  const sectionRef = useRef<HTMLDivElement | null>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect()
        const vh = window.innerHeight || 1
        // Progress while the section is within viewport
        const p = 1 - clamp((rect.top + rect.height * 0.25) / (vh + rect.height * 0.25))
        setProgress(clamp(p))
        ticking = false
      })
    }

    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])

  // Map progress to transform
  const scale = 1 - progress * 0.12 // 1 -> 0.88
  const translateY = progress * 24 // px

  return (
    <section
      ref={sectionRef}
      aria-labelledby="winding-down-title"
      className="relative bg-white py-20 md:py-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 px-6 md:grid-cols-12">
        <div className="md:col-span-7">
          <h2
            id="winding-down-title"
            className="text-6xl font-extrabold leading-[0.9] tracking-tight md:text-[120px]"
          >
            <span className="bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-purple-500 bg-clip-text text-transparent">
              {"Winding"}
            </span>
            <br />
            <span className="bg-gradient-to-r from-indigo-900 via-indigo-700 to-violet-700 bg-clip-text text-transparent">
              {"down"}
            </span>
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-600">
            Kick back and relax. Set your alarm, dim the lights, and drift off with calming
            sounds — all with your voice.
          </p>
        </div>

        <div className="relative mt-6 md:col-span-5 md:mt-0">
          <div
            className="relative mx-auto h-[340px] w-[340px] md:h-[420px] md:w-[420px]"
            style={{
              transform: `translateY(${translateY}px) scale(${scale})`,
              transformOrigin: "center",
              transition: "transform 0.06s linear",
            }}
          >
            <Image
              src="/placeholder.svg?height=840&width=840"
              alt="Smart speaker with glowing top"
              fill
              sizes="(max-width:768px) 340px, 420px"
              className="object-contain drop-shadow-xl"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}
