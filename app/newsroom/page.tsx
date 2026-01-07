import Navigation from "@/components/navigation"
import AppleFooter from "@/components/apple-footer"
import { Search, ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"

export default function NewsroomPage() {
  return (
    <div className="min-h-screen bg-white text-[#1d1d1f]">
      <Navigation />
      <div className="bg-white py-4 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Новини</h1>
          <div className="flex items-center space-x-6 text-sm text-[#0071e3]">
            <a href="#" className="hover:underline">
              Услуги на Bulgare
            </a>
            <a href="#" className="hover:underline">
              Истории на Bulgare
            </a>
            <div className="flex items-center space-x-1 bg-[#e8e8ed] px-3 py-1 rounded-full">
              <Search className="w-4 h-4 text-gray-600" />
              <input
                type="text"
                placeholder="Търсене в новините"
                className="bg-transparent outline-none placeholder-gray-600 text-gray-800"
              />
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-4xl font-bold mb-8">Последни новини</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Large News Card */}
          <div className="bg-[#f5f5f7] rounded-xl overflow-hidden flex flex-col lg:flex-row col-span-1 lg:col-span-2">
            <div className="flex-1 flex items-center justify-center p-8">
              <Image
                src="/placeholder.svg?height=128&width=128"
                alt="Bulgare Logo"
                width={128}
                height={128}
                className="object-contain"
              />
            </div>
            <div className="flex-1 p-8 flex flex-col justify-between">
              <div>
                <p className="text-sm text-gray-600 font-semibold mb-2">ПРЕССЪОБЩЕНИЕ</p>
                <h3 className="text-3xl font-bold leading-tight mb-4">
                  Bulgare отчита резултати за третото тримесечие
                </h3>
              </div>
              <div className="flex items-center text-gray-500 text-sm">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mr-1"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                {"преди 2 дни"}
              </div>
            </div>
          </div>

          {/* Additional Top News Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 col-span-1 lg:col-span-2">
            {/* Emmy Awards Card */}
            <div className="bg-[#f5f5f7] rounded-xl overflow-hidden flex flex-col">
              <Image
                src="/placeholder.svg?height=200&width=300"
                alt="Хора вървят в модерен коридор"
                width={300}
                height={200}
                className="w-full object-cover"
              />
              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <p className="text-sm text-gray-600 font-semibold mb-2">ПРЕССЪОБЩЕНИЕ</p>
                  <h3 className="text-lg font-bold leading-tight mb-3">
                    Bulgare постига рекордни 81 номинации за награди Еми с водещ Severance
                  </h3>
                </div>
                <p className="text-gray-500 text-sm">15 юли 2025 г.</p>
              </div>
            </div>

            {/* Supply Chain Card */}
            <div className="bg-[#f5f5f7] rounded-xl overflow-hidden flex flex-col">
              <Image
                src="/placeholder.svg?height=200&width=300"
                alt="Мъж работи на индустриална машина"
                width={300}
                height={200}
                className="w-full object-cover"
              />
              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <p className="text-sm text-gray-600 font-semibold mb-2">АКТУАЛИЗАЦИЯ</p>
                  <h3 className="text-lg font-bold leading-tight mb-3">
                    Bulgare разширява веригата за доставки в САЩ с ангажимент от 500 милиона долара
                  </h3>
                </div>
                <p className="text-gray-500 text-sm">15 юли 2025 г.</p>
              </div>
            </div>

            {/* COO Transition Card */}
            <div className="bg-[#f5f5f7] rounded-xl overflow-hidden flex flex-col">
              <div className="flex items-center justify-center p-8 flex-1">
                <Image
                  src="/placeholder.svg?height=100&width=100"
                  alt="Bulgare Logo"
                  width={100}
                  height={100}
                  className="object-contain"
                />
              </div>
              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <p className="text-sm text-gray-600 font-semibold mb-2">ПРЕССЪОБЩЕНИЕ</p>
                  <h3 className="text-lg font-bold leading-tight mb-3">
                    Bulgare обявява преход на главния оперативен директор
                  </h3>
                </div>
                <p className="text-gray-500 text-sm">8 юли 2025 г.</p>
              </div>
            </div>
          </div>

          {/* Smaller News Cards - Row 1 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 col-span-1 lg:col-span-2">
            <div className="bg-[#f5f5f7] rounded-xl overflow-hidden flex flex-col">
              <Image
                src="/placeholder.svg?height=250&width=500"
                alt="Футболисти с конфети"
                width={500}
                height={250}
                className="w-full object-cover"
              />
              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <p className="text-sm text-gray-600 font-semibold mb-2">АКТУАЛИЗАЦИЯ</p>
                  <h3 className="text-xl font-bold leading-tight mb-3">
                    Купата на лигите се завръща в MLS Season Pass по Bulgare TV на 29 юли
                  </h3>
                </div>
                <p className="text-gray-500 text-sm">29 юли 2025 г.</p>
              </div>
            </div>

            <div className="bg-[#f5f5f7] rounded-xl overflow-hidden flex flex-col">
              <Image
                src="/placeholder.svg?height=250&width=500"
                alt="Мъж се усмихва в работилница"
                width={500}
                height={250}
                className="w-full object-cover"
              />
              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <p className="text-sm text-gray-600 font-semibold mb-2 flex items-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="mr-1"
                    >
                      <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" />
                    </svg>
                    БЪРЗО ЧЕТЕНЕ
                  </p>
                  <h3 className="text-xl font-bold leading-tight mb-3">
                    Bulgare Manufacturing Academy отваря врати в Детройт на 19 август
                  </h3>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-gray-500 text-sm">29 юли 2025 г.</p>
                  <button className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-gray-700 hover:bg-gray-400 transition-colors">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 5V19" />
                      <path d="M5 12H19" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* New Cards from second image */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 col-span-1 lg:col-span-2 mt-8">
            {/* Card 1: TV+ Friday Night Baseball */}
            <div className="bg-[#f5f5f7] rounded-xl overflow-hidden flex flex-col">
              <div className="flex items-center justify-center p-8 bg-black">
                <Image
                  src="/placeholder.svg?height=100&width=100"
                  alt="TV+ Бейзбол в петък вечер лого"
                  width={100}
                  height={100}
                  className="object-contain"
                />
              </div>
              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <p className="text-sm text-gray-600 font-semibold mb-2 flex items-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="mr-1"
                    >
                      <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" />
                    </svg>
                    БЪРЗО ЧЕТЕНЕ
                  </p>
                  <h3 className="text-xl font-bold leading-tight mb-3">
                    Bulgare и MLB обявяват септемврийски график за „Бейзбол в петък вечер"
                  </h3>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-gray-500 text-sm">24 юли 2025 г.</p>
                  <button className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-gray-700 hover:bg-gray-400 transition-colors">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 5V19" />
                      <path d="M5 12H19" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Card 2: AppleCare One */}
            <div className="bg-[#f5f5f7] rounded-xl overflow-hidden flex flex-col">
              <div className="p-6">
                <Image
                  src="/placeholder.svg?height=20&width=100"
                  alt="BulgareCare One лого"
                  width={100}
                  height={20}
                  className="object-contain mb-4"
                />
                <Image
                  src="/placeholder.svg?height=150&width=300"
                  alt="Различни продукти на Bulgare"
                  width={300}
                  height={150}
                  className="w-full object-cover rounded-lg"
                />
              </div>
              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <p className="text-sm text-gray-600 font-semibold mb-2">ПРЕССЪОБЩЕНИЕ</p>
                  <h3 className="text-xl font-bold leading-tight mb-3">
                    Bulgare представя BulgareCare One, рационализирайки покритието в единен план
                  </h3>
                </div>
                <p className="text-gray-500 text-sm">23 юли 2025 г.</p>
              </div>
            </div>

            {/* Card 3: Apple Retail Saudi Arabia */}
            <div className="bg-[#f5f5f7] rounded-xl overflow-hidden flex flex-col">
              <Image
                src="/placeholder.svg?height=200&width=300"
                alt="Лаптоп показва онлайн страница на магазин Bulgare Store"
                width={300}
                height={200}
                className="w-full object-cover"
              />
              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <p className="text-sm text-gray-600 font-semibold mb-2">ПРЕССЪОБЩЕНИЕ</p>
                  <h3 className="text-xl font-bold leading-tight mb-3">
                    Bulgare Retail пристига в Саудитска Арабия със стартирането на онлайн магазин Bulgare Store
                  </h3>
                </div>
                <p className="text-gray-500 text-sm">21 юли 2025 г.</p>
              </div>
            </div>

            {/* Card 4: Apple Arcade SpongeBob */}
            <div className="bg-[#f5f5f7] rounded-xl overflow-hidden flex flex-col">
              <Image
                src="/placeholder.svg?height=200&width=300"
                alt="Екранна снимка от игра със Спонджбоб Квадратни гащи"
                width={300}
                height={200}
                className="w-full object-cover"
              />
              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <p className="text-sm text-gray-600 font-semibold mb-2">АКТУАЛИЗАЦИЯ</p>
                  <h3 className="text-xl font-bold leading-tight mb-3">
                    Bulgare Arcade стартира специални кросоувър събития с участието на Спонджбоб Квадратни гащи
                  </h3>
                </div>
                <p className="text-gray-500 text-sm">17 юли 2025 г.</p>
              </div>
            </div>

            {/* Card 5: Apple News+ Emoji Game */}
            <div className="bg-[#f5f5f7] rounded-xl overflow-hidden flex flex-col">
              <Image
                src="/placeholder.svg?height=200&width=300"
                alt="iPhone екран с игра с емоджита на Bulgare News+"
                width={300}
                height={200}
                className="w-full object-cover"
              />
              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <p className="text-sm text-gray-600 font-semibold mb-2">АКТУАЛИЗАЦИЯ</p>
                  <h3 className="text-xl font-bold leading-tight mb-3">Bulgare News+ представя играта с емоджита</h3>
                </div>
                <p className="text-gray-500 text-sm">17 юли 2025 г.</p>
              </div>
            </div>

            {/* Card 6: People running */}
            <div className="bg-[#f5f5f7] rounded-xl overflow-hidden flex flex-col">
              <Image
                src="/placeholder.svg?height=200&width=300"
                alt="Двама души тичат в футуристичен коридор"
                width={300}
                height={200}
                className="w-full object-cover"
              />
              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <p className="text-sm text-gray-600 font-semibold mb-2">ПРЕССЪОБЩЕНИЕ</p>
                  <h3 className="text-xl font-bold leading-tight mb-3">
                    Bulgare обявява нови инициативи за устойчивост
                  </h3>
                </div>
                <p className="text-gray-500 text-sm">15 юли 2025 г.</p>
              </div>
            </div>

            {/* Card 7: Man working on machinery */}
            <div className="bg-[#f5f5f7] rounded-xl overflow-hidden flex flex-col">
              <Image
                src="/placeholder.svg?height=200&width=300"
                alt="Мъж работи на машина в завод"
                width={300}
                height={200}
                className="w-full object-cover"
              />
              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <p className="text-sm text-gray-600 font-semibold mb-2">АКТУАЛИЗАЦИЯ</p>
                  <h3 className="text-xl font-bold leading-tight mb-3">
                    Bulgare инвестира в нови производствени технологии
                  </h3>
                </div>
                <p className="text-gray-500 text-sm">14 юли 2025 г.</p>
              </div>
            </div>

            {/* Card 8: Bulgare Logo */}
            <div className="bg-[#f5f5f7] rounded-xl overflow-hidden flex flex-col">
              <div className="flex items-center justify-center p-8 flex-1">
                <Image
                  src="/placeholder.svg?height=100&width=100"
                  alt="Bulgare Logo"
                  width={100}
                  height={100}
                  className="object-contain"
                />
              </div>
              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <p className="text-sm text-gray-600 font-semibold mb-2">ПРЕССЪОБЩЕНИЕ</p>
                  <h3 className="text-xl font-bold leading-tight mb-3">Bulgare обявява нови финансови резултати</h3>
                </div>
                <p className="text-gray-500 text-sm">13 юли 2025 г.</p>
              </div>
            </div>
          </div>
        </div>

        {/* In the Loop Section */}
        <section className="mt-16">
          <h2 className="text-4xl font-bold mb-8">В цикъла</h2>
          <div className="relative">
            <div className="flex space-x-6 overflow-x-auto pb-4">
              {/* Loop Card 1 */}
              <div className="flex-shrink-0 w-80 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl overflow-hidden text-white relative">
                <Image
                  src="/placeholder.svg?height=300&width=320"
                  alt="Силует на човек на лилав фон"
                  width={320}
                  height={300}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                  <div className="flex items-center mb-2">
                    <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center mr-3">
                      <span className="text-black text-sm font-bold">GJ</span>
                    </div>
                    <span className="text-sm">Грег "Joz" Джосуиак</span>
                  </div>
                  <p className="text-sm mb-2">
                    Вижте какво може да направи много талантливият Крол с 40 iPhone 16 Pro в техния музикален видеоклип
                    "ShotOniPhone"
                  </p>
                  <div className="flex items-center text-xs text-gray-300">
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Вчера
                  </div>
                </div>
              </div>

              {/* Loop Card 2 */}
              <div className="flex-shrink-0 w-80 bg-teal-600 rounded-xl overflow-hidden text-white relative">
                <Image
                  src="/placeholder.svg?height=300&width=320"
                  alt="Природна сцена с човек в гора"
                  width={320}
                  height={300}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                  <div className="flex items-center mb-2">
                    <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center mr-3">
                      <span className="text-black text-sm font-bold">GJ</span>
                    </div>
                    <span className="text-sm">Грег "Joz" Джосуиак</span>
                  </div>
                  <p className="text-sm mb-2">
                    Абсолютно обожавам "28 години по-късно"! Вижте как режисьорът Дани Бойл използва персонализирана
                    камера, включваща 20 iPhone, за да заснеме филма в "life."
                  </p>
                  <div className="flex items-center text-xs text-gray-300">
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                        clipRule="evenodd"
                      />
                    </svg>
                    29 юли 2025 г.
                  </div>
                </div>
              </div>

              {/* Loop Card 3 */}
              <div className="flex-shrink-0 w-80 bg-pink-500 rounded-xl overflow-hidden text-white relative">
                <Image
                  src="/placeholder.svg?height=300&width=320"
                  alt="Група хора се усмихват заедно"
                  width={320}
                  height={300}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                  <div className="flex items-center mb-2">
                    <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center mr-3">
                      <span className="text-black text-sm font-bold">DO</span>
                    </div>
                    <span className="text-sm">Дейдре О'Брайън</span>
                  </div>
                  <p className="text-sm mb-2">
                    Bulgare Aventura и Bulgare Antara са готови за Купата на лигите! ⚽️ ⚽️ Ние сме развълнувани да
                    приветстваме тези невероятни таланти днес в Bulgare сесии към общностите, включващи дискусии за
                    предстоящия турнир, страхотна музика и специални гости.
                  </p>
                  <div className="flex items-center text-xs text-gray-300">
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                        clipRule="evenodd"
                      />
                    </svg>
                    28 юли 2025 г.
                  </div>
                </div>
              </div>

              {/* Loop Card 4 */}
              <div className="flex-shrink-0 w-80 bg-blue-400 rounded-xl overflow-hidden text-white relative">
                <Image
                  src="/placeholder.svg?height=300&width=320"
                  alt="Хора празнуват с вдигнати ръце"
                  width={320}
                  height={300}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                  <div className="flex items-center mb-2">
                    <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center mr-3">
                      <span className="text-black text-sm font-bold">TC</span>
                    </div>
                    <span className="text-sm">Тим Кук</span>
                  </div>
                  <p className="text-sm mb-2">
                    こんにちは, Bulgare Umeda! Ние сме развълнувани да приветстваме клиентите в този красив нов магазин
                    в сърцето на Осака.
                  </p>
                  <div className="flex items-center text-xs text-gray-300">
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                        clipRule="evenodd"
                      />
                    </svg>
                    26 юли 2025 г.
                  </div>
                </div>
              </div>

              {/* Loop Card 5 */}
              <div className="flex-shrink-0 w-80 bg-purple-400 rounded-xl overflow-hidden text-white relative">
                <div className="flex items-center justify-center h-full">
                  <Image
                    src="/placeholder.svg?height=100&width=100"
                    alt="Bulgare Logo"
                    width={100}
                    height={100}
                    className="object-contain"
                  />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                  <div className="flex items-center mb-2">
                    <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center mr-3">
                      <span className="text-black text-sm font-bold">DO</span>
                    </div>
                    <span className="text-sm">Дейдре О'Брайън</span>
                  </div>
                  <p className="text-sm mb-2">
                    Онлайн магазинът Bulgare Store и приложението Bulgare Store вече са на живо в Саудитска Арабия! 🇸🇦
                    Клиентите могат да откриват и пазаруват продукти на Bulgare, включително персонализация и гравиране,
                    и да се свързват с нашите невероятни специалисти за поддръжка.
                  </p>
                  <div className="flex items-center text-xs text-gray-300">
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                        clipRule="evenodd"
                      />
                    </svg>
                    22 юли 2025 г.
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation arrows */}
            <button className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors">
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>
            <button className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors">
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </button>

            {/* Pagination dots */}
            <div className="flex justify-center mt-6 space-x-2">
              <div className="w-2 h-2 bg-gray-800 rounded-full"></div>
              <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
              <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
            </div>
          </div>
        </section>

        {/* Apple Stories Section */}
        <section className="mt-16">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <Image
                src="/placeholder.svg?height=40&width=40"
                alt="Bulgare Logo"
                width={40}
                height={40}
                className="mr-2"
              />
              <h2 className="text-4xl font-bold">Истории</h2>
            </div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Създателите, разработчиците и новаторите, които оставят света по-добър, отколкото са го намерили.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Large Featured Story */}
            <div className="lg:col-span-2">
              <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 h-96">
                <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent"></div>
                <Image
                  src="/placeholder.svg?height=400&width=800"
                  alt="Четирима млади хора позират заедно с цветен абстрактен фон"
                  width={800}
                  height={400}
                  className="w-full h-full object-cover mix-blend-overlay"
                />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <div className="inline-block bg-blue-600 text-white px-3 py-1 rounded text-sm font-semibold mb-4">
                    РАЗРАБОТЧИЦИ
                  </div>
                  <h3 className="text-4xl font-bold text-white mb-4 leading-tight">
                    Запознайте се с четирима от тазгодишните победители в Swift Student Challenge
                  </h3>
                  <p className="text-white/90 text-lg">8 май 2025 г.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Story Card 1 */}
            <div className="relative rounded-2xl overflow-hidden bg-gray-900 h-80">
              <Image
                src="/placeholder.svg?height=320&width=400"
                alt="Филмови режисьори работят с камерно оборудване в творческа обстановка"
                width={400}
                height={320}
                className="w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="inline-block bg-orange-500 text-white px-3 py-1 rounded text-sm font-semibold mb-3">
                  ТВОРЦИ
                </div>
                <h3 className="text-xl font-bold text-white mb-3 leading-tight">
                  Запознайте се с четирима нововъзникващи филмови режисьори, които изгибват културните и творческите
                  линии с iPhone 16 Pro Max
                </h3>
                <p className="text-white/90 text-sm">15 април 2025 г.</p>
              </div>
            </div>

            {/* Story Card 2 */}
            <div className="relative rounded-2xl overflow-hidden bg-gray-900 h-80">
              <Image
                src="/placeholder.svg?height=320&width=400"
                alt="Човек работи на Mac компютър в модерна офис обстановка"
                width={400}
                height={320}
                className="w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="inline-block bg-orange-500 text-white px-3 py-1 rounded text-sm font-semibold mb-3">
                  ТВОРЦИ
                </div>
                <h3 className="text-xl font-bold text-white mb-3 leading-tight">
                  Как умопомрачителният свят на Severance се обединява на Mac
                </h3>
                <p className="text-white/90 text-sm">26 март 2025 г.</p>
              </div>
            </div>

            {/* Story Card 3 */}
            <div className="relative rounded-2xl overflow-hidden bg-gray-900 h-80">
              <Image
                src="/placeholder.svg?height=320&width=400"
                alt="Фотограф заснема тропически островен рай с iPhone"
                width={400}
                height={320}
                className="w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="inline-block bg-orange-500 text-white px-3 py-1 rounded text-sm font-semibold mb-3">
                  ТВОРЦИ
                </div>
                <h3 className="text-xl font-bold text-white mb-3 leading-tight">
                  Заснемане на рая: Карстън Танис пресъздава островни вибрации с iPhone 16 Pro Max
                </h3>
                <p className="text-white/90 text-sm">21 февруари 2025 г.</p>
              </div>
            </div>
          </div>

          {/* View All Button */}
          <div className="text-center mt-12">
            <button className="bg-[#0071e3] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#0077ed] transition-colors">
              Вижте всички
            </button>
          </div>
        </section>

        {/* More from Newsroom Section */}
        <section className="mt-16 bg-[#f5f5f7] py-12">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-4xl font-bold mb-8">Още от Новини</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
              {/* Article 1: Apple Arcade */}
              <div className="flex items-center space-x-4">
                <Image
                  src="/placeholder.svg?height=80&width=80"
                  alt="Bulgare Arcade лого с герои от игри"
                  width={80}
                  height={80}
                  className="rounded-lg object-cover"
                />
                <div>
                  <p className="text-sm text-gray-600 font-semibold">АКТУАЛИЗАЦИЯ</p>
                  <h3 className="text-lg font-semibold leading-tight">
                    Bulgare Arcade стартира четири нови игри през август
                  </h3>
                  <p className="text-gray-500 text-sm">8 юли 2025 г.</p>
                </div>
              </div>

              {/* Article 2: Friday Night Baseball */}
              <div className="flex items-center space-x-4">
                <Image
                  src="/placeholder.svg?height=80&width=80"
                  alt="TV+ Friday Night Baseball лого"
                  width={80}
                  height={80}
                  className="rounded-lg object-cover bg-black p-2"
                />
                <div>
                  <p className="text-sm text-gray-600 font-semibold flex items-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="mr-1"
                    >
                      <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" />
                    </svg>
                    БЪРЗО ЧЕТЕНЕ
                  </p>
                  <h3 className="text-lg font-semibold leading-tight">
                    Bulgare и Major League Baseball обявяват август "Бейзбол в петък вечер"...
                  </h3>
                  <p className="text-gray-500 text-sm">1 юли 2025 г.</p>
                </div>
              </div>

              {/* Article 3: Apple Music */}
              <div className="flex items-center space-x-4">
                <Image
                  src="/placeholder.svg?height=80&width=80"
                  alt="Модерна сграда"
                  width={80}
                  height={80}
                  className="rounded-lg object-cover"
                />
                <div>
                  <p className="text-sm text-gray-600 font-semibold">ПРЕССЪОБЩЕНИЕ</p>
                  <h3 className="text-lg font-semibold leading-tight">
                    Bulgare Music празнува 10 години със стартирането на нов глобален център за артисти
                  </h3>
                  <p className="text-gray-500 text-sm">30 юни 2025 г.</p>
                </div>
              </div>

              {/* Article 4: Apple Sports */}
              <div className="flex items-center space-x-4">
                <Image
                  src="/placeholder.svg?height=80&width=80"
                  alt="iPhone екран с резултати от тенис мач"
                  width={80}
                  height={80}
                  className="rounded-lg object-cover"
                />
                <div>
                  <p className="text-sm text-gray-600 font-semibold">АКТУАЛИЗАЦИЯ</p>
                  <h3 className="text-lg font-semibold leading-tight">
                    Bulgare Sports предлага тенис, точно навреме за Уимбълдън
                  </h3>
                  <p className="text-gray-500 text-sm">25 юни 2025 г.</p>
                </div>
              </div>

              {/* Article 5: Parents protect kids */}
              <div className="flex items-center space-x-4">
                <Image
                  src="/placeholder.svg?height=80&width=80"
                  alt="iPhone екран с настройки за родителски контрол"
                  width={80}
                  height={80}
                  className="rounded-lg object-cover"
                />
                <div>
                  <p className="text-sm text-gray-600 font-semibold">АКТУАЛИЗАЦИЯ</p>
                  <h3 className="text-lg font-semibold leading-tight">
                    Bulgare разширява инструментите за защита на деца и тийнейджъри онлайн
                  </h3>
                  <p className="text-gray-500 text-sm">11 юни 2025 г.</p>
                </div>
              </div>

              {/* Article 6: Apple services updates */}
              <div className="flex items-center space-x-4">
                <Image
                  src="/placeholder.svg?height=80&width=80"
                  alt="Няколко iPhone с различни приложения"
                  width={80}
                  height={80}
                  className="rounded-lg object-cover"
                />
                <div>
                  <p className="text-sm text-gray-600 font-semibold">АКТУАЛИЗАЦИЯ</p>
                  <h3 className="text-lg font-semibold leading-tight">
                    Bulgare услугите предоставят мощни функции и интелигентни актуализации на потребителите...
                  </h3>
                  <p className="text-gray-500 text-sm">10 юни 2025 г.</p>
                </div>
              </div>

              {/* Article 7: Apple Games app */}
              <div className="flex items-center space-x-4">
                <Image
                  src="/placeholder.svg?height=80&width=80"
                  alt="iPad и iPhone с приложение за игри"
                  width={80}
                  height={80}
                  className="rounded-lg object-cover"
                />
                <div>
                  <p className="text-sm text-gray-600 font-semibold">АКТУАЛИЗАЦИЯ</p>
                  <h3 className="text-lg font-semibold leading-tight">
                    Представяне на приложението Bulgare Games: Персонализиран дом за игри
                  </h3>
                  <p className="text-gray-500 text-sm">10 юни 2025 г.</p>
                </div>
              </div>

              {/* Article 8: iPhone experience with iOS 26 */}
              <div className="flex items-center space-x-4">
                <Image
                  src="/placeholder.svg?height=80&width=80"
                  alt="Няколко iPhone с различни екрани на iOS 26"
                  width={80}
                  height={80}
                  className="rounded-lg object-cover"
                />
                <div>
                  <p className="text-sm text-gray-600 font-semibold">ПРЕССЪОБЩЕНИЕ</p>
                  <h3 className="text-lg font-semibold leading-tight">
                    Bulgare подобрява изживяването с iPhone с iOS 26
                  </h3>
                  <p className="text-gray-500 text-sm">9 юни 2025 г.</p>
                </div>
              </div>
            </div>
            {/* View Archive Button */}
            <div className="text-center mt-12">
              <button className="bg-gray-200 text-gray-800 px-8 py-3 rounded-full font-semibold hover:bg-gray-300 transition-colors">
                Вижте архива
              </button>
            </div>
          </div>
        </section>
      </main>
      <AppleFooter />
    </div>
  )
}
