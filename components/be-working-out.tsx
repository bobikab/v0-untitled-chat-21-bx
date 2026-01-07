import Image from "next/image"
import { Mic } from 'lucide-react'

/**
 * BeWorkingOut
 * Full-width gradient background section with large rounded bottom corners.
 * The gradient spans the entire section; no overlay element needed.
 */
export default function BeWorkingOut() {
  return (
    <section
      aria-labelledby="be-working-out"
      className="relative overflow-hidden rounded-b-[48px] sm:rounded-b-[56px] md:rounded-b-[64px] bg-gradient-to-b from-white via-emerald-300/60 to-[#0a2a76]"
    >
      {/* Content */}
      <div className="mx-auto max-w-7xl px-6 pt-20 md:pt-28">
        {/* Headline */}
        <h2
          id="be-working-out"
          className="text-[12vw] leading-[0.9] font-extrabold tracking-tight sm:text-7xl md:text-8xl bg-gradient-to-r from-[#123e85] via-[#2db9b0] to-[#7df5db] bg-clip-text text-transparent"
        >
          <span className="block">Working</span>
          <span className="block">out.</span>
        </h2>

        {/* Intro + Watch */}
        <div className="mt-8 grid items-center gap-10 md:gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="max-w-xl text-lg text-zinc-800">
              Stay on track. Start a workout, play a favorite playlist, and hear timely texts out
              loud — all without breaking your stride.
            </p>
          </div>

          {/* Watch image (placeholder) */}
          <div className="lg:col-span-6 flex justify-center">
            <Image
              src="/placeholder.svg?height=640&width=640"
              alt="Smartwatch showing a workout ready screen"
              width={640}
              height={640}
              sizes="(min-width: 1024px) 520px, 90vw"
              className="h-auto w-full max-w-[520px]"
              priority
            />
          </div>
        </div>
      </div>

      {/* Cards on gradient area */}
      <div className="mx-auto mt-10 max-w-6xl px-6 pb-20 md:pb-28">
        {/* Primary command card */}
        <div className="rounded-3xl bg-white/95 shadow-xl ring-1 ring-black/5 backdrop-blur-sm p-6 sm:p-8 md:p-10 w-full max-w-3xl">
          <div className="flex items-start gap-4">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-sky-100 text-sky-600">
              <Mic className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="text-2xl sm:text-3xl font-semibold leading-snug text-zinc-900">
              <span className="text-sky-600">Siri</span>, start a 30‑minute outdoor run
            </p>
          </div>

          {/* Decorative phone UI placeholder */}
          <div className="mt-6 overflow-hidden rounded-2xl border border-zinc-200/70">
            <Image
              src="/placeholder.svg?height=420&width=1200"
              alt="Workout UI example"
              width={1200}
              height={420}
              sizes="(min-width: 1024px) 900px, 100vw"
              className="h-auto w-full"
            />
          </div>
        </div>

        {/* Secondary cards row */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl bg-white/95 p-6 sm:p-8 shadow-xl ring-1 ring-black/5 backdrop-blur-sm">
            <p className="text-xl sm:text-2xl font-semibold text-zinc-900">
              <span className="text-sky-600">Siri</span>, play something upbeat
            </p>
            <div className="mt-6 overflow-hidden rounded-2xl border border-zinc-200/70">
              <Image
                src="/placeholder.svg?height=300&width=900"
                alt="Earbuds image"
                width={900}
                height={300}
                sizes="(min-width: 768px) 600px, 100vw"
                className="h-auto w-full"
              />
            </div>
          </div>

          <div className="rounded-3xl bg-[#0b1640]/80 p-6 sm:p-8 shadow-xl ring-1 ring-white/10">
            <div className="flex items-center gap-4">
              <Image
                src="/placeholder.svg?height=120&width=120"
                alt="Colorful Siri orb"
                width={120}
                height={120}
                sizes="160px"
                className="h-20 w-20 rounded-full"
              />
              <p className="text-xl sm:text-2xl font-semibold text-white">
                Cami said, ‘Okay, see you soon!’
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
