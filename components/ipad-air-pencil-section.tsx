import Image from "next/image"
import { Button } from "@/components/ui/button"
import { PlusIcon } from "lucide-react"
import Link from "next/link"

export default function IpadAirPencilSection() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-50">
      <div className="container px-4 md:px-6 text-center">
        <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl mb-12">
          Клиентска база данни.
          <br />
          Всички данни на едно място.
        </h2>
        <div className="relative w-full max-w-6xl mx-auto bg-white rounded-3xl shadow-lg overflow-hidden p-8 mb-12">
          <Image
            src="/images/business-product-table.png"
            width={900}
            height={600}
            alt="Управление на клиентската база данни и продукти"
            className="w-full h-auto object-contain rounded-lg"
          />
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-4">
            <Link href="/tell-us-bussiness">
              <Button variant="secondary" className="rounded-full px-6 py-3 text-base font-semibold shadow-md">
                Разгледай базата данни
                <PlusIcon className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
        <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400 mb-8">
          Управление на клиентската информация е <span className="font-bold">лесно и интуитивно</span>. Съхранявай
          всички контакти, история на поръчки и предпочитания на клиентите. Интегрирана с системата за управление на
          поръчки и доставки за <span className="font-bold">персонализирано обслужване</span>.
        </p>
        <Link href="/tell-us-bussiness" className="text-blue-600 hover:underline inline-block">
          Открий всички функции на базата данни
        </Link>
      </div>
    </section>
  )
}
