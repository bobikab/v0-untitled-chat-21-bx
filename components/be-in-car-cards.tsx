'use client'

import Image from 'next/image'
import { Mic, PhoneCall, Share2 } from 'lucide-react'

export default function BeInCarCards() {
  return (
    <div
      className="relative -mt-4 rounded-t-[48px] bg-gradient-to-b from-sky-100 via-indigo-200 to-indigo-400/70 pb-20 pt-16"
      aria-label="Be in the car examples"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 md:grid-cols-2">
        {/* Big top card */}
        <article className="col-span-1 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5 md:col-span-2">
          <div className="flex items-start gap-3">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-sky-600 text-white">
              <Mic className="h-4 w-4" aria-hidden="true" />
            </span>
            <h3 className="text-2xl font-semibold tracking-tight">
              Give me directions home
            </h3>
          </div>
          <div className="relative mt-6 h-[280px] w-full overflow-hidden rounded-2xl">
            <Image
              src="/placeholder.svg?height=560&width=1200"
              alt="Car interior with navigation screen mock"
              fill
              sizes="(min-width: 1024px) 960px, 100vw"
              className="object-cover object-center"
            />
          </div>
        </article>

        {/* Call card */}
        <article className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5">
          <div className="flex items-start gap-3">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-white">
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
            </span>
            <h4 className="text-xl font-semibold">Be, call Vivian Chou</h4>
          </div>
          <div className="relative mt-6 h-[220px] w-full overflow-hidden rounded-2xl">
            <Image
              src="/placeholder.svg?height=440&width=800"
              alt="Phone call UI mock"
              fill
              sizes="(min-width: 1024px) 480px, 100vw"
              className="object-cover object-center"
            />
          </div>
        </article>

        {/* Share ETA card */}
        <article className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5">
          <div className="flex items-start gap-3">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-sky-600 text-white">
              <Share2 className="h-4 w-4" aria-hidden="true" />
            </span>
            <h4 className="text-xl font-semibold">Be, share my ETA with Antonio</h4>
          </div>
          <div className="relative mt-6 h-[220px] w-full overflow-hidden rounded-2xl">
            <Image
              src="/placeholder.svg?height=440&width=800"
              alt="Maps route and ETA mock"
              fill
              sizes="(min-width: 1024px) 480px, 100vw"
              className="object-cover object-center"
            />
          </div>
        </article>
      </div>
    </div>
  )
}
