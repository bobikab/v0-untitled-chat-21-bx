"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import Image from "next/image"

export function IndustryHospitalCareGrocery() {
  const images = [
    { src: "/placeholder.svg?height=400&width=600", alt: "Hospital room" },
    { src: "/placeholder.svg?height=400&width=600", alt: "Medical equipment" },
    { src: "/placeholder.svg?height=400&width=600", alt: "Patient care" },
  ]

  return (
    <section className="py-16 bg-background">
      <div className="container px-4 md:px-6">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Hospital Care</h2>
            <p className="text-muted-foreground md:text-xl/relaxed">
              Advanced medical imaging and diagnostic solutions designed specifically for hospital environments. Our
              technology supports healthcare professionals in delivering accurate diagnoses and superior patient care.
            </p>
          </div>
          <div className="w-full">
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
        </div>
      </div>
    </section>
  )
}
