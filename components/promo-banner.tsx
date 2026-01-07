"use client"

import Link from "next/link"

export default function PromoBanner() {
  return (
    <div className="w-full bg-gray-100 text-center py-2 text-sm text-gray-700">
      <p>
        Изградете вашата бизнес система от 2500 лв с пълна интеграция, получете безплатна поддръжка и обучение за вашия
        екип.{" "}
        <Link href="/tell-us-bussiness" className="text-blue-600 hover:underline">
          Свържи се
        </Link>
        <span className="ml-1">&gt;</span>
      </p>
    </div>
  )
}
