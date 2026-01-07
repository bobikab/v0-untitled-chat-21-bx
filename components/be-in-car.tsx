'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { Mic } from 'lucide-react'

// Utility clamp
function clamp(n: number, min = 0, max = 1) {
  return Math.min(Math.max(n, min), max)
}

/**
 * In-the-car hero with a full-width blue gradient background and scroll animation.
 * - Background spans the whole section width/height with rounded bottom corners.
 * - Car image gently scales from 1 -> 0.85 while scrolling through the section.
 * - Uses placeholder images.
 */
export default function BeInCar() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      if (!sectionRef.current) return
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const el = sectionRef.current!
        const rect = el.getBoundingClientRect()
        const entered = Math.max(0, window.innerHeight - rect.top)
        const p = clamp(entered / (window.innerHeight + rect.height))
        setProgress(p)
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const scale = 1 - 0.15 * progress // 1 -> 0.85

  return (
    <section
      ref={sectionRef}
      aria-label="Be in the car section"
      className="relative overflow-hidden rounded-b-[36px]"
      style={{
        // Full-width, full-height gradient background (blue + teal/indigo)
        background:
          'linear-gradient(180deg, #e6f4ff 0%, #a7d3ff 18%, #66a6ff 40%, #3f6bb9 62%, #1e3a8a 100%)',
      }}
    >
      {/* Content container */}
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 py-16 md:grid-cols-12 md:py-24 lg:py-28">
        <div className="md:col-span-7">
          <h2 className="font-bold leading-[0.95] tracking-tight text-5xl sm:text-6xl md:text-7xl">
            <span className="bg-gradient-to-r from-sky-600 via-sky-500 to-cyan-400 bg-clip-text text-transparent">
              {'In the'}
            </span>
            <br />
            <span className="bg-gradient-to-r from-indigo-800 via-indigo-700 to-sky-500 bg-clip-text text-transparent">
              {'car.'}
            </span>
          </h2>
        </div>

        <div className="md:col-span-5 md:pl-6">
          <p className="text-lg text-white/90">
            Drive safer with Be. Use the button on your wheel or just your voice to get
            directions, make calls, and let friends know when you’ll arrive — all while
            you keep your eyes on the road.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 text-white">
            <Mic className="h-5 w-5" aria-hidden="true" />
            <span className="text-sm">“Give me directions home.”</span>
          </div>
        </div>
      </div>

      {/* Car dashboard hero image that scales on scroll */}
      <div className="relative mx-auto mb-6 mt-2 h-[260px] w-full max-w-7xl px-4 sm:h-[320px] md:h-[380px] lg:h-[420px]">
        <div
          className="relative h-full w-full origin-center"
          style={{
            transform: `scale(${scale})`,
            transition: 'transform 60ms linear',
          }}
        >
          <Image
            src="/placeholder.svg?height=840&width=1600"
            alt="Car dashboard mock showing Be directions"
            fill
            sizes="(min-width: 1280px) 1200px, (min-width: 768px) 90vw, 100vw"
            className="rounded-2xl object-cover object-center shadow-lg ring-1 ring-black/10"
            priority
          />
        </div>
      </div>
    </section>
  )
}
