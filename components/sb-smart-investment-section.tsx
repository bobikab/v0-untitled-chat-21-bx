import Image from "next/image"
import Link from "next/link"

export default function SBSmartInvestmentSection() {
  return (
    <section aria-labelledby="sb-smart-investment" className="bg-white">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:py-24">
        {/* Copy */}
        <div>
          <h2 id="sb-smart-investment" className="text-3xl sm:text-5xl font-semibold tracking-tight text-zinc-900">
            Умни инструменти.
            <br />
            Умна инвестиция.
          </h2>

          <p className="mt-6 text-zinc-700 text-lg">
            Нашите SEO услуги са създадени да донесат дългосрочни резултати, което ги прави отлична инвестиция. И когато
            избирате нашите услуги за вашия бизнес, можете да получите още повече предимства.
          </p>
          <div className="mt-4">
            <Link
              href="#"
              className="text-blue-600 hover:text-blue-700 font-medium inline-flex items-center gap-1 underline-offset-4 hover:underline"
            >
              Поръчайте сега <span aria-hidden="true">›</span>
            </Link>
          </div>

          <p className="mt-8 text-zinc-700 text-lg">
            Нашият екип може също така да ви помогне да намерите финансови опции и да оцените текущото състояние на
            вашия сайт за кредит към следващата ви покупка.
          </p>

          <ul className="mt-4 space-y-2">
            <li>
              <Link
                href="#"
                className="text-blue-600 hover:text-blue-700 inline-flex items-center gap-1 underline-offset-4 hover:underline"
              >
                Научете повече за одита на сайта <span aria-hidden="true">›</span>
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="text-blue-600 hover:text-blue-700 inline-flex items-center gap-1 underline-offset-4 hover:underline"
              >
                Разгледайте финансови опции <span aria-hidden="true">›</span>
              </Link>
            </li>
          </ul>
        </div>

        {/* Visual */}
        <div className="relative">
          {/* Use a single responsive placeholder visual for the device collage */}
          <div className="relative w-full overflow-hidden rounded-2xl shadow-sm ring-1 ring-zinc-200">
            <Image
              src="/images/design-mode/premium_photo-1685283298465-e52e933a3312.jpeg"
              alt="SEO оптимизация и одит на уебсайт"
              width={1200}
              height={900}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="h-auto w-full"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}
