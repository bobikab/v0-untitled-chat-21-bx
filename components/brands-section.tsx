"use client"

import Image from "next/image"

const brands = [
  {
    name: "Miele",
    image: "/images/bclp6.webp",
  },
  {
    name: "TCL",
    image: "/images/tcl.webp",
  },
  {
    name: "Sony",
    image: "/images/bclp-sony.webp",
  },
  {
    name: "Gorenje",
    image: "/images/bclp3.webp",
  },
  {
    name: "Tefal",
    image: "/images/bclp7.webp",
  },
]

export default function BrandsSection() {
  return (
    <section className="py-4" style={{ backgroundColor: "#eaebee" }}>
      <div className="w-full">
        <div className="overflow-x-auto scrollbar-hide">
          <div className="flex gap-4 pb-2 px-4">
            {brands.map((brand) => (
              <div key={brand.name} className="flex-shrink-0 bg-white px-8 py-6 transition-transform hover:scale-105">
                <div className="relative h-16 w-32">
                  <Image src={brand.image || "/placeholder.svg"} alt={brand.name} fill className="object-contain" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
