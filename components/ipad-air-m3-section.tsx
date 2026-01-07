import Image from "next/image"
import { Button } from "@/components/ui/button"
import { PlusIcon } from "lucide-react"
import Link from "next/link"

export default function IpadAirM3Section() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-50">
      <div className="container px-4 md:px-6 text-center">
        <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl mb-12">Отворена архитектура.</h2>
        <div className="relative w-full max-w-4xl mx-auto bg-white rounded-3xl shadow-lg overflow-hidden mb-12">
          <Image
            src="/images/system-login.png"
            width={900}
            height={600}
            alt="Система за управление на всички операции"
            className="w-full h-auto object-cover rounded-3xl"
          />
        </div>
        <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400 mb-12">
          Пълна система със всичко вградено. Управление на поръчки, производство по поръчка, логистична проследяване и
          складови операции. Изцяло разработено с код, без излишни неща и без зависимости. Интегрирано в една платформа
          за максимална ефективност.
        </p>
        <Link href="/tell-us-bussiness">
          <Button variant="secondary" className="rounded-full px-6 py-3 text-base font-semibold shadow-md">
            Открий всички функции
            <PlusIcon className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>
    </section>
  )
}
