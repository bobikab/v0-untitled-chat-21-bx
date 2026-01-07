"use client"

import Image from "next/image"

export default function BeOnTheGo() {
  return (
    <section className="relative bg-zinc-50 text-zinc-900 dark:bg-zinc-100 dark:text-zinc-900 rounded-b-[48px]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-16 md:grid-cols-2 md:py-24">
        {/* Left: Big headline and devices */}
        <div className="relative">
          <h2
            id="be-on-the-go"
            className="text-[56px] leading-none font-extrabold md:text-8xl"
          >
            <span className="text-indigo-700">{"On the"}</span>{" "}
            <span className="bg-gradient-to-r from-fuchsia-500 to-purple-400 bg-clip-text text-transparent">
              {"go."}
            </span>
          </h2>

          {/* Floating AirPods (placeholder) */}
          <div className="absolute -right-4 top-16 h-28 w-28 md:-right-10 md:top-6 md:h-36 md:w-36">
            <Image
              src="/placeholder.svg?height=300&width=300"
              alt="AirPods floating"
              fill
              sizes="144px"
              className="object-contain"
            />
          </div>

          {/* iPhone mockup (placeholder) */}
          <div className="relative mt-10 h-[420px] w-full max-w-md">
            <Image
              src="/placeholder.svg?height=900&width=600"
              alt="Phone showing a message compose screen"
              fill
              sizes="(max-width: 768px) 100vw, 420px"
              className="rounded-[32px] object-cover shadow-2xl"
            />
          </div>
        </div>

        {/* Right: Copy */}
        <div className="flex items-center">
          <p className="text-lg leading-relaxed md:text-xl text-zinc-600">
            Do it all even when your hands are full. Stay in touch, set
            reminders, or find where you parked. Give a command, then follow up
            with another once it’s complete — without having to say “Be” again.
          </p>
        </div>
      </div>
    </section>
  )
}
