"use client"

import Image from "next/image"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Button } from "@/components/ui/button"
import { PlusIcon } from "lucide-react"
import Link from "next/link"

export default function IpadAirSizesSection() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-50">
      <div className="container px-4 md:px-6 text-center">
        <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">Три нива на решения.</h2>
        <div className="flex justify-center mt-8 mb-12">
          <ToggleGroup type="single" defaultValue="startup" className="bg-gray-200 rounded-full p-1">
            <ToggleGroupItem
              value="startup"
              aria-label="Startup solution"
              className="px-6 py-2 rounded-full data-[state=on]:bg-white data-[state=on]:shadow-sm"
            >
              Начало
            </ToggleGroupItem>
            <ToggleGroupItem
              value="business"
              aria-label="Business solution"
              className="px-6 py-2 rounded-full data-[state=on]:bg-white data-[state=on]:shadow-sm"
            >
              Бизнес
            </ToggleGroupItem>
            <ToggleGroupItem
              value="enterprise"
              aria-label="Enterprise solution"
              className="px-6 py-2 rounded-full data-[state=on]:bg-white data-[state=on]:shadow-sm"
            >
              Предприятие
            </ToggleGroupItem>
          </ToggleGroup>
        </div>
        <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400 mb-12">
          Всички решения включват онлайн магазин, управление на производство, логистична проследяване и складови
          операции. Всичко е кодирано от нула без зависимости и без излишни функции.
        </p>
        <div className="relative w-full max-w-4xl mx-auto bg-white rounded-3xl shadow-lg overflow-hidden">
          <Image
            src="/images/system-login.png"
            width={900}
            height={600}
            alt="Система за управление"
            className="w-full h-auto object-cover rounded-3xl"
          />
          <Link href="/tell-us-bussiness">
            <Button
              variant="secondary"
              className="absolute bottom-8 left-1/2 -translate-x-1/2 rounded-full px-6 py-3 text-base font-semibold shadow-md"
            >
              Разгледай интерфейса
              <PlusIcon className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
        <div className="relative w-full max-w-4xl mx-auto mt-12 bg-white rounded-3xl shadow-lg overflow-hidden">
          <Image
            src="/images/order-management.png"
            width={900}
            height={600}
            alt="Управление на операции"
            className="w-full h-auto object-cover rounded-3xl"
          />
          <Link href="/tell-us-bussiness">
            <Button
              variant="secondary"
              className="absolute bottom-8 left-1/2 -translate-x-1/2 rounded-full px-6 py-3 text-base font-semibold shadow-md"
            >
              Научи повече за операциите
              <PlusIcon className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
