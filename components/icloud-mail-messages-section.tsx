import Image from "next/image"

export function ICloudMailMessagesSection() {
  return (
    <section className="w-full bg-gray-100 py-16 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-black leading-tight">
              Свържете се с клиентите.
              <br />
              От идея
              <br />
              до реализация.
            </h2>
          </div>

          <div className="bg-white rounded-3xl p-8 md:p-12 lg:p-16 shadow-sm">
            <div className="text-center md:text-left mb-8">
              <p className="text-base md:text-lg lg:text-xl leading-relaxed font-semibold">
                <span className="text-black">Изработка на Уеб Сайт</span>
                <span className="text-gray-400">
                  {" "}
                  е нашата основна специалност. Създаваме професионални уебсайтове, които работят безупречно на всички
                  устройства и браузъри. От корпоративни сайтове до лични портфолиа - всеки проект е уникален и
                  оптимизиран за търсачки. Използваме най-новите технологии и следваме най-добрите практики за сигурност
                  и производителност.
                </span>
              </p>
            </div>
            <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden">
              <Image
                src="/images/design-mode/Screenshot%202025-10-05%20at%2023.51.03.png"
                alt="Интерфейс за разработка на уебсайт показващ дизайн процеса и различни устройства"
                fill
                className="object-cover"
              />
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 md:p-12 lg:p-16 shadow-sm">
            <div className="text-center md:text-left mb-8">
              <p className="text-base md:text-lg lg:text-xl leading-relaxed font-semibold">
                <span className="text-black">Комуникация с Клиенти</span>
                <span className="text-gray-400">
                  {" "}
                  поддържаме през целия процес на разработка. От първоначалната консултация до финалното внедряване, ние
                  сме на разположение за въпроси, промени и обратна връзка. Всеки проект включва редовни актуализации,
                  демо версии и детайлна документация за лесно управление на готовия продукт.
                </span>
              </p>
            </div>
            <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden bg-gray-50 flex items-center justify-center">
              <div className="max-w-2xl mx-auto p-8">
                <Image
                  src="/images/design-mode/Screenshot%202025-10-05%20at%2023.33.26.png"
                  alt="Интерфейс за комуникация с клиенти и управление на проекти"
                  width={600}
                  height={300}
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
