import Link from "next/link"
import { PhoneCall, Headphones, Wrench, LifeBuoy } from "lucide-react"

export default function SBBusinessSupportSection() {
  return (
    <section aria-labelledby="sb-business-support" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 lg:py-24">
        {/* Row 1: Business Team */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 id="sb-business-support" className="text-3xl sm:text-5xl font-semibold tracking-tight text-zinc-900">
              Нашият SEO екип.
              <br />
              Във вашия екип.
            </h2>
          </div>
          <div className="text-zinc-700 text-lg">
            <p>
              Ние сме на разположение, за да ви насочим към правилните SEO стратегии, да ви помогнем да сравните
              различни подходи и да работим с вас, за да намерим решения, които отговарят на вашия бюджет, без
              допълнителни разходи. Ще се уверим, че можете да постигнете резултати със системите, които вече използвате
              — Google Analytics, Google Search Console и други инструменти — всички съвместими с нашите SEO услуги.
            </p>
            <div className="mt-4">
              <Link
                href="#"
                className="text-blue-600 hover:text-blue-700 font-medium underline-offset-4 hover:underline"
              >
                Свържете се с нас <span aria-hidden="true">›</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Row 2: Support 24/7-ish */}
        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-16">
          {/* Icon column */}
          <div className="flex items-start gap-6">
            <div className="flex flex-col gap-4 text-zinc-800">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-zinc-100">
                <PhoneCall className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-zinc-100">
                <Headphones className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-zinc-100">
                <Wrench className="h-5 w-5" aria-hidden="true" />
              </span>
            </div>
            <div className="hidden lg:block h-0 w-0" />
          </div>

          {/* Text column spans 2 on large screens */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900">
              Поддръжка която е винаги на разположение.
            </h3>
            <p className="mt-4 text-zinc-700 text-lg">
              Ние сме тук, за да ви поддържаме активни и работещи. Разгледайте нашите SEO услуги и поддръжка —
              включително консултации и одити — по всяко време, когато вашият бизнес се нуждае от помощ с настройка,
              технически проблеми, оптимизация на съдържание или отстраняване на проблеми. За специализирана помощ се
              свържете с нашите сертифицирани SEO консултанти за поддръжка на място или виртуална IT поддръжка,
              индустриален опит и персонализирани технически решения.
            </p>

            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              <li>
                <Link
                  href="#"
                  className="text-blue-600 hover:text-blue-700 inline-flex items-center gap-1 underline-offset-4 hover:underline"
                >
                  Вижте SEO опциите <span aria-hidden="true">›</span>
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-blue-600 hover:text-blue-700 inline-flex items-center gap-1 underline-offset-4 hover:underline"
                >
                  Научете повече за нашата поддръжка <span aria-hidden="true">›</span>
                </Link>
              </li>
              <li className="sm:col-span-2">
                <Link
                  href="#"
                  className="text-blue-600 hover:text-blue-700 inline-flex items-center gap-1 underline-offset-4 hover:underline"
                >
                  Посетете мрежата от SEO консултанти <span aria-hidden="true">›</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bonus: small helper chip to echo assistance visually */}
        <div className="mt-8 hidden">
          <LifeBuoy className="h-5 w-5" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}
