"use client"

import Image from "next/image"
import Link from "next/link"
import { PlayCircle, PauseCircle } from "lucide-react"
import { useState } from "react"

export function BulgareEventHero() {
  const [isPlaying, setIsPlaying] = useState(true)

  return (
    <section className="relative flex flex-col items-center justify-center min-h-[calc(100vh-64px)] bg-white dark:bg-black text-center px-4 py-16">
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        {/* This is a placeholder for the background image/video if needed */}
      </div>
      <div className="relative z-10 flex flex-col items-center">
        <Image src="/images/wwdc25-logo.png" alt="Bulgare WWDC25 Logo" width={400} height={200} className="mb-8" />
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter mb-6 text-[#1d1d1f] dark:text-[#f5f5f7]">
          WWDC25
        </h1>
        <p className="text-lg md:text-xl lg:text-2xl text-[#6e6e73] dark:text-[#d2d2d7] max-w-4xl mx-auto mb-10">
          Представяме най-мащабната ни актуализация на дизайна досега, по-полезна Bulgare Intelligence и вълнуващи нови
          функции във всички наши платформи.
        </p>
        <div className="flex flex-col sm:flex-row gap-6">
          <Link href="#" className="flex items-center gap-2 text-lg text-blue-600 hover:underline dark:text-blue-400">
            <PlayCircle className="w-6 h-6" />
            Гледайте основната презентация
          </Link>
          <Link href="#" className="flex items-center gap-2 text-lg text-blue-600 hover:underline dark:text-blue-400">
            <PlayCircle className="w-6 h-6" />
            Гледайте на жестомимичен език
          </Link>
        </div>
      </div>
      <button
        onClick={() => setIsPlaying(!isPlaying)}
        className="absolute bottom-8 right-8 p-3 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
        aria-label={isPlaying ? "Pause" : "Play"}
      >
        {isPlaying ? <PauseCircle className="w-6 h-6" /> : <PlayCircle className="w-6 h-6" />}
      </button>
    </section>
  )
}
