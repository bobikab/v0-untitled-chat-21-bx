"use client"

import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { Card, CardContent } from "@/components/ui/card"
import { Zap, Shield, RefreshCw, TrendingUp, Users, PlusIcon } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function IpadAirWhyBuySection() {
  const features = [
    {
      icon: <Zap className="h-8 w-8 text-gray-800" />,
      title: "Максимална производителност.",
      description: "Система без облачни сервиси. Всичко работи локално за максимална скорост и надежност.",
    },
    {
      icon: <Shield className="h-8 w-8 text-gray-800" />,
      title: "Пълна сигурност на данните.",
      description: "Всички данни са под твой контрол. Няма зависимост от външни доставчици.",
    },
    {
      icon: <RefreshCw className="h-8 w-8 text-gray-800" />,
      title: "Персонализирани решения.",
      description: "Системата е разработена специално за твоя бизнес. Без излишни функции.",
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-gray-800" />,
      title: "Растене без ограничения.",
      description: "Мащабируемост от малко предприятие до голяма корпорация със същата платформа.",
    },
    {
      icon: <Users className="h-8 w-8 text-gray-800" />,
      title: "Поддръжка и консултация.",
      description: "Директна поддръжка с експерти който разбират твоя бизнес модел.",
    },
  ]

  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-50">
      <div className="container px-4 md:px-6">
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
            Защо да избереш нашата система.
          </h2>
          <Link href="/tell-us-bussiness" className="text-blue-600 hover:underline text-lg font-semibold">
            Започни сега
          </Link>
        </div>
        <Carousel
          opts={{
            align: "start",
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {features.map((feature, index) => (
              <CarouselItem key={index} className="pl-4 basis-full sm:basis-1/2 lg:basis-1/3 xl:basis-1/5">
                <Card className="h-full flex flex-col justify-between p-6 rounded-xl shadow-md">
                  <CardContent className="flex flex-col items-start p-0">
                    <div className="mb-4">{feature.icon}</div>
                    <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                    <p className="text-gray-500 text-sm">{feature.description}</p>
                  </CardContent>
                  <Button variant="ghost" size="icon" className="mt-4 self-end">
                    <PlusIcon className="h-5 w-5" />
                  </Button>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2" />
          <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2" />
        </Carousel>
      </div>
    </section>
  )
}
