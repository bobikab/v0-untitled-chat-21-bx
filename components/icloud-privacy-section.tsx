import Image from "next/image"

export function ICloudPrivacySection() {
  return (
    <section className="relative py-20 px-4 bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-orange-400/30 rounded-full blur-3xl"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-red-400/30 rounded-full blur-2xl"></div>
        <div className="absolute bottom-40 left-1/4 w-40 h-40 bg-green-400/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-1/3 w-28 h-28 bg-purple-400/25 rounded-full blur-2xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-cyan-400/15 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
            Повече качество.
            <br />
            Повече функционалност.
            <br />
            Повече успех.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Landing Pages */}
          <div className="backdrop-blur-xl bg-white/15 rounded-3xl p-8 border border-white/20">
            <div className="flex flex-col items-center text-center">
              <div className="mb-6">
                <Image
                  src="/images/design-mode/Screenshot%202025-10-05%20at%2023.50.31.png"
                  alt="Лендинг страници дизайн"
                  width={120}
                  height={120}
                  className="rounded-2xl"
                />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Лендинг Страници</h3>
              <p className="text-white/90 leading-relaxed mb-6">
                създаваме високо конвертиращи лендинг страници, оптимизирани за търсачки и фокусирани върху постигането
                на вашите бизнес цели. Всяка страница е проектирана да привлича и задържа посетителите, превръщайки ги в
                клиенти.*
              </p>
              <a href="#" className="text-white/80 hover:text-white underline">
                Вижте примери от нашите лендинг страници →
              </a>
            </div>
          </div>

          {/* Web-based Software */}
          <div className="backdrop-blur-xl bg-white/15 rounded-3xl p-8 border border-white/20">
            <div className="flex flex-col items-center text-center">
              <div className="mb-6 bg-white rounded-2xl p-4 shadow-lg">
                <div className="flex items-center gap-2 text-gray-700">
                  <span className="text-2xl">⚡</span>
                  <span className="font-medium">custom-software.bg</span>
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Уеб Базиран Софтуер</h3>
              <p className="text-white/90 leading-relaxed">
                разработваме персонализирани уеб приложения и SaaS решения, които автоматизират бизнес процесите и
                повишават ефективността на вашата организация. От CRM системи до специализирани инструменти за
                управление на данни - всичко е разработено с фокус върху сигурността, скоростта и лесната употреба.*
              </p>
            </div>
          </div>
        </div>

        <div className="backdrop-blur-xl bg-white/15 rounded-3xl p-8 border border-white/20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="flex justify-center">
              <Image
                src="/images/homekit-devices.png"
                alt="Персонализирани уеб решения на различни устройства"
                width={400}
                height={300}
                className="rounded-2xl"
              />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white mb-4">Персонализирани Решения</h3>
              <p className="text-white/90 leading-relaxed mb-6">
                създаваме уникални уеб решения, адаптирани специално за нуждите на вашия бизнес. От интеграции с външни
                API до сложни системи за управление на данни - всичко е разработено с фокус върху сигурността, скоростта
                и лесната употреба.*
              </p>
              <a href="#" className="text-white/80 hover:text-white underline">
                Вижте нашите персонализирани проекти →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
