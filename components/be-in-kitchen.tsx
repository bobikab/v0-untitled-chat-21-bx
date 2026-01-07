'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

/**
 * InTheKitchen (hero)
 * - Large gradient headline "In the kitchen."
 * - Light section with a soft top-to-bottom band.
 * - Device (iPad) placeholder scales and shifts on scroll (subtle Apple-like effect).
 * - The colored band behind content fades in while scrolling.
 */
export default function BeInKitchen() {
  const sectionRef = useRef<HTMLDivElement | null>(null)

  // Observe scroll progress within this section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  // Subtle Apple-like motion
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.12, 1, 0.95])
  const y = useTransform(scrollYProgress, [0, 1], [0, -30])
  const rotate = useTransform(scrollYProgress, [0, 1], [0, -4])
  const bandOpacity = useTransform(scrollYProgress, [0, 0.25, 1], [0, 0.55, 0.75])

  return (
    <section
      id="be-in-kitchen"
      ref={sectionRef}
      className="relative overflow-hidden bg-white"
      aria-label="In the kitchen"
    >
      {/* Soft vertical band that fades in while scrolling */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: bandOpacity }}
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute inset-x-0 top-40 h-72 bg-gradient-to-b from-fuchsia-200 via-violet-400/60 to-indigo-600/60 blur-[2px]" />
      </motion.div>

      <div className="mx-auto max-w-6xl px-6 pt-24 md:pt-32">
        <h2 className="text-5xl font-extrabold tracking-tight sm:text-7xl md:text-8xl">
          <span className="bg-gradient-to-r from-purple-700 via-pink-500 to-blue-600 bg-clip-text text-transparent">
            {'In the'}
          </span>
          {' '}
          <span className="block bg-gradient-to-r from-blue-800 via-indigo-600 to-purple-700 bg-clip-text text-transparent">
            {'kitchen.'}
          </span>
        </h2>

        <p className="mt-6 max-w-xl text-lg text-zinc-600">
          Multitask without the mess. Set timers, convert measurements, and call everyone to the table —
          all without getting pizza sauce on your iPad.
        </p>

        {/* Device animation container */}
        <div className="relative mt-12 md:mt-16">
          <motion.div
            style={{ scale, y, rotate }}
            className="mx-auto max-w-[980px]"
          >
            <Image
              src="/placeholder.svg?height=620&width=1200"
              alt="iPad showing a pizza timer"
              width={1200}
              height={620}
              className="h-auto w-full drop-shadow-2xl"
              sizes="(min-width: 1280px) 980px, (min-width: 768px) 80vw, 92vw"
              priority
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
