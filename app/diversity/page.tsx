import Navigation from "@/components/navigation"
import BulgareFooter from "@/components/apple-footer"
import { DiversityHero } from "@/components/diversity-hero"
import { DiversityCardWithImage } from "@/components/diversity-card-with-image"
import { DiversityColoredCard } from "@/components/diversity-colored-card"
import { WorkforceChart } from "@/components/workforce-chart"
import { ValuePillarCard } from "@/components/value-pillar-card"
import { DiversityNewsCard } from "@/components/diversity-news-card"
import { User, ScanFace, Accessibility, GraduationCap, Globe, Apple } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"

export default function DiversityPage() {
  const valuePillars = [
    {
      icon: <Accessibility className="w-10 h-10" />,
      title: "Достъпност",
      description: "Нашите вградени функции за достъпност са проектирани да работят по начина, по който вие работите.",
      href: "/accessibility",
    },
    {
      icon: <GraduationCap className="w-10 h-10" />,
      title: "Образование",
      description: "Ние даваме възможност на ученици и преподаватели да учат, творят и определят собствения си успех.",
      href: "/education",
    },
    {
      icon: <Globe className="w-10 h-10" />,
      title: "Околна среда",
      description: "Ангажирани сме да сведем нетните си емисии до нула в целия ни въглероден отпечатък до 2030 г.",
      href: "/environment",
    },
    {
      icon: <Apple className="w-10 h-10" />,
      title: "Поверителност",
      description: "Ние проектираме всеки продукт и услуга, за да запазим вашата информация безопасна и сигурна.",
      href: "/privacy",
    },
  ]

  const diversityNews = [
    {
      imageSrc: "/images/diversity-news-accessibility.png",
      type: "ПРЕССЪОБЩЕНИЕ",
      title: "Bulgare представя мощни функции за достъпност, които ще се появят по-късно тази година",
      date: "13 май 2025 г.",
      href: "#",
    },
    {
      imageSrc: "/images/diversity-news-swift-winners.png",
      type: "АКТУАЛИЗАЦИЯ",
      title: "Запознайте се с четирима от тазгодишните победители в Swift Student Challenge",
      date: "8 май 2025 г.",
      href: "#",
    },
    {
      imageSrc: "/images/diversity-news-pride-collection.png",
      type: "АКТУАЛИЗАЦИЯ",
      title: "Bulgare представя колекцията Pride 2025",
      date: "5 май 2025 г.",
      href: "#",
    },
    {
      imageSrc: "/images/diversity-news-karston-tannis.png",
      type: "АКТУАЛИЗАЦИЯ",
      title: "Улавяне на рая: Карсън Танис пресъздава островни вибрации с iPhone 16 Pro Max",
      date: "21 февруари 2025 г.",
      href: "#",
    },
  ]

  return (
    <>
      <Navigation />
      <main className="flex-1">
        <div className="w-full h-[44px] bg-white dark:bg-black flex items-center justify-center text-sm text-gray-600 dark:text-gray-400 border-b border-gray-200 dark:border-gray-800">
          Приобщаване и разнообразие
        </div>
        <DiversityHero
          title="Всички. Заедно."
          subtitle="В Bulgare създаваме култура на сътрудничество, където различни преживявания, произход и гледни точки се събират, за да създадат нещо магическо и смислено. Култура с водеща звезда на достойнство, уважение и възможности за всеки. Защото не всички сме еднакви. И това остава една от най-големите ни силни страни."
        />

        <section className="w-full py-12 md:py-24 lg:py-32 bg-[#f5f5f7] dark:bg-[#1d1d1f]">
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tighter mb-12 text-black dark:text-white">
              Нашето въздействие с един поглед.
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <DiversityColoredCard
                title="Нашите продукти са приобщаващи по дизайн."
                bgColor="bg-[#0071e3]"
                className="col-span-1 md:col-span-2 lg:col-span-1 min-h-[300px]"
              />
              <DiversityCardWithImage
                title="Изграждаме връзки и общност за ветерани."
                imageUrl="/images/diversity-veterans-community.png"
                imageAlt="Ветерани, разговарящи на открито"
                className="min-h-[300px]"
                showPlusButton
              />
              <DiversityCardWithImage
                title="Ние проектираме функции, които правят т��хнологиите достъпни за всеки."
                imageUrl="/images/diversity-accessible-tech.png"
                imageAlt="Хора, използващи достъпни технологии"
                className="min-h-[300px]"
                showPlusButton
              />
              <DiversityColoredCard
                title="Разнообразие и приобщаване"
                bgColor="bg-[#ff6600]"
                icon={<User className="w-10 h-10 text-white" />}
                className="min-h-[300px]"
                showPlusButton
              />
              <DiversityCardWithImage
                title="Ние помагаме за създаването на общност за нашите служители."
                imageUrl="/images/diversity-employee-community.png"
                imageAlt="Група щастливи служители"
                className="min-h-[300px]"
                showPlusButton
              />
              <DiversityColoredCard
                title="Биометрична сигурност"
                bgColor="bg-[#0071e3]"
                icon={<ScanFace className="w-10 h-10 text-white" />}
                className="min-h-[300px]"
                showPlusButton
              />
              <DiversityCardWithImage
                title="Укрепваме пътищата от исторически черни колежи и университети към инженерството."
                imageUrl="/images/diversity-hbcu-engineering.png"
                imageAlt="Студенти, работещи заедно"
                className="min-h-[300px]"
                showPlusButton
              />
              <DiversityColoredCard
                title="Осигуряваме равно заплащане за всеки, навсякъде в Bulgare."
                bgColor="bg-[#ff6600]"
                className="min-h-[300px]"
              />
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-white dark:bg-black">
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tighter mb-12 text-black dark:text-white">
              Работна сила на Bulgare
            </h2>
            <WorkforceChart />
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-[#f5f5f7] dark:bg-[#1d1d1f]">
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tighter mb-12 text-black dark:text-white">
              Нашите ценности водят пътя.
            </h2>
            <Carousel
              opts={{
                align: "start",
              }}
              className="w-full"
            >
              <CarouselContent className="-ml-4">
                {valuePillars.map((pillar, index) => (
                  <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/4">
                    <ValuePillarCard {...pillar} />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-white dark:bg-black">
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tighter mb-12 text-black dark:text-white">
              Повече за приобщаването и разнообразието в Bulgare.
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {diversityNews.map((newsItem, index) => (
                <DiversityNewsCard key={index} {...newsItem} />
              ))}
            </div>
            <div className="flex justify-center mt-12">
              <Button variant="outline" className="rounded-full px-6 py-3 text-lg bg-transparent">
                Покажи повече
              </Button>
            </div>
          </div>
        </section>
      </main>
      <BulgareFooter />
    </>
  )
}
