"use client"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import AccessibleDesignCard from "./accessible-design-card"

interface DesignStory {
  imageSrc: string
  imageAlt: string
  title: string
  linkHref: string
}

interface AccessibleDesignCarouselProps {
  stories: DesignStory[]
}

export default function AccessibleDesignCarousel({ stories }: AccessibleDesignCarouselProps) {
  return (
    <Carousel
      opts={{
        align: "start",
        loop: false,
      }}
      className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 relative group"
    >
      <CarouselContent className="-ml-4">
        {stories.map((story, index) => (
          <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3 pl-4">
            <AccessibleDesignCard {...story} />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/80 dark:bg-gray-800/80 rounded-full shadow-lg" />
      <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/80 dark:bg-gray-800/80 rounded-full shadow-lg" />
    </Carousel>
  )
}
