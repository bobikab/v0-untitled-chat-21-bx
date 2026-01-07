"use client"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import AccessibilityFeatureCard from "./accessibility-feature-card"

interface Feature {
  title: string
  description: string
  bgColor?: string
  textColor?: string
}

interface AccessibilityFeaturesCarouselProps {
  features: Feature[]
}

export default function AccessibilityFeaturesCarousel({ features }: AccessibilityFeaturesCarouselProps) {
  return (
    <Carousel
      opts={{
        align: "start",
        loop: false,
      }}
      className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 relative group"
    >
      <CarouselContent className="-ml-4">
        {features.map((feature, index) => (
          <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3 xl:basis-1/4 pl-4">
            <AccessibilityFeatureCard {...feature} />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/80 dark:bg-gray-800/80 rounded-full shadow-lg" />
      <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/80 dark:bg-gray-800/80 rounded-full shadow-lg" />
    </Carousel>
  )
}
