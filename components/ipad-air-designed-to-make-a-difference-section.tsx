import { Zap, Database, Code } from "lucide-react"

export default function IpadAirDesignedToMakeADifferenceSection() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-50">
      <div className="container px-4 md:px-6">
        <div className="relative w-full max-w-6xl mx-auto bg-white rounded-3xl shadow-lg overflow-hidden p-8 md:p-12 lg:p-16 text-center">
          <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl text-blue-600 mb-8">
            Изграждането прави разликата.
          </h2>
          <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400 mb-12">
            Всичко е разработено с код по поръчка без зависимости. Без облачни сервиси, без излишни функции, само
            чистата технология която ти трябва за твоя бизнес.
          </p>
          <div className="grid md:grid-cols-3 gap-8 text-left">
            <div>
              <Code className="h-8 w-8 text-gray-800 mb-4" />
              <p className="text-lg font-semibold mb-2">
                Цялата система е написана от нула със чист код.{" "}
                <span className="font-bold">Без външни зависимости</span> които бавят приложението.
              </p>
            </div>
            <div>
              <Database className="h-8 w-8 text-gray-800 mb-4" />
              <p className="text-lg font-semibold mb-2">
                <span className="font-bold">Интегрирана база данни</span> за управление на всички операции - продукти,
                поръчки, производство и логистика.
              </p>
            </div>
            <div>
              <Zap className="h-8 w-8 text-gray-800 mb-4" />
              <p className="text-lg font-semibold mb-2">
                Максимална производителност благодарение на <span className="font-bold">оптимизирана архитектура</span>{" "}
                без облачни трошкове.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
