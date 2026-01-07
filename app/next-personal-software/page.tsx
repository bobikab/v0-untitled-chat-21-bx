import Navigation from "@/components/navigation"
import AppleFooter from "@/components/apple-footer"
import Link from "next/link"
import type { Metadata } from "next"
import Image from "next/image"
import { ChevronDown } from "lucide-react"

export const metadata: Metadata = {
  title: "Разработка на Софтуер и Админ Панел | Персонализиран Бизнес Софтуер | NeXT",
  description:
    "Професионална разработка на персонализиран софтуер, админ панели и бизнес системи от нулата. Изработка на софтуер за всяка индустрия на добри цени и бързи срокове. Създаваме CRM, ERP, складови системи и корпоративни решения.",
  keywords:
    "разработка на софтуер, изработка на софтуер, персонализиран софтуер, админ панел, бизнес софтуер, софтуер за бизнес, разработка на админ панел, изработка на админ панел, CRM система, ERP система, складова система, корпоративен софтуер, бизнес решения, софтуерна разработка, изработка на бизнес софтуер, персонализирани бизнес решения, разработка на бизнес системи, софтуер от нулата, уеб базиран софтуер, облачен софтуер, enterprise софтуер",
  openGraph: {
    title: "Разработка на Софтуер и Админ Панел | NeXT",
    description:
      "Професионална разработка на персонализиран софтуер, админ панели и бизнес системи от нулата на добри цени и бързи срокове.",
    type: "website",
    locale: "bg_BG",
  },
}

