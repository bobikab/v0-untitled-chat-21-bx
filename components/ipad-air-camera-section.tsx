import Image from "next/image"
import { Button } from "@/components/ui/button"
import { PlusIcon } from "lucide-react"
import Link from "next/link"

export default function IpadAirCameraSection() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-50">
      <div className="container px-4 md:px-6 text-center">
        <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl mb-12">
          Аналитика в реално време.
          <br />И всички данни на едно място.
        </h2>
        <div className="relative w-full max-w-6xl mx-auto bg-white rounded-3xl shadow-lg overflow-hidden p-8 mb-12">
          <Image
            src="/images/daily-coefficients.png"
            width={900}
            height={600}
            alt="Аналитика на дневните показатели"
            className="w-full h-auto object-contain rounded-lg"
          />
        </div>
        <div className="grid md:grid-cols-2 gap-8 items-start max-w-4xl mx-auto mb-12">
          <div className="text-left space-y-4">
            <div className="flex items-center space-x-2">
              <Image
                src="/placeholder.svg?height=24&width=24"
                width={24}
                height={24}
                alt="Икона за дневни показатели"
                className="w-6 h-6"
              />
              <p className="text-lg font-semibold">Коефициенти по дни</p>
            </div>
            <p className="text-gray-500 text-sm ml-8">проследяване на производителност и целеви показатели</p>
            <div className="flex items-center space-x-2">
              <Image
                src="/placeholder.svg?height=24&width=24"
                width={24}
                height={24}
                alt="Икона за заплащане"
                className="w-6 h-6"
              />
              <p className="text-lg font-semibold">Управление на заплащане</p>
            </div>
            <p className="text-gray-500 text-sm ml-8">автоматично разчисляване на възнаграждения</p>
          </div>
          <div className="text-left">
            <p className="text-lg text-gray-700">
              <span className="font-bold">Получавай всички важни метрики</span> с един поглед. Следи производството,
              складовите операции, логистиката и продажбите в реално време. Направи информирани решения с детайлна
              аналитика и отчети за всеки аспект на бизнеса.
            </p>
          </div>
        </div>
        <Link href="/tell-us-bussiness">
          <Button variant="secondary" className="rounded-full px-6 py-3 text-base font-semibold shadow-md">
            Разгледай всички отчети
            <PlusIcon className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>
    </section>
  )
}
