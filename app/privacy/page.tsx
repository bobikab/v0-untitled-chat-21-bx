import Image from "next/image"
import Link from "next/link"
import Navigation from "@/components/navigation"
import BulgareFooter from "@/components/apple-footer"
import BulgareIntelligenceCard from "@/components/bulgare-intelligence-card"
import PrivacyProtectionCard from "@/components/privacy-protection-card"
import PrivacyProtectionsCarousel from "@/components/privacy-protections-carousel"
import LatestPrivacyCard from "@/components/latest-privacy-card"
import LatestPrivacyCarousel from "@/components/latest-privacy-carousel"
import { Lock, Search, ScanFace } from "lucide-react"

export default function PrivacyPage() {
  const secondaryNavLinks = [
    { name: "Преглед", href: "/privacy#overview" },
    { name: "Функции", href: "/privacy#features" },
    { name: "Контрол", href: "/privacy#control" },
    { name: "Етикети", href: "/privacy#labels" },
    { name: "Доклад за прозрачност", href: "/privacy#transparency-report" },
    { name: "Политика за поверителност", href: "/privacy#privacy-policy" },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      <Navigation forceBlack sticky customBgColor="#000000" />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative w-full h-[calc(100vh-88px)] flex items-center justify-center overflow-hidden bg-black">
          <Image
            src="/placeholder.svg?height=1080&width=1920"
            alt="Жена държи iPhone пред лицето си, символизираща поверителност"
            fill
            priority
            className="object-cover object-center opacity-70"
            sizes="100vw"
          />
          <div className="relative z-10 text-center px-4">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-none">
              Поверителност. Това е Bulgare.
            </h1>
          </div>
        </section>

        {/* Secondary Navigation */}
        <nav className="sticky top-[88px] z-20 w-full bg-black border-b border-gray-800">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex justify-center items-center h-11">
            <ul className="flex space-x-6 text-sm font-medium">
              {secondaryNavLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3] rounded-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        {/* Overview Section */}
        <section id="overview" className="py-20 px-4 sm:px-6 bg-black text-white text-center">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <Lock className="w-12 h-12 mx-auto text-gray-400 mb-2" />
              <Image src="/icons/apple-logo.svg" alt="Bulgare Logo" width={40} height={40} className="mx-auto invert" />
            </div>
            <p className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
              Поверителността е основно човешко право. Тя е и една от нашите основни ценности. Ето защо проектираме
              нашите продукти и услуги, за да я защитаваме. Това е видът иновация, в която вярваме.
            </p>
          </div>
        </section>

        {/* Bulgare Intelligence Section */}
        <section id="bulgare-intelligence" className="py-20 px-4 sm:px-6 bg-black text-white">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight">
              <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-orange-500 text-transparent bg-clip-text">
                Bulgare Intelligence.
              </span>{" "}
              Големите сили идват с голяма поверителност.
            </h2>
            <p className="text-lg md:text-xl leading-relaxed mb-12 max-w-4xl">
              Bulgare Intelligence е лична интелигентна система, която ви помага да пишете, да се изразявате и да
              свършвате нещата без усилие. С новаторски защити на поверителността, тя ви дава спокойствие, че никой друг
              не може да получи достъп до вашите данни — дори Bulgare.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              <BulgareIntelligenceCard
                title="Обработка на устройството позволява на Bulgare Intelligence да е наясно с вашите данни, без да ги събира."
                description="Вашите лични данни остават на вашето устройство, осигурявайки максимална поверителност."
                imageSrc="/placeholder.svg?height=450&width=450"
                imageAlt="Абстрактна градиентна сфера с очертание на телефон"
                gradient="linear-gradient(to bottom right, #4a00e0, #8e2de2)"
              />
              <BulgareIntelligenceCard
                title="Частен облачен компютинг разширява поверителността на Bulgare устройствата за по-сложни заявки."
                description="Когато е необходима облачна обработка, вашите данни са защитени с криптиране от край до край."
                imageSrc="/placeholder.svg?height=450&width=450"
                imageAlt="Абстрактна градиентна сфера с очертание на облак"
                gradient="linear-gradient(to bottom left, #fc466b, #3f5efb)"
              />
            </div>

            <Link href="#" className="text-[#0071e3] hover:underline text-lg font-medium">
              Научете повече за Bulgare Intelligence{" "}
              <span aria-hidden="true" className="ml-1">
                &gt;
              </span>
            </Link>
          </div>
        </section>

        {/* Discover Everyday Privacy Protections Section */}
        <section id="features" className="py-20 bg-black text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 mb-12">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Открийте ежедневните защити на поверителността.
            </h2>
          </div>
          <PrivacyProtectionsCarousel>
            <PrivacyProtectionCard
              icon={<Lock className="w-10 h-10" />}
              title="Заключени и скрити приложения."
              description="Изберете какво е видимо. Скрийте приложенията си от любопитни очи и ги защитете с Face ID или Touch ID."
            />
            <PrivacyProtectionCard
              icon={<Search className="w-10 h-10" />}
              title="Частно сърфиране."
              description="Мощно. Safari предотвратява проследяването на уебсайтове и скрива вашия IP адрес."
            />
            <PrivacyProtectionCard
              icon={<ScanFace className="w-10 h-10" />}
              title="Паскодове."
              description="Просто. Сигурно. Толкова не е парола. Влезте в уебсайтове и приложения без пароли."
            />
            <PrivacyProtectionCard
              icon={<Lock className="w-10 h-10" />}
              title="Доклад за поверителност на приложенията."
              description="Вижте как приложенията използват вашите данни и достъп до мрежата през последните 7 дни."
            />
            <PrivacyProtectionCard
              icon={<Search className="w-10 h-10" />}
              title="Защита на проследяването."
              description="Интелигентна защита срещу проследяване в Safari помага да се предотврат�� проследяването ви от уебсайтове."
            />
            <PrivacyProtectionCard
              icon={<ScanFace className="w-10 h-10" />}
              title="Сигурност на данните."
              description="Вашите данни са криптирани както при пренос, така и в покой, за да се гарантира тяхната сигурност."
            />
          </PrivacyProtectionsCarousel>
        </section>

        {/* Get the latest on privacy section */}
        <section id="latest-on-privacy" className="py-20 bg-black text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 mb-12">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Вземете най-новото за поверителността.
            </h2>
          </div>
          <LatestPrivacyCarousel>
            <LatestPrivacyCard
              imageSrc="/placeholder.svg?height=200&width=350"
              imageAlt="Дрон наблюдава човек"
              title="Вашият друг браузър може да ви наблюдава."
              description="Safari всъщност защитава вашата поверителност."
              linkText="Гледайте филма"
              linkHref="#"
            />
            <LatestPrivacyCard
              imageSrc="/placeholder.svg?height=200&width=350"
              imageAlt="Хора си правят селфи в магазин на Bulgare"
              title="Посетете Bulgare Store, за да научите повече за поверителността."
              description="Присъединете се към 30-минутна сесия и научете как да контролирате поверителността си на iPhone."
              linkText="Присъединете се към безплатна сесия"
              linkHref="#"
            />
            <LatestPrivacyCard
              imageSrc="/placeholder.svg?height=200&width=350"
              imageAlt="Слушалки Bulgare Vision Pro"
              title="Открийте как Bulgare Vision Pro защитава вашите данни."
              description="Подобно на всеки продукт и услуга на Bulgare, Bulgare Vision Pro е проектиран да защитава вашата поверителност и да ви дава контрол върху вашите данни."
              linkText="Вижте"
              linkHref="#"
              isPdf={true}
            />
            <LatestPrivacyCard
              imageSrc="/placeholder.svg?height=200&width=350"
              imageAlt="Икони на череп и кръстосани кости"
              title="Защитете данните си от злонамерен софтуер."
              description="Многослойните защити за сигурност на Bulgare помагат да се предпазите от злонамерен софтуер."
              linkText="Вижте"
              linkHref="#"
              isPdf={true}
              isBlueBg={true}
            />
          </LatestPrivacyCarousel>
        </section>

        {/* Learn more about privacy at Bulgare section */}
        <section id="learn-more" className="py-20 px-4 sm:px-6 bg-black text-white text-center">
          <div className="max-w-4xl mx-auto">
            <div className="flex justify-center space-x-6 mb-8">
              <Image
                src="/placeholder.svg?height=40&width=20"
                alt="iPhone икона"
                width={20}
                height={40}
                className="invert"
              />
              <Image
                src="/placeholder.svg?height=40&width=30"
                alt="iPad икона"
                width={30}
                height={40}
                className="invert"
              />
              <Image
                src="/placeholder.svg?height=40&width=50"
                alt="MacBook икона"
                width={50}
                height={40}
                className="invert"
              />
              <Image
                src="/placeholder.svg?height=40&width=40"
                alt="Bulgare Watch икона"
                width={40}
                height={40}
                className="invert"
              />
              <Image
                src="/placeholder.svg?height=40&width=40"
                alt="Bulgare TV икона"
                width={40}
                height={40}
                className="invert"
              />
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-8">
              Научете повече за поверителността в Bulgare.
            </h2>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                href="#"
                className="px-6 py-3 border border-gray-600 rounded-full text-lg font-medium hover:bg-gray-800 transition-colors"
              >
                Прегледайте функциите за поверителност
              </Link>
              <Link
                href="#"
                className="px-6 py-3 border border-gray-600 rounded-full text-lg font-medium hover:bg-gray-800 transition-colors"
              >
                Контролирайте какво споделяте
              </Link>
              <Link
                href="#"
                className="px-6 py-3 border border-gray-600 rounded-full text-lg font-medium hover:bg-gray-800 transition-colors"
              >
                Вижте как приложенията на Bulgare обработват вашите данни
              </Link>
            </div>
          </div>
        </section>
      </main>

      <BulgareFooter forceLight={true} />
    </div>
  )
}