export default function NextPersonalSoftwarePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "NeXT Персонализиран Софтуер",
    applicationCategory: "BusinessApplication",
    offers: {
      "@type": "Offer",
      description: "Разработка на персонализиран софтуер и админ панели за бизнеса",
    },
    provider: {
      "@type": "Organization",
      name: "NeXT",
      description: "Професионална разработка на софтуер, админ панели, CRM, ERP и бизнес системи от нулата",
    },
    featureList: [
      "Разработка на персонализиран софтуер",
      "Изработка на админ панели",
      "CRM и ERP системи",
      "Складови системи",
      "Корпоративни решения",
      "Бизнес автоматизация",
    ],
  }

  return (
    <main className="min-h-screen bg-white dark:bg-black text-[#1d1d1f] dark:text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <Navigation forceWhite={true} />

      {/* Hero Section */}
      <section className="w-full min-h-[calc(100vh-88px)] flex flex-col items-center justify-center text-center px-6 py-20">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8 flex justify-center">
            <div className="w-32 h-32 flex items-center justify-center">
              <Image
                src="/images/design-mode/next-logo.png"
                alt="NeXT Logo - Разработка на софтуер и админ панели"
                width={128}
                height={128}
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          <h1 className="text-2xl font-semibold mb-6 tracking-tight">NeXT</h1>

          <h2 className="text-5xl md:text-7xl font-semibold mb-8 leading-tight tracking-tight">
            Разработка на софтуер и админ панели.
            <br />
            Създадени за вашия бизнес.
          </h2>

          <div className="max-w-2xl mx-auto mb-12 space-y-4">
            <p className="text-xl md:text-2xl leading-relaxed text-[#1d1d1f] dark:text-[#f5f5f7]">
              Ние създаваме персонализиран софтуер и админ панели за бизнеса от нулата, проектирани специално за вашите
              нужди и цели.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed text-[#1d1d1f] dark:text-[#f5f5f7]">
              Без граници, без излишни функции - само това, което наистина ви трябва за успешен бизнес.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed text-[#1d1d1f] dark:text-[#f5f5f7]">
              На добри цени и с бързи срокове за реализация на вашия проект.
            </p>
          </div>

          <Link
            href="/tell-us-business"
            className="inline-block rounded-full px-8 py-3 text-lg font-medium transition-all bg-black text-white hover:bg-[#333] dark:bg-white dark:text-black dark:hover:bg-[#e5e5e5]"
          >
            Започнете Проекта
          </Link>
        </div>
      </section>

      <section className="w-full bg-[#f5f5f7] dark:bg-[#1d1d1f] py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <Image
            src="/images/design-mode/development-team.jpg"
            alt="Екип за разработка на софтуер и админ панели - професионални разработчици"
            width={1920}
            height={600}
            className="w-full h-auto rounded-2xl"
            priority
          />
        </div>
      </section>

      <section className="w-full bg-white dark:bg-black py-32 px-6">
        <div className="max-w-4xl mx-auto space-y-20">
          {/* Feature 1 */}
          <div className="text-center">
            <h3 className="text-4xl md:text-6xl font-semibold leading-tight tracking-tight">
              <span className="text-[#bf5af2]">Неограничени възможности</span>
              <br />
              <span className="text-[#1d1d1f] dark:text-white">за вашия бизнес процес.</span>
            </h3>
          </div>

          {/* Feature 2 */}
          <div className="text-center">
            <h3 className="text-4xl md:text-6xl font-semibold leading-tight tracking-tight">
              <span className="text-[#bf5af2]">Персонализирани решения</span>
              <br />
              <span className="text-[#1d1d1f] dark:text-white">без излишни функции.</span>
            </h3>
          </div>

          {/* Feature 3 */}
          <div className="text-center">
            <h3 className="text-4xl md:text-6xl font-semibold leading-tight tracking-tight">
              <span className="text-[#bf5af2]">Бързи срокове и добри цени</span>
              <br />
              <span className="text-[#1d1d1f] dark:text-white">за качествен софтуер.</span>
            </h3>
          </div>
        </div>
      </section>

      <section className="w-full bg-[#f5f5f7] dark:bg-[#1d1d1f] py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-7xl font-semibold leading-tight tracking-tight mb-6">
              <span className="text-[#1d1d1f] dark:text-white">Разработено.</span>
              <br />
              <span className="text-[#bf5af2]">За всяка индустрия.</span>
            </h2>
            <p className="text-xl md:text-2xl leading-relaxed text-[#1d1d1f] dark:text-[#f5f5f7] max-w-4xl mx-auto">
              Потопете се в софтуерни решения, които ще трансформират вашия бизнес и ще повишат ефективността.
              Разгледайте нови възможности и останете на върха на иновациите. Нашият каталог включва водещи технологии
              за работата, която ви интересува — от най-мощните инструменти до специализирани бизнес системи.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-white dark:bg-black shadow-lg">
              <Image
                src="/images/design-mode/developers-working.jpeg"
                alt="Разработка на персонализиран софтуер - екип от разработчици"
                width={450}
                height={600}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-[#4a2c3e] shadow-lg flex items-center justify-center">
              <div className="text-center p-8">
                <h3 className="text-white text-5xl font-bold mb-2">ВАШИЯТ</h3>
                <h3 className="text-[#d4a574] text-5xl font-bold">СОФТУЕР</h3>
              </div>
            </div>
            <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg flex items-center justify-center">
              <div className="text-center p-8">
                <div className="text-6xl mb-4">💼</div>
                <h3 className="text-white text-4xl font-bold">Бизнес</h3>
                <h3 className="text-white text-3xl font-semibold">Решения</h3>
              </div>
            </div>
            <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-black shadow-lg">
              <Image
                src="/images/design-mode/AdobeStock_892295465.jpeg"
                alt="Админ панел за бизнес аналитика и управление на данни"
                width={450}
                height={600}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-white dark:bg-black py-32 px-6">
        <div className="max-w-4xl mx-auto mb-12 space-y-4">
          <h3 className="text-4xl md:text-6xl font-semibold leading-tight tracking-tight">
            <span className="text-[#bf5af2]">CRM и ERP системи</span>
            <br />
            <span className="text-[#1d1d1f] dark:text-white">за ефективно управление.</span>
          </h3>
          <p className="text-xl md:text-2xl leading-relaxed text-[#1d1d1f] dark:text-[#f5f5f7]">
            Нашата разработка на CRM и ERP системи ви осигурява интегрирано управление на клиентите и бизнес процесите,
            съответно. Тези системи са персонализирани за вашия бизнес и включват само функциите, които наистина ви
            трябват.
          </p>
        </div>
      </section>

      <section className="w-full bg-[#f5f5f7] dark:bg-[#1d1d1f] py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-8 mb-8">
              <button className="text-4xl md:text-5xl font-semibold text-[#bf5af2] border-b-4 border-[#bf5af2] pb-2">
                Решения
              </button>
              <button className="text-4xl md:text-5xl font-semibold text-[#86868b] pb-2">Технологии</button>
            </div>
            <p className="text-xl md:text-2xl leading-relaxed text-[#1d1d1f] dark:text-[#f5f5f7] max-w-4xl mx-auto">
              Открийте всички софтуерни решения, които разработваме за различни индустрии на едно място. Разгледайте
              тези, които ви харесват, и получете препоръки за други, които със сигурност ще подобрят вашия бизнес
              процес.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mt-20">
            <div className="text-left">
              <h3 className="text-4xl md:text-6xl font-semibold leading-tight tracking-tight mb-6">
                <span className="text-[#1d1d1f] dark:text-white">Персонализирани</span>
                <br />
                <span className="text-[#bf5af2]">за вас.</span>
              </h3>
              <p className="text-xl md:text-2xl leading-relaxed text-[#1d1d1f] dark:text-[#f5f5f7]">
                С персонализирани препоръки, базирани на вашите бизнес нужди, ще откриете нови инструменти, перфектно
                подходящи за вашите цели.
              </p>
            </div>

            <div>
              <h4 className="text-2xl font-semibold mb-6 text-[#1d1d1f] dark:text-white">Може да Ви Хареса</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-square rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src="/images/design-mode/1-talent-management-overview.png"
                    alt="Изработка на HR софтуер и админ панел за управление на таланти"
                    width={400}
                    height={400}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-square rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src="/images/design-mode/AdobeStock_624383402.jpeg"
                    alt="Разработка на софтуер за автоматизация и производство"
                    width={400}
                    height={400}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-black py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="text-left">
              <h3 className="text-4xl md:text-6xl font-semibold leading-tight tracking-tight mb-8">
                <span className="text-white">Работете безпроблемно</span>
                <br />
                <span className="text-[#bf5af2]">в цялата организация.</span>
              </h3>
              <p className="text-xl md:text-2xl leading-relaxed text-[#f5f5f7]">
                Нашият персонализиран софтуер ви позволява да си сътрудничите без усилие в целия екип, носейки същото
                мощно бизнес решение във всяка среда. Можете дори да споделяте ресурси и приложения в реално време. И
                нашият софтуер идва предварително конфигуриран за вашите специфични нужди.
              </p>
            </div>

            <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/design-mode/developers-working.jpeg"
                alt="Екипна работа върху изработка на бизнес софтуер"
                width={1200}
                height={675}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-[#f5f5f7] dark:bg-[#1d1d1f] py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative flex justify-center">
              <div className="relative w-full max-w-md">
                <Image
                  src="/images/design-mode/1-talent-management-overview.png"
                  alt="Корпоративен софтуер и админ панел за управление"
                  width={600}
                  height={800}
                  className="w-full h-auto rounded-2xl shadow-2xl"
                />
              </div>
            </div>

            <div className="text-left">
              <h3 className="text-4xl md:text-6xl font-semibold leading-tight tracking-tight mb-8">
                <span className="text-[#bf5af2]">Корпоративни Решения</span>
                <br />
                <span className="text-[#1d1d1f] dark:text-white">за още повече от това, което ви трябва.</span>
              </h3>
              <p className="text-xl md:text-2xl leading-relaxed text-[#1d1d1f] dark:text-[#f5f5f7]">
                Отключете приоритетна поддръжка, разширени инструменти за разработка, нови функции и още корпоративни
                предимства от вашите любими бизнес приложения. Можете също да свържете вашите лицензи на множество
                работни станции — както и да интегрирате с други професионални инструменти — за достъп до целия ви
                премиум софтуер в една унифицирана среда.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-[#f5f5f7] dark:bg-[#1d1d1f] py-32 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-semibold mb-16 text-[#1d1d1f] dark:text-white">
            Повече индустрии, за които разработваме.
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-16 md:gap-24">
            <div className="text-4xl md:text-5xl font-bold tracking-wider text-[#1d1d1f] dark:text-white">ФИНАНСИ</div>
            <div className="text-4xl md:text-5xl font-bold tracking-wider text-[#1d1d1f] dark:text-white">
              ЛОГИСТИКА
            </div>
            <div className="text-4xl md:text-5xl font-bold tracking-wider text-[#1d1d1f] dark:text-white">ТЪРГОВИЯ</div>
          </div>
        </div>
      </section>

      <section className="w-full bg-[#f5f5f7] dark:bg-[#1d1d1f] py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative flex justify-center">
              <div className="relative w-full max-w-md">
                <Image
                  src="/images/design-mode/AdobeStock_624383402.jpeg"
                  alt="Складова система за управление на стоки и материали"
                  width={600}
                  height={800}
                  className="w-full h-auto rounded-2xl shadow-2xl"
                />
              </div>
            </div>

            <div className="text-left">
              <h3 className="text-4xl md:text-6xl font-semibold leading-tight tracking-tight mb-8">
                <span className="text-[#bf5af2]">Складови системи</span>
                <br />
                <span className="text-[#1d1d1f] dark:text-white">за ефективно управление на стоки.</span>
              </h3>
              <p className="text-xl md:text-2xl leading-relaxed text-[#1d1d1f] dark:text-[#f5f5f7]">
                Нашата разработка на складови системи ви осигурява интегрирано управление на стоките и материали, със
                специализирани инструменти за отчитане, инвентаризация и доставка. Тези системи са персонализирани за
                вашия бизнес и включват само функциите, които наистина ви трябват.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-[#f5f5f7] dark:bg-[#1d1d1f] py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl md:text-7xl font-semibold text-center mb-20 text-[#1d1d1f] dark:text-white">
            Въпроси? Отговори.
          </h2>

          <div className="space-y-4">
            <details className="group bg-white dark:bg-[#161617] rounded-2xl shadow-sm">
              <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                <span className="text-xl md:text-2xl font-medium text-[#1d1d1f] dark:text-white">
                  Какво е персонализиран софтуер и админ панел?
                </span>
                <ChevronDown className="w-6 h-6 text-[#86868b] transition-transform group-open:rotate-180" />
              </summary>
              <div className="px-6 pb-6 text-lg text-[#1d1d1f] dark:text-[#f5f5f7]">
                Персонализираният софтуер и админ панел са решения, създадени специално за вашия бизнес от нулата. Те
                включват само функциите, които наистина ви трябват, без излишни неща, и са оптимизирани за вашите
                специфични процеси и цели. Разработваме CRM, ERP, складови системи и корпоративни решения.
              </div>
            </details>

            <details className="group bg-white dark:bg-[#161617] rounded-2xl shadow-sm">
              <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                <span className="text-xl md:text-2xl font-medium text-[#1d1d1f] dark:text-white">
                  Колко време отнема разработката на софтуер?
                </span>
                <ChevronDown className="w-6 h-6 text-[#86868b] transition-transform group-open:rotate-180" />
              </summary>
              <div className="px-6 pb-6 text-lg text-[#1d1d1f] dark:text-[#f5f5f7]">
                Работим с бързи срокове без компромис с качеството. В зависимост от сложността на проекта за разработка
                на софтуер или админ панел, можем да реализираме вашето решение за няколко седмици до няколко месеца.
                Винаги предоставяме реалистични срокове още в началото.
              </div>
            </details>

            <details className="group bg-white dark:bg-[#161617] rounded-2xl shadow-sm">
              <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                <span className="text-xl md:text-2xl font-medium text-[#1d1d1f] dark:text-white">
                  Как започвам проект за разработка на софтуер с вас?
                </span>
                <ChevronDown className="w-6 h-6 text-[#86868b] transition-transform group-open:rotate-180" />
              </summary>
              <div className="px-6 pb-6 text-lg text-[#1d1d1f] dark:text-[#f5f5f7]">
                Започването е лесно. Просто се свържете с нас чрез формата за контакт, разкажете ни за вашия бизнес и
                какво искате да постигнете. Ще анализираме вашите нужди за разработка на софтуер или админ панел и ще ви
                предложим най-доброто решение на добра цена.
              </div>
            </details>

            <details className="group bg-white dark:bg-[#161617] rounded-2xl shadow-sm">
              <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                <span className="text-xl md:text-2xl font-medium text-[#1d1d1f] dark:text-white">
                  Какво прави вашата разработка на софтуер различна?
                </span>
                <ChevronDown className="w-6 h-6 text-[#86868b] transition-transform group-open:rotate-180" />
              </summary>
              <div className="px-6 pb-6 text-lg text-[#1d1d1f] dark:text-[#f5f5f7]">
                Ние създаваме софтуер и админ панели без граници и без излишни функции. Всяко решение е изградено от
                нулата специално за вас, на добри цени и с бързи срокове. Получавате точно това, което ви трябва - нищо
                повече, нищо по-малко. Специализираме се в изработка на бизнес софтуер за всяка индустрия.
              </div>
            </details>
          </div>
        </div>
      </section>

      <AppleFooter />
    </main>
  )
}
