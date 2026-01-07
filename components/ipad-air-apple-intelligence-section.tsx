import Image from "next/image"
import Link from "next/link"

export default function IpadAirAppleIntelligenceSection() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-50">
      <div className="container px-4 md:px-6 text-center">
        <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl mb-8">
          Управление на производство.
          <br />
          Автоматизирано, точно, ефективно.
        </h2>
        <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400 mb-8">
          Системата е вградена с възможности за управление на производство по поръчка. Оптимизирано управление на
          производствени процеси с <span className="font-bold">пълна видимост</span> и контрол. С интегрирана
          проследяване и отчетност, гарантирам качество и своевременност.
        </p>
        <Link href="/tell-us-bussiness" className="text-blue-600 hover:underline mb-12 inline-block">
          Научи повече за производствените функции
        </Link>

        <div className="relative w-full max-w-6xl mx-auto bg-white rounded-3xl shadow-lg overflow-hidden p-8 mb-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="flex justify-center">
              <Image
                src="/images/production-stats.png"
                width={800}
                height={600}
                alt="Статистика на производството и производствени показатели"
                className="w-full h-auto object-contain rounded-lg"
              />
            </div>
            <div className="text-left">
              <p className="text-lg text-gray-700 mb-4">
                Управление на производствените задачи с <span className="font-bold">пълна автоматизация</span>. Следи
                напредъка на всяка поръчка от планиране до завършване. Система за контрол на качеството с вградени
                проверки.
              </p>
              <p className="text-lg text-gray-700">
                Разпределение на работната сила и управление на ресурсите.{" "}
                <span className="font-bold">Оптимизирай времето</span> и намали отпадъците. Интегрирана проследяване на
                материали и компоненти.
              </p>
            </div>
          </div>
        </div>

        <div className="relative w-full max-w-4xl mx-auto bg-white rounded-3xl shadow-lg overflow-hidden p-8">
          <Image
            src="/images/daily-coefficients.png"
            width={700}
            height={400}
            alt="Дневни показатели и производствена аналитика"
            className="w-full h-auto object-contain rounded-lg"
          />
        </div>
      </div>
    </section>
  )
}
