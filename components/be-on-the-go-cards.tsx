"use client"

import Image from "next/image"
import { Quote } from 'lucide-react'

export default function BeOnTheGoCards() {
  return (
    <section className="relative overflow-hidden rounded-t-[48px] bg-gradient-to-b from-pink-100 via-rose-200 to-fuchsia-300 dark:from-fuchsia-900/40 dark:via-fuchsia-800/40 dark:to-purple-800/40">
      <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {/* Card 1 */}
          <article className="rounded-3xl bg-white/90 p-6 shadow-lg ring-1 ring-black/5 backdrop-blur-md dark:bg-white">
            <div className="flex items-start gap-3">
              <Quote className="h-6 w-6 text-fuchsia-500" />
              <h3 className="text-2xl font-bold tracking-tight">
                <span className="text-fuchsia-600">Be</span>, text Rigo, “I’m on
                my way”.
              </h3>
            </div>
            <div className="relative mt-6 h-56 w-full">
              <Image
                src="/placeholder.svg?height=600&width=900"
                alt="Placeholder conversation UI"
                fill
                sizes="(max-width: 768px) 100vw, 600px"
                className="rounded-2xl object-cover"
              />
            </div>
          </article>

          {/* Card 2 */}
          <article className="rounded-3xl bg-[#10223A] p-6 text-white shadow-lg ring-1 ring-black/5">
            <div className="flex items-start gap-3">
              <Quote className="h-6 w-6 text-fuchsia-300" />
              <h3 className="text-2xl font-bold tracking-tight">
                Be, remind me to water the plants when I get home.
              </h3>
            </div>
            <div className="relative mt-6 h-56 w-full">
              <Image
                src="/placeholder.svg?height=600&width=900"
                alt="Placeholder reminders UI"
                fill
                sizes="(max-width: 768px) 100vw, 600px"
                className="rounded-2xl object-cover"
              />
            </div>
          </article>
        </div>

        {/* Optional second row of examples */}
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
          <article className="rounded-3xl bg-white/90 p-6 shadow-lg ring-1 ring-black/5 backdrop-blur-md dark:bg-white">
            <div className="flex items-start gap-3">
              <Quote className="h-6 w-6 text-fuchsia-500" />
              <h3 className="text-2xl font-bold tracking-tight">
                <span className="text-fuchsia-600">Be</span>, where did I park
                my car?
              </h3>
            </div>
            <div className="relative mt-6 h-56 w-full">
              <Image
                src="/placeholder.svg?height=600&width=900"
                alt="Placeholder map showing parking location"
                fill
                sizes="(max-width: 768px) 100vw, 600px"
                className="rounded-2xl object-cover"
              />
            </div>
          </article>

          <article className="rounded-3xl bg-white/90 p-6 shadow-lg ring-1 ring-black/5 backdrop-blur-md dark:bg-white">
            <div className="flex items-start gap-3">
              <Quote className="h-6 w-6 text-fuchsia-500" />
              <h3 className="text-2xl font-bold tracking-tight">
                <span className="text-fuchsia-600">Be</span>, start a 20‑minute
                timer.
              </h3>
            </div>
            <div className="relative mt-6 h-56 w-full">
              <Image
                src="/placeholder.svg?height=600&width=900"
                alt="Placeholder timer countdown UI"
                fill
                sizes="(max-width: 768px) 100vw, 600px"
                className="rounded-2xl object-cover"
              />
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
