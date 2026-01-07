"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { Quote } from 'lucide-react'

function useReveal() {
  const ref = useRef<HTMLDivElement | null>(null)
  const [show, setShow] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setShow(true)
            io.disconnect()
            break
          }
        }
      },
      { threshold: 0.15 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return { ref, show }
}

function Card({
  children,
  dark = false,
  className = "",
}: {
  children: React.ReactNode
  dark?: boolean
  className?: string
}) {
  const { ref, show } = useReveal()
  return (
    <article
      ref={ref}
      className={`rounded-3xl p-6 md:p-8 shadow-lg ring-1 ring-black/5 ${
        dark ? "bg-[#0c0f1a]" : "bg-white/95 backdrop-blur"
      } ${className}`}
      style={{
        opacity: show ? 1 : 0,
        transform: `translateY(${show ? 0 : 24}px)`,
        transition: "opacity 400ms ease, transform 400ms ease",
      }}
    >
      {children}
    </article>
  )
}

/**
 * Cards section on a dusk/night gradient with large rounded corners.
 * Prompts are intentionally BIG per request.
 */
export default function BeWindingDownCards() {
  return (
    <section
      aria-label="Winding down examples"
      className="relative overflow-hidden rounded-t-[48px] rounded-b-[48px] bg-gradient-to-b from-pink-200 via-fuchsia-400 to-indigo-900 py-16 md:py-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 md:grid-cols-12">
        {/* 1) Play ocean sounds (big) */}
        <div className="md:col-span-12">
          <Card className="relative overflow-hidden">
            <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
              <div className="md:col-span-7">
                <div className="mb-4 flex items-center gap-2 text-fuchsia-600">
                  <Quote className="h-6 w-6" />
                  <span className="sr-only">Quote</span>
                </div>
                <h3 className="text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
                  <span className="text-fuchsia-700">Siri</span>, play{" "}
                  <span className="bg-gradient-to-r from-fuchsia-600 to-purple-600 bg-clip-text text-transparent">
                    ocean sounds
                  </span>
                </h3>
              </div>
              <div className="relative md:col-span-5">
                <div className="relative ml-auto h-[220px] w-[220px] md:h-[260px] md:w-[260px]">
                  <Image
                    src="/placeholder.svg?height=520&width=520"
                    alt="Smart speaker playing ocean sounds"
                    fill
                    sizes="(max-width:768px) 220px, 260px"
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* 2) Weather tomorrow (big) */}
        <div className="md:col-span-12">
          <Card>
            <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
              <div className="md:col-span-7">
                <div className="mb-4 flex items-center gap-2 text-fuchsia-600">
                  <Quote className="h-6 w-6" />
                </div>
                <h3 className="text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
                  <span className="text-fuchsia-700">Siri</span>, what will the{" "}
                  <span className="bg-gradient-to-r from-indigo-600 to-sky-500 bg-clip-text text-transparent">
                    weather
                  </span>{" "}
                  be like tomorrow?
                </h3>
              </div>
              <div className="relative md:col-span-5">
                <div className="relative h-[220px] w-full">
                  <Image
                    src="/placeholder.svg?height=440&width=720"
                    alt="Weather widget screenshot"
                    fill
                    sizes="(max-width:768px) 100vw, 520px"
                    className="rounded-2xl object-cover"
                  />
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Row: Alarm + Dim the lights */}
        <div className="md:col-span-6">
          <Card>
            <div className="mb-4 flex items-center gap-2 text-fuchsia-600">
              <Quote className="h-6 w-6" />
            </div>
            <h3 className="text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
              <span className="text-fuchsia-700">Siri</span>, set an{" "}
              <span className="bg-gradient-to-r from-amber-600 to-orange-500 bg-clip-text text-transparent">
                alarm
              </span>{" "}
              for 8 AM
            </h3>
            <div className="relative mt-6 h-56 w-full">
              <Image
                src="/placeholder.svg?height=600&width=900"
                alt="Alarm screen"
                fill
                sizes="(max-width:768px) 100vw, 520px"
                className="rounded-2xl object-cover"
              />
            </div>
          </Card>
        </div>

        <div className="md:col-span-6">
          <Card dark>
            <div className="mb-4 flex items-center gap-2 text-fuchsia-300">
              <Quote className="h-6 w-6" />
            </div>
            <h3 className="text-3xl font-extrabold leading-tight tracking-tight md:text-5xl text-white">
              <span className="text-fuchsia-300">Siri</span>, dim the{" "}
              <span className="bg-gradient-to-r from-yellow-300 to-amber-400 bg-clip-text text-transparent">
                lights
              </span>
            </h3>
            <div className="relative mt-6 h-56 w-full">
              <Image
                src="/placeholder.svg?height=600&width=900"
                alt="Smart light control"
                fill
                sizes="(max-width:768px) 100vw, 520px"
                className="rounded-2xl object-cover"
              />
            </div>
          </Card>
        </div>

        {/* 5) Start Mindfulness (wide) */}
        <div className="md:col-span-12">
          <Card>
            <div className="mb-4 flex items-center gap-2 text-fuchsia-600">
              <Quote className="h-6 w-6" />
            </div>
            <h3 className="text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
              <span className="text-fuchsia-700">Siri</span>, start{" "}
              <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                Mindfulness
              </span>
            </h3>
            <div className="relative mt-6 h-[280px] w-full md:h-[360px]">
              <Image
                src="/placeholder.svg?height=900&width=1600"
                alt="Mindfulness session"
                fill
                sizes="(max-width:768px) 100vw, 960px"
                className="rounded-2xl object-cover"
              />
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
