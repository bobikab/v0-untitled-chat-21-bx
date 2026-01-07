"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import Image from "next/image"

export function IndustryCareAtHomeGrocery() {
  const images = [
    { src: "/placeholder.svg?height=400&width=600", alt: "Home care" },
    { src: "/placeholder.svg?height=400&width=600", alt: "Remote monitoring" },
    { src: "/placeholder.svg?height=400&width=600", alt: "Patient comfort" },
  ]

  return (
    <section className="py-16 bg-muted/50">
      <div className="container px-4 md:px-6">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
          <div className="w-full order-2 lg:order-1">
            <Carousel className="w-full">
              <CarouselContent>
                {images.map((image, index) => (
                  <CarouselItem key={index}>
                    <Card>
                      <CardContent className="p-0">
                        <Image
                          src={image.src || "/placeholder.svg"}
                          alt={image.alt}
                          width={600}
                          height={400}
                          className="w-full h-auto object-cover rounded-lg"
                        />
                      </CardContent>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </div>
          <div className="space-y-4 order-1 lg:order-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Care at Home</h2>
            <p className="text-muted-foreground md:text-xl/relaxed">
              Bringing professional medical imaging capabilities to home healthcare settings. Enable remote monitoring
              and diagnostics while ensuring patient comfort and safety in familiar surroundings.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
