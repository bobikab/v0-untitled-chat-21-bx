import { Card, CardContent } from "@/components/ui/card"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import Image from "next/image"

export default function MusicDiscoverySection() {
  const artists = [
    { name: "Peggy Gou", image: "/placeholder.svg?height=300&width=300" },
    { name: "Artist Two", image: "/placeholder.svg?height=300&width=300" },
    { name: "Artist Three", image: "/placeholder.svg?height=300&width=300" },
    { name: "Artist Four", image: "/placeholder.svg?height=300&width=300" },
    { name: "Artist Five", image: "/placeholder.svg?height=300&width=300" },
  ]

  return (
    <div className="py-20 bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-[#1d1d1f] mb-4">Discover something new.</h2>
          <p className="text-lg text-[#86868b]">
            Explore curated playlists, new releases, and exclusive content from your favorite artists and rising stars.
          </p>
        </div>
        <Carousel className="w-full max-w-full">
          <CarouselContent className="-ml-4">
            {artists.map((artist, index) => (
              <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                <div className="p-1">
                  <Card className="rounded-xl overflow-hidden bg-white">
                    <CardContent className="flex flex-col items-center justify-center p-6">
                      <Image
                        alt={artist.name}
                        className="rounded-full object-cover mb-4"
                        height={200}
                        src={artist.image || "/placeholder.svg"}
                        style={{
                          aspectRatio: "200/200",
                          objectFit: "cover",
                        }}
                        width={200}
                      />
                      <h3 className="text-xl font-semibold text-[#1d1d1f]">{artist.name}</h3>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </div>
  )
}
