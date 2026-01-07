"use client"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function IpadAirHero() {
  return (
    <section className="w-full h-[calc(100vh-90px)] flex flex-col items-center justify-center text-center bg-gradient-to-b from-[#e0f2ff] to-white px-4">
      <h1 className="text-lg md:text-xl font-semibold text-gray-800 mb-2">Разработка на Онлайн Магазин</h1>
      <p className="text-6xl md:text-8xl font-bold text-[#0071e3] leading-none tracking-tight mb-6">
        Пълна Система за Управление
      </p>
      <p className="text-base md:text-lg text-gray-700 mb-8 max-w-3xl">
        Професионална разработка на онлайн магазин с интегрирано решение за е-commerce, производство, логистика и склад.
        Най-добрата платформа за онлайн търговия в България.
      </p>
      <Link href="/tell-us-bussiness">
        <Button className="bg-[#0071e3] text-white rounded-full px-8 py-3 text-lg font-normal hover:bg-[#0077ed] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3]">
          Запознай се с решението
        </Button>
      </Link>
    </section>
  )
}
