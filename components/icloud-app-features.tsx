import Image from "next/image"

export function ICloudAppFeatures() {
  return (
    <section className="w-full bg-white py-16 md:py-24">
      <div className="container px-4 md:px-6">
        <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
          <div className="rounded-3xl bg-gray-100 p-8">
            <div className="space-y-6">
              <Image
                src="/images/design-mode/Screenshot%202025-10-05%20at%2023.52.35.png"
                width={800}
                height={600}
                alt="Admin panel categories management"
                className="w-full rounded-lg object-cover"
              />
              <div className="space-y-2">
                <h3 className="text-lg font-semibold">
                  <span className="font-bold">Админ Панели.</span> Разработваме мощни административни интерфейси за
                  управление на категории, продукти и съдържание с интуитивен дизайн.
                </h3>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-gray-100 p-8">
            <div className="space-y-6">
              <Image
                src="/images/design-mode/Screenshot%202025-11-05%20at%2016.00.06.png"
                width={800}
                height={600}
                alt="Au Nature visit us page"
                className="w-full rounded-lg object-cover"
              />
              <div className="space-y-2">
                <h3 className="text-lg font-semibold">
                  <span className="font-bold">Туристически Сайтове.</span> Създаваме привлекателни уебсайтове за хотели
                  и туристически обекти с информация за локации и удобства.
                </h3>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-gray-100 p-8">
            <div className="space-y-6">
              <Image
                src="/images/design-mode/Screenshot%202025-11-05%20at%2016.00.26.png"
                width={800}
                height={600}
                alt="Location map integration"
                className="w-full rounded-lg object-cover"
              />
              <div className="space-y-2">
                <h3 className="text-lg font-semibold">
                  <span className="font-bold">Карти Интеграция.</span> Интегрираме Google Maps и други картографски
                  услуги за показване на локации и маршрути.
                </h3>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-gray-100 p-8">
            <div className="space-y-6">
              <Image
                src="/images/design-mode/Screenshot%202025-11-05%20at%2015.59.27.png"
                width={800}
                height={600}
                alt="Au Nature homepage"
                className="w-full rounded-lg object-cover"
              />
              <div className="space-y-2">
                <h3 className="text-lg font-semibold">
                  <span className="font-bold">Корпоративни Сайтове.</span> Изграждаме професионални корпоративни
                  уебсайтове с модерен дизайн и ясна структура на информацията.
                </h3>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-gray-100 p-8">
            <div className="space-y-6">
              <Image
                src="/images/design-mode/Screenshot%202025-11-05%20at%2016.01.29.png"
                width={800}
                height={600}
                alt="Farm Academy features section"
                className="w-full rounded-lg object-cover"
              />
              <div className="space-y-2">
                <h3 className="text-lg font-semibold">
                  <span className="font-bold">Образователни Платформи.</span> Разработваме образователни уебсайтове и
                  платформи с интерактивни функции и богато съдържание.
                </h3>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-gray-100 p-8">
            <div className="space-y-6">
              <Image
                src="/images/design-mode/Screenshot%202025-11-05%20at%2015.59.46.png"
                width={800}
                height={600}
                alt="Au Nature about page"
                className="w-full rounded-lg object-cover"
              />
              <div className="space-y-2">
                <h3 className="text-lg font-semibold">
                  <span className="font-bold">За Нас Страници.</span> Създаваме ангажиращи "За Нас" страници с история
                  на компанията, визия и ценности.
                </h3>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-gray-100 p-8">
            <div className="space-y-6">
              <Image
                src="/images/design-mode/Screenshot%202025-10-05%20at%2023.52.21.png"
                width={800}
                height={600}
                alt="Admin panel products management"
                className="w-full rounded-lg object-cover"
              />
              <div className="space-y-2">
                <h3 className="text-lg font-semibold">
                  <span className="font-bold">Управление на Продукти.</span> Изграждаме системи за управление на
                  продуктов каталог с филтри, категории и детайлна информация.
                </h3>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-gray-100 p-8">
            <div className="space-y-6">
              <Image
                src="/images/design-mode/Screenshot%202025-11-05%20at%2016.01.01.png.jpeg"
                width={800}
                height={600}
                alt="Farm Academy footer section"
                className="w-full rounded-lg object-cover"
              />
              <div className="space-y-2">
                <h3 className="text-lg font-semibold">
                  <span className="font-bold">Футъри и Контакти.</span> Разработваме информативни футъри с контактна
                  информация, работно време и социални мрежи.
                </h3>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-gray-100 p-8">
            <div className="space-y-6">
              <Image
                src="/images/design-mode/Screenshot%202025-11-05%20at%2016.01.18.png"
                width={800}
                height={600}
                alt="Product dosage calculator"
                className="w-full rounded-lg object-cover"
              />
              <div className="space-y-2">
                <h3 className="text-lg font-semibold">
                  <span className="font-bold">Интерактивни Калкулатори.</span> Създаваме специализирани калкулатори и
                  инструменти за изчисления, дозировки и конфигурации.
                </h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
