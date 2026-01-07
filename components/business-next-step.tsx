"use client"

import Link from "next/link"
import { MessageCircle, ShoppingBag, ChevronRight } from "lucide-react"

export default function BusinessNextStep() {
  return (
    <section aria-labelledby="next-step-title" className="bg-white">
      <div className="mx-auto max-w-5xl px-6 py-16 md:py-24 text-center">
        <h2 id="next-step-title" className="text-4xl font-extrabold tracking-tight md:text-5xl">
          Направете следващата стъпка.
        </h2>
        <p className="mx-auto mt-4 max-w-3xl text-lg text-zinc-700">
          Свържете се с нашия експертен екип за да намерите най-доброто решение за вашия бизнес.
        </p>
        <div className="mt-6">
          <Link
            href="/tell-us-business"
            className="inline-flex items-center rounded-full border border-zinc-300 px-5 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-50 focus:outline-none focus:ring-2 focus:ring-sky-500"
          >
            Свържете се с нас
          </Link>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-6 pb-20 md:grid-cols-2 md:gap-8">
        {/* Small Business card */}
        <div className="rounded-3xl bg-[#f5f5f7] p-8 md:p-10">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-200 bg-white text-blue-600">
            <ShoppingBag className="h-7 w-7" aria-hidden="true" />
          </div>
          <h3 className="mt-6 text-2xl font-semibold leading-snug text-zinc-900">
            Решения за
            <span className="block sm:inline"> малък бизнес.</span>
          </h3>

          <ul className="mt-6 space-y-3 text-blue-600">
            <li>
              <Link href="/tell-us-business" className="inline-flex items-center hover:underline">
                Разгледайте нашите пакети за стартиращи фирми
                <ChevronRight className="ml-1 h-4 w-4" aria-hidden="true" />
              </Link>
            </li>
            <li>
              <Link href="/tell-us-business" className="inline-flex items-center hover:underline">
                Запазете безплатна консултация с експерт
                <ChevronRight className="ml-1 h-4 w-4" aria-hidden="true" />
              </Link>
            </li>
            <li>
              <Link href="/tell-us-business" className="inline-flex items-center hover:underline">
                Вижте ценовите ни планове и оферти
                <ChevronRight className="ml-1 h-4 w-4" aria-hidden="true" />
              </Link>
            </li>
          </ul>

          <p className="mt-4 text-sm text-zinc-600">
            Обадете ни се на{" "}
            <a href="tel:+359888123456" className="text-blue-600 hover:underline">
              +359 888 123 456
            </a>
            .
          </p>
        </div>

        {/* Enterprise card */}
        <div className="rounded-3xl bg-[#f5f5f7] p-8 md:p-10">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-200 bg-white text-blue-600">
            <MessageCircle className="h-7 w-7" aria-hidden="true" />
          </div>
          <h3 className="mt-6 text-2xl font-semibold leading-snug text-zinc-900">
            Свържете се с експерт
            <span className="block sm:inline"> за корпорации.</span>
          </h3>

          <div className="mt-6">
            <Link href="/tell-us-business" className="inline-flex items-center text-blue-600 hover:underline">
              Разкажете ни за вашата компания
              <ChevronRight className="ml-1 h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
