import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"

export function ICloudFeaturesSection() {
  return (
    <section className="w-full bg-gradient-to-b from-white/50 to-gray-100 py-16 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        {/* Top Description Text */}
        <p className="max-w-3xl mx-auto text-center text-base md:text-lg leading-relaxed mb-12 font-semibold">
          <span className="text-black">Уеб Дизайн</span>
          <span className="text-gray-400">
            {" "}
            създаваме професионални и модерни уеб сайтове, които отразяват вашия бранд и привличат клиенти. Нашият екип
            от дизайнери и разработчици работи с най-новите технологии за да доставим високо качествени решения, които
            са оптимизирани за всички устройства и браузъри.
          </span>
        </p>

        {/* Feature Cards Container */}
        <div className="grid gap-8 md:grid-cols-2 max-w-6xl mx-auto">
          {/* Web Design Services Card */}
          <Card className="bg-white rounded-3xl p-8 flex flex-col border-white">
            <CardContent className="p-0">
              {/* Responsive Web Design */}
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Респонсивен Уеб Дизайн</h3>
              <p className="text-gray-400 mb-6 font-semibold text-sm md:text-base">
                създаваме уеб сайтове, които изглеждат перфектно на всички устройства - от мобилни телефони до настолни
                компютри. Всеки дизайн е оптимизиран за потребителското изживяване и се адаптира автоматично към размера
                на екрана.
              </p>
              {/* UX/UI Design */}
              <h3 className="text-2xl font-bold text-gray-900 mb-4">UX/UI Дизайн</h3>
              <p className="text-gray-400 mb-6 font-semibold text-sm md:text-base">
                разработваме интуитивни потребителски интерфейси, които са лесни за използване и навигация. Фокусираме
                се върху потребителското изживяване, за да гарантираме, че посетителите на вашия сайт ще намерят това,
                което търсят бързо и лесно.
              </p>
              <div className="grid grid-cols-3 gap-2">
                <Image
                  src="/images/design-mode/Screenshot%202025-10-05%20at%2023.33.26.png"
                  alt="Responsive design 1"
                  width={100}
                  height={100}
                  className="rounded-lg object-cover w-full h-full"
                />
                <Image
                  src="/images/design-mode/Screenshot%202025-10-05%20at%2023.50.31.png"
                  alt="Responsive design 2"
                  width={100}
                  height={100}
                  className="rounded-lg object-cover w-full h-full"
                />
                <Image
                  src="/images/design-mode/Screenshot%202025-10-05%20at%2023.47.43.png"
                  alt="Responsive design 3"
                  width={100}
                  height={100}
                  className="rounded-lg object-cover w-full h-full"
                />
                <Image
                  src="/images/design-mode/Screenshot%202025-10-05%20at%2023.51.25.png"
                  alt="Responsive design 4"
                  width={100}
                  height={100}
                  className="rounded-lg object-cover w-full h-full"
                />
                <Image
                  src="/images/design-mode/Screenshot%202025-10-05%20at%2023.48.51.png"
                  alt="Responsive design 5"
                  width={100}
                  height={100}
                  className="rounded-lg object-cover w-full h-full"
                />
                <Image
                  src="/images/design-mode/Screenshot%202025-10-05%20at%2023.34.07.png"
                  alt="Responsive design 6"
                  width={100}
                  height={100}
                  className="rounded-lg object-cover w-full h-full"
                />
              </div>
            </CardContent>
          </Card>

          {/* E-commerce Development Card */}
          <Card className="bg-white rounded-3xl p-8 flex flex-col border-white">
            <CardContent className="p-0">
              {/* E-commerce Development */}
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Електронни Магазини</h3>
              <p className="text-gray-400 mb-6 font-semibold text-sm md:text-base">
                разработваме пълнофункционални онлайн магазини с интегрирани платежни системи, управление на продукти и
                поръчки. Всеки е-магазин е оптимизиран за конверсии и предлага безопасно пазаруване за вашите клиенти.
              </p>
              <div className="relative w-full h-[300px] md:h-[400px] lg:h-[500px]">
                <Image
                  src="/images/design-mode/Screenshot%202025-10-05%20at%2023.52.21.png"
                  alt="E-commerce Development interface"
                  layout="fill"
                  objectFit="contain"
                  priority
                />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white rounded-3xl p-8 flex flex-col border-white">
            <CardContent className="p-0">
              {/* Front-end Development */}
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Front-end Разработка</h3>
              <p className="text-gray-400 mb-6 font-semibold text-sm md:text-base">
                създаваме интерактивни и динамични потребителски интерфейси, използвайки най-новите технологии като
                React, Vue.js и Angular. Всеки проект е оптимизиран за скорост и производителност.
              </p>
              {/* Back-end Development */}
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Back-end Разработка</h3>
              <p className="text-gray-400 mb-6 font-semibold text-sm md:text-base">
                разработваме стабилни и сигурни сървърни решения, които поддържат вашите уеб приложения. Използваме
                модерни технологии и бази данни за да гарантираме надеждност и мащабируемост.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <Image
                  src="/images/design-mode/Screenshot%202025-11-05%20at%2015.59.27.png"
                  alt="Front-end Development"
                  width={120}
                  height={150}
                  className="rounded-lg object-cover w-full h-full"
                />
                <Image
                  src="/images/design-mode/Screenshot%202025-10-05%20at%2023.52.35.png"
                  alt="Back-end Development"
                  width={120}
                  height={150}
                  className="rounded-lg object-cover w-full h-full"
                />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white rounded-3xl p-8 flex flex-col border-white">
            <CardContent className="p-0">
              {/* Web Portals */}
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Уеб Портали</h3>
              <p className="text-gray-400 mb-6 font-semibold text-sm md:text-base">
                създаваме сложни уеб портали за управление на данни, потребители и бизнес процеси. Всеки портал е
                персонализиран според нуждите на вашия бизнес и включва модули за автентикация, отчети и администрация.
              </p>
              <div className="relative w-full h-[300px] md:h-[400px] lg:h-[500px]">
                <Image
                  src="/images/design-mode/Screenshot%202025-11-05%20at%2016.01.18.png"
                  alt="Web Portals interface"
                  layout="fill"
                  objectFit="contain"
                  priority
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
