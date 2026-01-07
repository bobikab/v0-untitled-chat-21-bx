"use client"

import { cn } from "@/lib/utils"

import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Leaf, Factory, Sprout, Recycle, Smartphone, Globe, Wrench, Zap } from "lucide-react" // Added Wrench, Zap icons
import Navigation from "@/components/navigation"
import BulgareFooter from "@/components/apple-footer"
import EnvironmentMetricCard from "@/components/environment-metric-card"
import BulgareLogoGreen from "@/components/bulgare-logo-green"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import PartnershipCard from "@/components/partnership-card"
import ProductInnovationCard from "@/components/product-innovation-card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import RecycleBenefitCard from "@/components/recycle-benefit-card" // Added RecycleBenefitCard import
import EnvironmentalNewsCard from "@/components/environmental-news-card" // Added EnvironmentalNewsCard import
import ValueCard from "@/components/value-card" // Added ValueCard import

export default function EnvironmentPage() {
  const pathname = usePathname()
  const [activeSection, setActiveSection] = useState("overview")
  const [isSticky, setIsSticky] = useState(false)

  const sections = [
    { id: "overview", name: "Преглед" },
    { id: "plan", name: "План 2030" },
    { id: "approach", name: "Подход" },
    { id: "progress", name: "Напредък" },
    { id: "recycle", name: "Рециклиране" },
    { id: "news", name: "Новини" }, // Added news section for navigation
    { id: "values", name: "Ценности" }, // Added values section for navigation
  ]

  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY
      setIsSticky(offset > 60) // Adjust based on your navigation height

      // Determine active section based on scroll position
      for (const section of sections) {
        const element = document.getElementById(section.id)
        if (element) {
          const rect = element.getBoundingClientRect()
          // Adjust threshold for better section activation
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section.id)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [sections])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 60, // Adjust for sticky header
        behavior: "smooth",
      })
    }
  }

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Navigation forceWhite />

      {/* Secondary Navigation */}
      <div
        className={cn(
          "sticky top-0 z-40 w-full bg-white border-b border-gray-200 transition-all duration-300",
          isSticky ? "shadow-sm" : "",
        )}
      >
        <div className="container mx-auto px-4 py-3 flex items-center justify-between text-sm md:text-base">
          <h1 className="font-semibold text-lg md:text-xl">Околна среда</h1>
          <nav className="flex space-x-4 md:space-x-6 overflow-x-auto pb-2 -mb-2">
            {" "}
            {/* Added overflow for small screens */}
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => scrollToSection(section.id)}
                className={cn(
                  "font-medium hover:text-blue-600 transition-colors whitespace-nowrap",
                  activeSection === section.id ? "text-blue-600" : "text-gray-700",
                )}
              >
                {section.name}
              </button>
            ))}
            <Link href="#" className="text-green-600 font-semibold flex items-center whitespace-nowrap">
              Доклади за продукти
              <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
            <Button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-full text-sm whitespace-nowrap">
              2025 Доклад (PDF)
            </Button>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section
        id="overview"
        className="relative w-full h-[70vh] bg-white flex items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0 z-0">
          <BulgareLogoGreen className="absolute top-1/4 left-1/4 transform -translate-x-1/2 -translate-y-1/2 opacity-20 text-green-600 w-64 h-auto" />
          <BulgareLogoGreen className="absolute bottom-1/4 right-1/4 transform translate-x-1/2 translate-y-1/2 opacity-20 text-green-600 w-48 h-auto" />
          <BulgareLogoGreen className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-10 text-green-600 w-96 h-auto" />
        </div>
        <div className="relative z-10 text-center max-w-4xl px-4">
          <h2 className="text-5xl md:text-7xl font-bold mb-4 text-gray-900">Bulgare 2030</h2>
          <p className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            План, толкова иновативен, колкото и нашите продукти.
          </p>
          <div className="mt-12 text-lg md:text-xl text-gray-700 max-w-2xl mx-auto">
            <p className="mb-4">
              Ние сме ангажирани да защитаваме планетата. И да проектираме продукти, които обичате. Bulgare 2030 е
              нашият план да направим и двете.
            </p>
            <p className="mb-4">
              Като се фокусираме върху рециклирани и възобновяеми материали, чиста електроенергия и доставка с по-ниски
              въглеродни емисии, работим за намаляване на нашите{" "}
              <span className="underline decoration-green-600 decoration-2">нетни емисии до нула</span> в целия ни
              въглероден отпечатък.
            </p>
            <p>
              Споделяме нашия напредък — и работата, която предстои — за да можете да{" "}
              <span className="underline decoration-green-600 decoration-2">се присъедините към нас</span> в това
              пътуване.
            </p>
          </div>
        </div>
      </section>

      {/* Detailed Approach Section */}
      <section id="approach" className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-gray-900">
            Подробен подход. От дизайн до{" "}
            <span className="underline decoration-green-600 decoration-2">разглобяване</span>.
          </h2>
          <div className="relative flex items-center justify-center w-full h-96">
            {/* Abstract Bulgare logos in background, replacing product images */}
            <BulgareLogoGreen className="absolute top-1/4 left-1/4 transform -translate-x-1/2 -translate-y-1/2 opacity-30 text-green-600 w-32 h-auto rotate-12" />
            <BulgareLogoGreen className="absolute bottom-1/4 right-1/4 transform translate-x-1/2 translate-y-1/2 opacity-30 text-green-600 w-48 h-auto -rotate-12" />
            <div className="relative w-80 h-80 flex items-center justify-center">
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
                <path
                  d="M 50 10 A 40 40 0 1 1 50 90 A 40 40 0 1 1 50 10"
                  fill="none"
                  stroke="#4CAF50"
                  strokeWidth="2"
                  strokeDasharray="2 2"
                />
                <path
                  d="M 50 10 A 40 40 0 0 1 90 50 A 40 40 0 0 1 50 90 A 40 40 0 0 1 10 50 A 40 40 0 0 1 50 10"
                  fill="none"
                  stroke="#4CAF50"
                  strokeWidth="2"
                />
                {/* DESIGN AND SOURCE */}
                <g transform="translate(70 20)">
                  <Leaf className="w-6 h-6 text-green-600" />
                  <text x="0" y="20" textAnchor="middle" fill="#4CAF50" fontSize="5">
                    ПРОЕКТИРАНЕ
                  </text>
                  <text x="0" y="25" textAnchor="middle" fill="#4CAF50" fontSize="5">
                    И ИЗТОЧНИК
                  </text>
                </g>
                {/* MAKE */}
                <g transform="translate(80 50)">
                  <Factory className="w-6 h-6 text-green-600" />
                  <text x="0" y="20" textAnchor="middle" fill="#4CAF50" fontSize="5">
                    ПРОИЗВОДСТВО
                  </text>
                </g>
                {/* USE */}
                <g transform="translate(70 80)">
                  <Sprout className="w-6 h-6 text-green-600" />
                  <text x="0" y="20" textAnchor="middle" fill="#4CAF50" fontSize="5">
                    ИЗПОЛЗВАНЕ
                  </text>
                </g>
                {/* RECOVER */}
                <g transform="translate(20 50)">
                  <Recycle className="w-6 h-6 text-green-600" />
                  <text x="0" y="20" textAnchor="middle" fill="#4CAF50" fontSize="5">
                    ВЪЗСТАНОВЯВАНЕ
                  </text>
                </g>
              </svg>
              <p className="absolute text-lg font-semibold text-gray-900 max-w-[150px] text-center">
                Проектираме нашите продукти с рециклирани и възобновяеми материали.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our progress by the numbers section */}
      <section id="progress" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-gray-900">
            Нашият <span className="underline decoration-green-600 decoration-2">напредък</span> по числа.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <EnvironmentMetricCard
              icon={Leaf}
              title="Разширихме нашата гама от въглеродно неутрални продукти"
              description="за да включим Bulgare Watch Series 10 и Mac mini."
            />
            <EnvironmentMetricCard
              icon={Factory}
              title="Над 60% намаление на емисиите на CO₂e"
              description="в целия ни въглероден отпечатък от 2015 г."
            />
            <EnvironmentMetricCard
              icon={Sprout}
              title="21.8 милиона метрични тона емисии на CO₂e избегнати"
              description="чрез нашата програма за чиста енергия на доставчици през 2024 г."
            />
            <EnvironmentMetricCard
              icon={Recycle}
              title="24% от материалите, изпратени в нашите продукти"
              description="са дошли от рециклирани или възобновяеми източници през 2024 г."
            />
            <EnvironmentMetricCard
              icon={Smartphone}
              title="15.9 милиона устройства и аксесоари изпратени"
              description="на нови собственици за повторна употреба през 2024 г."
            />
            <EnvironmentMetricCard
              icon={Globe}
              title="50% или повече от въглеродно неутралните Mac mini и Bulgare Watch продукти"
              description="ще бъдат изпратени с помощта на методи с по-ниски въглеродни емисии."
            />
          </div>
        </div>
      </section>

      {/* Recycle Your Devices Banner Section */}
      <section id="recycle" className="py-20 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="relative bg-white rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between overflow-hidden shadow-lg">
            <div className="md:w-1/3 flex justify-center mb-6 md:mb-0">
              <img
                src="/images/recycle-banner-left.png"
                alt="Smartphone with stickers"
                className="w-full h-auto max-w-xs md:max-w-none"
              />
            </div>
            <div className="text-center md:text-left md:w-1/3 z-10">
              <div className="flex justify-center md:justify-start mb-4">
                <Recycle className="w-16 h-16 text-green-600" />
              </div>
              <h3 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 leading-tight">
                <span className="underline decoration-green-600 decoration-2">Рециклирайте</span> вашите устройства,
                аксесоари и още.
              </h3>
              <p className="text-lg md:text-xl text-gray-700 mb-6">Безплатно е и сигурно.</p>
              <Link
                href="#"
                className="text-blue-600 hover:underline text-lg font-semibold flex items-center justify-center md:justify-start"
              >
                Научете повече за рециклирането
                <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
            <div className="md:w-1/3 flex justify-center mt-6 md:mt-0">
              <img
                src="/images/recycle-banner-right.png"
                alt="Robotic arm or machinery"
                className="w-full h-auto max-w-xs md:max-w-none"
              />
            </div>
          </div>
          {/* Recycle Benefit Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <RecycleBenefitCard icon={Wrench} title="Удобство" description="Лесен и достъпен начин за рециклиране." />
            <RecycleBenefitCard icon={Zap} title="Ефективност" description="Процес, който щади ресурсите." />
            <RecycleBenefitCard
              icon={Sprout}
              title="Въздействие"
              description="Помага за опазването на нашата планета."
            />
          </div>
        </div>
      </section>

      {/* Partnerships Section (from previous turn) */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
            Партньорства, които правят{" "}
            <span className="underline decoration-green-600 decoration-2">свят от добро</span>.
          </h2>
          <p className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto">
            Да постъпваме правилно спрямо планетата означава да постъпваме правилно и спрямо хората, които живеят на нея
            — особено тези, най-засегнати от екологични рискове. Затова подкрепяме партньори и общности по целия свят.
            Защото можем да постигнем повече заедно, отколкото сами.
          </p>
        </div>
      </section>

      {/* Carbon Removal Carousel Section (from previous turn) */}
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="sr-only">Отстраняване на въглерод. В нашата природа е.</h2>
          <Carousel
            opts={{
              align: "start",
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              <CarouselItem className="pl-4 md:basis-1/2 lg:basis-1/3">
                <PartnershipCard
                  imageSrc="/images/carbon-removal.jpeg"
                  title="Отстраняване на въглерод."
                  description="В нашата природа е."
                />
              </CarouselItem>
              <CarouselItem className="pl-4 md:basis-1/2 lg:basis-1/3">
                <PartnershipCard
                  imageSrc="/placeholder.svg?height=400&width=600"
                  title="Местни решения"
                  description="Подкрепа за екосистеми по света."
                />
              </CarouselItem>
              <CarouselItem className="pl-4 md:basis-1/2 lg:basis-1/3">
                <PartnershipCard
                  imageSrc="/placeholder.svg?height=400&width=600"
                  title="Възстановяване на гори"
                  description="Инвестираме в естествени решения."
                />
              </CarouselItem>
              <CarouselItem className="pl-4 md:basis-1/2 lg:basis-1/3">
                <PartnershipCard
                  imageSrc="/placeholder.svg?height=400&width=600"
                  title="Общностна ангажираност"
                  description="Партньорство за по-добро бъдеще."
                />
              </CarouselItem>
            </CarouselContent>
            <div className="hidden md:block">
              <CarouselPrevious />
              <CarouselNext />
            </div>
          </Carousel>
        </div>
      </section>

      {/* The proof is in our products section (from previous turn) */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
            <span className="underline decoration-green-600 decoration-2">Доказателството</span> е в нашите продукти.
          </h2>
          <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto mb-12">
            Същото иновативно мислене, което влагаме в създаването на продуктите, които обичате, влагаме и в нашите
            екологични инициативи. И докато проектираме издръжливи продукти, използваме и по-интелигентна химия, за да
            сме сигурни, че са по-безопасни за всеки, който ги сглобява, използва и рециклира.
          </p>
          <div className="flex justify-end mb-8">
            <Link href="#" className="text-blue-600 hover:underline flex items-center font-semibold">
              Вижте всички продуктови иновации
              <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
          <Tabs defaultValue="mac" className="w-full flex flex-col items-center">
            <TabsList className="mb-8 bg-gray-200 rounded-full p-1 inline-flex space-x-2">
              <TabsTrigger
                value="mac"
                className="px-6 py-2 rounded-full data-[state=active]:bg-gray-900 data-[state=active]:text-white data-[state=active]:shadow transition-colors"
              >
                Mac
              </TabsTrigger>
              <TabsTrigger
                value="watch"
                className="px-6 py-2 rounded-full data-[state=active]:bg-gray-900 data-[state=active]:text-white data-[state=active]:shadow transition-colors"
              >
                Watch
              </TabsTrigger>
              <TabsTrigger
                value="iphone"
                className="px-6 py-2 rounded-full data-[state=active]:bg-gray-900 data-[state=active]:text-white data-[state=active]:shadow transition-colors"
              >
                iPhone
              </TabsTrigger>
            </TabsList>
            <TabsContent value="mac" className="w-full">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <ProductInnovationCard
                  imageSrc="/images/mac-mini-carbon-neutral.png"
                  title="Mac mini: Голяма стъпка към 2030 г."
                  description="100% ВЪЗОБНОВЯЕМА"
                  hasPlusIcon={false} // Specific card has different layout
                />
                <ProductInnovationCard
                  imageSrc="/images/enclosure-remade.png"
                  title="Корпус: Създаден, за да бъде преработван."
                  description="В нашите Mac корпуси използваме 100% рециклиран алуминий — материал, който може да бъде рециклиран многократно, без да се жертва качеството."
                />
                <ProductInnovationCard
                  imageSrc="/images/shipping-lower-carbon.png"
                  title="Доставка: Преминаване към доставка с по-ниски въглеродни емисии."
                  description="Нашата цел е да изпращаме 100% от нашите продукти без използване на въздушен транспорт."
                />
              </div>
            </TabsContent>
            <TabsContent value="watch" className="w-full">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <ProductInnovationCard
                  imageSrc="/placeholder.svg?height=400&width=600"
                  title="Bulgare Watch: Устойчивост на китката."
                  description="Използваме иновативни материали за намаляване на въздействието върху околната среда."
                />
                <ProductInnovationCard
                  imageSrc="/placeholder.svg?height=400&width=600"
                  title="Каишки: Отпадъци в съкровища."
                  description="Каишките ни са изработени от 100% рециклирани материали."
                />
                <ProductInnovationCard
                  imageSrc="/placeholder.svg?height=400&width=600"
                  title="Опаковка: Минимизиран отпечатък."
                  description="Намаляваме размера на опаковките и използваме рециклирани влакна."
                />
              </div>
            </TabsContent>
            <TabsContent value="iphone" className="w-full">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <ProductInnovationCard
                  imageSrc="/placeholder.svg?height=400&width=600"
                  title="iPhone: Изграден с мисъл за бъдещето."
                  description="Повече рециклирани материали от всякога."
                />
                <ProductInnovationCard
                  imageSrc="/placeholder.svg?height=400&width=600"
                  title="Батерии: По-чист кобалт."
                  description="Първи по рода си 100% рециклиран кобалт в батериите на iPhone."
                />
                <ProductInnovationCard
                  imageSrc="/placeholder.svg?height=400&width=600"
                  title="Аксесоари: Рециклирана пластмаса."
                  description="Аксесоарите за iPhone съдържат рециклирани пластмаси."
                />
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* More from Bulgare on the environment section */}
      <section id="news" className="py-20 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-gray-900 text-center">
            Още от Bulgare за околната среда.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <EnvironmentalNewsCard
              imageSrc="/images/news-image-1.png"
              type="АКТУАЛИЗАЦИЯ"
              title="Bulgare разширява веригата си за доставки в САЩ с ангажимент от 500 милиона долара"
              date="15 юли 2025"
              href="#"
            />
            <EnvironmentalNewsCard
              imageSrc="/images/news-image-2.png"
              type="АКТУАЛИЗАЦИЯ"
              title="Bulgare надмина 60 процента намаление на глобалните емисии на парникови газове"
              date="16 април 2025"
              href="#"
            />
            <EnvironmentalNewsCard
              imageSrc="/images/news-image-3.png"
              type="ПРЕССЪОБЩЕНИЕ"
              title="Bulgare Miami Worldcenter отваря врати в петък, 24 януари, в центъра на Маями"
              date="22 януари 2025"
              href="#"
            />
            <EnvironmentalNewsCard
              imageSrc="/images/news-image-4.png"
              type="АКТУАЛИЗАЦИЯ"
              title="Bulgare празнува националните паркове на Америка"
              date="19 август 2024"
              href="#"
            />
          </div>
          <div className="text-center mt-12">
            <Button
              variant="outline"
              className="rounded-full px-8 py-3 text-lg font-semibold border-gray-300 bg-transparent"
            >
              Покажи повече
            </Button>
          </div>
        </div>
      </section>

      {/* Our values lead the way section */}
      <section id="values" className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-gray-900">Нашите ценности водят пътя.</h2>
          <Carousel
            opts={{
              align: "start",
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              <CarouselItem className="pl-4 md:basis-1/2 lg:basis-1/3">
                <ValueCard
                  title="Иновации във веригата за доставки"
                  description="Приоритизираме осигуряването на безопасни, уважителни и подкрепящи работни места за всички."
                  href="#"
                />
              </CarouselItem>
              <CarouselItem className="pl-4 md:basis-1/2 lg:basis-1/3">
                <ValueCard
                  title="Инициатива за расово равенство и справедливост"
                  description="Адресираме системния расизъм чрез разширяване на възможностите за цветнокожите общности в световен мащаб."
                  href="#"
                />
              </CarouselItem>
              <CarouselItem className="pl-4 md:basis-1/2 lg:basis-1/3">
                <ValueCard
                  title="Поверителност"
                  description="Ние проектираме всеки продукт и услуга така, че да бъде безопасна и сигурна."
                  href="#"
                />
              </CarouselItem>
              <CarouselItem className="pl-4 md:basis-1/2 lg:basis-1/3">
                <ValueCard
                  title="Достъпност"
                  description="Създаваме продукти и услуги, които са достъпни за всички, независимо от техните способности."
                  href="#"
                />
              </CarouselItem>
            </CarouselContent>
            <div className="hidden md:block">
              <CarouselPrevious />
              <CarouselNext />
            </div>
          </Carousel>
        </div>
      </section>

      <BulgareFooter />
    </div>
  )
}
