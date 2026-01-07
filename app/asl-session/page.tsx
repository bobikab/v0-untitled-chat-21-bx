"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Users, Wrench } from "lucide-react"

export default function AslSessionPage() {
  return (
    <div className="flex min-h-screen flex-col items-center bg-white text-[#1d1d1f]">
      <header className="flex w-full items-center justify-start p-4">
        <Image
          src="https://blobs.vusercontent.net/blob/Untitled%20design%20%281%29%20%282%29-PULYIF7nH6LBlcZ8qci4scuFF6Wk5O.svg"
          alt="Company Logo"
          width={40}
          height={40}
          className="h-10 w-10"
        />
      </header>
      <main className="flex w-full max-w-6xl flex-col items-center justify-center gap-12 p-8 md:flex-row md:items-start">
        <div className="flex-shrink-0 rounded-lg bg-gray-100 p-4">
          <Image
            src="/images/design-mode/desktop_image-C0PTH2I-.webp"
            alt="Sign Language Interpreter"
            width={400}
            height={400}
            className="rounded-lg object-cover"
          />
        </div>
        <div className="flex flex-col items-center text-center md:items-start md:text-left">
          <h1 className="mb-4 text-4xl font-bold">Добре дошли във вашата SignTime сесия.</h1>
          <p className="mb-8 text-lg text-[#515154]">
            Едно към едно интерпретация на жестов език за пазаруване и поддръжка.*
          </p>

          <h2 className="mb-4 text-xl font-semibold">Какъв вид помощ ви е необходима?</h2>
          <div className="mb-8 flex flex-col gap-4">
            <Card className="flex cursor-pointer items-center gap-4 rounded-lg border border-blue-500 p-4 shadow-sm transition-colors hover:bg-blue-50">
              <Users className="h-6 w-6 text-blue-500" />
              <span className="text-lg font-medium">Помощ при пазаруване</span>
            </Card>
            <Card className="flex cursor-pointer items-center gap-4 rounded-lg border border-gray-300 p-4 shadow-sm transition-colors hover:bg-gray-50">
              <Wrench className="h-6 w-6 text-gray-700" />
              <span className="text-lg font-medium">Техническа поддръжка и поддръжка на услуги</span>
            </Card>
          </div>

          <p className="mb-4 text-sm font-semibold">Жестов език - ASL</p>
          <p className="mb-8 text-sm text-[#515154]">
            Моля, обърнете внимание: SignTime е само за клиенти, които използват жестов език.
          </p>

          <Button className="w-full rounded-lg bg-blue-500 px-8 py-3 text-lg font-semibold text-white hover:bg-blue-600 md:w-auto">
            Свържете се с преводач
          </Button>
        </div>
      </main>
    </div>
  )
}
