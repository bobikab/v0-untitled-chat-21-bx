"use client"
import Image from "next/image"
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"
import { Button } from "@/components/ui/button"
import React, { useEffect, useRef } from "react"

interface Magazine {
  id: string
  title: string
  date: string
  imageUrl: string
  query?: string
}

const magazinesData: Magazine[] = [
  {
    id: "1",
    title: "уеб разработка",
    date: "онлайн магазини",
    imageUrl:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-10-05%20at%2023.51.25-r94n77U1VAxfyjEu1DvGdWvg1DcaBo.png",
  },
  {
    id: "2",
    title: "cad дизайн",
    date: "маркетинг реклама",
    imageUrl:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-10-05%20at%2023.47.43-2qvstBmTFvbtmmrqwEQmnLBuh5Wkck.png",
  },
  {
    id: "3",
    title: "мобилни апликации",
    date: "автоматизации",
    imageUrl:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-10-05%20at%2023.52.35-pOc2IrUqoR0woq1Bn1XpR2fjHFE7mR.png",
  },
  {
    id: "4",
    title: "seo",
    date: "каталогови уебсайтови",
    imageUrl:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-10-05%20at%2023.50.31-k9FjmIULDCQlsanEzQUpsNINjhqpMU.png",
  },
  {
    id: "5",
    title: "информативни уебсайтове",
    date: "софтуерни и ит",
    imageUrl:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-10-05%20at%2023.52.21-E1I53UlJeqGV60GO9secFPtqHRKdcg.png",
  },
  {
    id: "6",
    title: "уеб разработка",
    date: "онлайн магазини",
    imageUrl:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-10-05%20at%2023.34.07-Cq4lVSkx3IqsFh9upnpCy0aTkbwL2B.png",
  },
  {
    id: "7",
    title: "cad дизайн маркетинг",
    date: "реклама",
    imageUrl:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-10-05%20at%2023.48.51-6uIjtS5K0Sei08vNuopy8q8hrP7SEQ.png",
  },
  {
    id: "8",
    title: "мобилни апликации",
    date: "автоматизации seo",
    imageUrl:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-10-05%20at%2023.50.04-F7EhnYSTG7TwbRXwHA5hi4JSIyqmfX.png",
  },
  {
    id: "9",
    title: "каталогови уебсайтови",
    date: "информативни уебсайтове",
    imageUrl:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-10-05%20at%2023.51.03-1yoHTug38qwoayWxENWHQTtUKxn6gO.png",
  },
  {
    id: "10",
    title: "софтуерни и ит",
    date: "уеб разработка",
    imageUrl:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-10-05%20at%2023.51.25-r94n77U1VAxfyjEu1DvGdWvg1DcaBo.png",
  },
  {
    id: "11",
    title: "онлайн магазини",
    date: "cad дизайн",
    imageUrl:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-10-05%20at%2023.47.43-2qvstBmTFvbtmmrqwEQmnLBuh5Wkck.png",
  },
  {
    id: "12",
    title: "маркетинг реклама",
    date: "мобилни апликации",
    imageUrl:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-10-05%20at%2023.52.35-pOc2IrUqoR0woq1Bn1XpR2fjHFE7mR.png",
  },
  {
    id: "13",
    title: "автоматизации seo",
    date: "каталогови уебсайтови",
    imageUrl:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-10-05%20at%2023.50.31-k9FjmIULDCQlsanEzQUpsNINjhqpMU.png",
  },
]

interface MagazineCarouselProps {
  isPlaying: boolean
}

export function MagazineCarousel({ isPlaying }: MagazineCarouselProps) {
  const plugin = useRef(Autoplay({ delay: 2500, stopOnInteraction: false, stopOnMouseEnter: true }))
  const [api, setApi] = React.useState<CarouselApi>()

  useEffect(() => {
    if (!api) return
    if (isPlaying) {
      api.plugins().autoplay?.play()
    } else {
      api.plugins().autoplay?.stop()
    }
  }, [api, isPlaying])

  return (
    <div className="w-full py-8 bg-white text-black">
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        plugins={[plugin.current]}
        setApi={setApi}
        className="w-full overflow-hidden"
      >
        <CarouselContent className="-ml-4 md:-ml-5 pl-4 sm:pl-6 lg:pl-8">
          {" "}
          {/* Adjusted -ml for new pl on item */}
          {magazinesData.map((magazine) => (
            <CarouselItem
              key={magazine.id}
              // Adjusted basis for slightly smaller items
              className="pl-4 md:pl-5 basis-[80%] sm:basis-[46%] md:basis-[30%] lg:basis-[22%] xl:basis-[18%] group"
            >
              <div className="flex flex-col items-start">
                <div className="relative w-full aspect-[300/420] rounded-lg overflow-hidden mb-3 group shadow-md">
                  {" "}
                  {/* Adjusted aspect ratio */}
                  <Image
                    src={magazine.imageUrl || "/placeholder.svg"}
                    alt={magazine.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Button
                      variant="outline"
                      size="sm"
                      className="bg-white/90 hover:bg-white text-black border-none rounded-full text-sm px-5 py-2.5"
                    >
                      Read now
                    </Button>
                  </div>
                </div>
                <h3 className="text-base font-semibold text-black truncate w-full">{magazine.title}</h3>
                <p className="text-sm text-gray-500">{magazine.date}</p>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  )
}
