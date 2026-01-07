"use client"

import { ChevronDown } from "lucide-react"
import Link from "next/link"

export default function GetCashQuestionsSection() {
  return (
    <section aria-labelledby="getcash-questions-title" className="relative w-full bg-white py-16 md:py-20">
      <div className="mx-auto w-full max-w-5xl px-4 md:px-6">
        {/* Heading row with chevron on the right */}
        <div className="relative mb-8 flex items-center justify-center">
          <h2 id="getcash-questions-title" className="text-2xl font-semibold tracking-tight text-zinc-900 md:text-3xl">
            Have questions?
          </h2>
          <ChevronDown aria-hidden="true" className="absolute right-0 h-5 w-5 text-zinc-500 md:h-6 md:w-6" />
        </div>

        {/* Subheading and CTA */}
        <div className="text-center">
          <p className="text-lg font-medium text-zinc-900 md:text-xl">Get Specialist help.</p>

          <div className="mt-4 flex justify-center">
            <Link
              href="/contactretail"
              className="inline-flex items-center rounded-full bg-[#0071e3] px-4 py-2 text-sm font-medium text-white hover:bg-[#0077ed] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3] focus-visible:ring-offset-2"
              aria-label="Chat now with a Specialist"
            >
              Chat now
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
