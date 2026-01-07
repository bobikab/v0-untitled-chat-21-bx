import Image from "next/image"

export default function IpadAirPrivacySection() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-50">
      <div className="container px-4 md:px-6 text-center">
        <div className="relative w-full max-w-3xl mx-auto bg-white rounded-3xl shadow-lg overflow-hidden p-8 mb-12 flex items-center justify-center flex-col md:flex-row text-left">
          <div className="flex-shrink-0 mb-4 md:mb-0 md:mr-8">
            <Image
              src="/images/category-management.png"
              width={64}
              height={64}
              alt="Икона за управление на категории"
              className="w-16 h-16 object-contain"
            />
          </div>
          <div>
            <p className="text-lg text-gray-700">
              Управление на всички аспекти на бизнеса <span className="font-bold">на едно място</span>. Интегрирана
              система с пълен контрол над продукти, поръчки, производство и логистика.{" "}
              <span className="font-bold">Сигурност и надеждност</span> в сърцето на платформата. Всичко е разработено с
              код по поръчка, без облачни сервиси.
            </p>
          </div>
        </div>

        <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl mb-12">
          Логистика и складови операции.
          <br />
          Всичко под контрол.
        </h2>
        <div className="relative w-full max-w-6xl mx-auto bg-white rounded-3xl shadow-lg overflow-hidden p-8">
          <Image
            src="/images/order-management.png"
            width={900}
            height={600}
            alt="Управление на поръчки и логистични операции"
            className="w-full h-auto object-contain rounded-lg"
          />
        </div>
      </div>
    </section>
  )
}
