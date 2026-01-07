"use client"

import Image from "next/image"

export default function BeHero() {
  return (
    <div className="relative w-full h-[60vh] min-h-[420px] overflow-hidden bg-white dark:bg-zinc-950">
      {/* Placeholder hero image */}
      <div className="absolute inset-0">
        <Image
          src="/placeholder.svg?height=1200&width=2400"
          alt="Devices surrounding colorful Be wordmark"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-white/20 to-white/0 dark:from-black/70 dark:via-black/40 dark:to-black/10" />
      </div>

      <div className="relative z-10 h-full flex items-center justify-center px-6">
        <h1
          id="be-hero"
          className="text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight"
        >
          <span className="bg-gradient-to-r from-fuchsia-500 via-violet-500 to-sky-500 bg-clip-text text-transparent">
            Be
          </span>
        </h1>
      </div>
    </div>
  )
}
