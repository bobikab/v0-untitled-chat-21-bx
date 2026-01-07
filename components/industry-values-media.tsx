import Link from "next/link"
import { Lock, Leaf, Accessibility } from "lucide-react"

export default function IndustryValuesMedia() {
  return (
    <section aria-labelledby="apple-values-heading" className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <p className="text-sm font-semibold tracking-wide text-gray-600">Нашите ценности</p>
        <h2
          id="apple-values-heading"
          className="mt-2 text-4xl leading-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl"
        >
          Проектирано да прави
          <br className="hidden sm:block" /> разлика в медиите.
        </h2>

        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-gray-700">
          Това, което е важно за вас, е важно за нас. От използването на енергийно ефективни решения за рендериране за
          медийна продукция. До защитата на данни на създателите и сигурност на съдържанието. До вградени функции, които
          правят нашите платформи достъпни за създатели на всички нива на умения.
        </p>

        <div className="mt-12 grid gap-10 sm:gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {/* Privacy */}
          <div className="flex flex-col">
            <div className="flex items-center gap-3 text-gray-900">
              <Lock className="h-8 w-8 text-gray-900" aria-hidden="true" />
              <h3 className="text-xl font-semibold">Несравнима сигурност на съдържанието.</h3>
            </div>
            <p className="mt-3 text-gray-700">
              Мощни функции за сигурност са вградени във всяка система, за да защитят вас и вашите медийни данни.
            </p>
            <Link
              href="/tell-us-business"
              className="mt-4 inline-flex w-fit items-center gap-1 text-blue-600 font-medium hover:underline"
              aria-label="Learn about privacy features"
            >
              Научете за функциите за сигурност
              <span aria-hidden="true" className="ml-0.5">
                {">"}
              </span>
            </Link>
          </div>

          {/* Environment */}
          <div className="flex flex-col">
            <div className="flex items-center gap-3 text-gray-900">
              <Leaf className="h-8 w-8 text-emerald-600" aria-hidden="true" />
              <h3 className="text-xl font-semibold">Намаляване на въглеродния отпечатък.</h3>
            </div>
            <p className="mt-3 text-gray-700">
              Нашите решения са проектирани да намалят енергийното потребление и отпадъците без да компрометират
              производителността или качеството на продукцията.
            </p>
            <Link
              href="/tell-us-business"
              className="mt-4 inline-flex w-fit items-center gap-1 text-blue-600 font-medium hover:underline"
              aria-label="Learn about our 2030 plan"
            >
              Научете за нашия план за устойчивост
              <span aria-hidden="true" className="ml-0.5">
                {">"}
              </span>
            </Link>
          </div>

          {/* Accessibility */}
          <div className="flex flex-col">
            <div className="flex items-center gap-3 text-gray-900">
              <Accessibility className="h-8 w-8 text-blue-600" aria-hidden="true" />
              <h3 className="text-xl font-semibold">Платформи за всички.</h3>
            </div>
            <p className="mt-3 text-gray-700">
              Вградените функции помагат да направим нашите платформи достъпни за всеки, независимо от техническите
              умения или творческия опит.
            </p>
            <Link
              href="/tell-us-business"
              className="mt-4 inline-flex w-fit items-center gap-1 text-blue-600 font-medium hover:underline"
              aria-label="Learn about Apple and accessibility"
            >
              Научете за достъпността
              <span aria-hidden="true" className="ml-0.5">
                {">"}
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
