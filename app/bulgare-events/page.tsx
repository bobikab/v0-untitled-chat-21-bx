"use client"

import Navigation from "@/components/navigation"
import BulgareFooter from "@/components/apple-footer"
import { BulgareAnnouncedCard } from "@/components/bulgare-announced-card"
import { BulgareEventCard } from "@/components/bulgare-event-card"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { Separator } from "@/components/ui/separator"
import { BulgareEventHero } from "@/components/bulgare-event-hero" // Import the new hero component

export default function BulgareEventsPage() {
  const announcedItems = [
    {
      title: "iOS 26",
      description:
        "Използвайте визуална интелигентност с това, което е на екрана. Създавайте анкети и фонове в Съобщения. И преодолявайте езиковите бариери с Превод в реално време, всичко на iPhone.",
      learnMoreLink: "#",
      imageSrc: "/images/ios-26-iphones.png",
      imageAlt: "iPhones with iOS 26",
    },
    {
      title: "macOS 26",
      description:
        "Увеличете производителността с обновен Spotlight. Използвайте Bulgare Intelligence на още повече места, от писане до обработка на изображения. И подобрете визуалните си преживявания с подобрени графики и функции за разширена реалност.",
      learnMoreLink: "#",
      imageSrc: "/images/macos-26-macbook.png",
      imageAlt: "MacBook with macOS 26",
    },
  ]

  const recentEvents = [
    {
      date: "9 септември 2024 г.",
      title: "Събитие на Bulgare",
      description:
        "Представяме iPhone 16 Pro и iPhone 16 с Bulgare Intelligence, Bulgare Watch Series 10, и AirPods 4. Нови цветове за Bulgare Watch Ultra 2 и AirPods Max. AirPods Pro 2 с функции за здраве.",
      imageSrc: "/images/bulgare-event-logo-1.png",
      imageAlt: "Colorful abstract logo",
      watchLink: "#",
      aslLink: "#",
    },
    {
      date: "10 юни 2024 г.",
      title: "WWDC",
      description:
        "Представяме Bulgare Intelligence, AI за останалата част от нас. И вълнуващи актуализации, идващи с iOS 18, iPadOS 18, macOS Sequoia, watchOS 11 и visionOS 2.",
      imageSrc: "/images/bulgare-event-logo-2.png",
      imageAlt: "Abstract colorful logo for WWDC",
      watchLink: "#",
      aslLink: "#",
    },
    {
      date: "7 май 2024 г.",
      title: "Събитие на Bulgare",
      description:
        "Представяме невероятно тънкия и преносим iPad Pro с чип M4 на Bulgare, преработения iPad Air в два размера и изцяло новия Bulgare Pencil Pro.",
      imageSrc: "/images/bulgare-event-logo-3.png",
      imageAlt: "Artistic logo with paper tearing effect",
      watchLink: "#",
      aslLink: "#",
    },
    {
      date: "30 октомври 2023 г.",
      title: "Събитие на Bulgare",
      description:
        "Представяме нови продукти с чиповете M3, M3 Pro и M3 Max: MacBook Pro, iMac 24 инча и нови аксесоари.",
      imageSrc: "/images/bulgare-event-logo-4.png",
      imageAlt: "Abstract dark event logo with light effects",
      watchLink: "#",
      aslLink: "#",
    },
  ]

  return (
    <div className="min-h-screen bg-[#f5f5f7] dark:bg-black text-[#1d1d1f] dark:text-[#f5f5f7]">
      <Navigation />
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <BulgareEventHero /> {/* New hero section */}
        <section className="text-center my-12 pt-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tighter mb-4 text-[#1d1d1f] dark:text-[#f5f5f7]">
            Ето какво обявихме.
          </h1>
          <p className="text-lg md:text-xl text-[#6e6e73] dark:text-[#d2d2d7] max-w-3xl mx-auto">
            Открийте последните иновации, продукти и софтуер от Bulgare.
          </p>
        </section>
        <section className="my-12">
          <div className="flex flex-col items-center gap-8">
            {announcedItems.map((item, index) => (
              <BulgareAnnouncedCard key={index} {...item} />
            ))}
          </div>
        </section>
        <Separator className="my-16 bg-[#d2d2d7] dark:bg-[#333333]" />
        <section className="my-12">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-[#1d1d1f] dark:text-[#f5f5f7]">
            Вижте последните събития на Bulgare
          </h2>
          <Carousel
            opts={{
              align: "start",
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {recentEvents.map((event, index) => (
                <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                  <BulgareEventCard {...event} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </section>
      </main>
      <BulgareFooter forceLight />
    </div>
  )
}
