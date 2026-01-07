"use client"

import { Button } from "@/components/ui/button"
import { Pause } from "lucide-react"

const shows = [
  {
    id: 1,
    title: "DEAF PRESIDENT NOW!",
    image: "/political-documentary-capitol-building.jpg",
    category: "Documentary",
  },
  {
    id: 2,
    title: "THE LOST BUS",
    image: "/thriller-person-in-dark-dramatic-lighting.jpg",
    category: "Thriller",
  },
  {
    id: 3,
    title: "MURDER",
    image: "/crime-thriller-intense-action.jpg",
    category: "Crime",
  },
  {
    id: 4,
    title: "TED LASSO",
    image: "/sports-team-comedy-group-photo.jpg",
    category: "Comedy",
  },
  {
    id: 5,
    title: "ACAPULCO",
    image: "/romantic-comedy-beach-resort-colorful.jpg",
    category: "Comedy",
  },
  {
    id: 6,
    title: "THE RELUCTANT TRAVELER",
    image: "/travel-show-mountains-nature-eugene-levy.jpg",
    category: "Documentary",
  },
  {
    id: 7,
    title: "FIGHT FOR GLORY",
    image: "/baseball-world-series-sports-documentary.jpg",
    category: "Sports",
  },
  {
    id: 8,
    title: "DISCLAIMER",
    image: "/drama-thriller-woman-close-up-intense.jpg",
    category: "Drama",
  },
]

export default function ContentGrid() {
  return (
    <section className="relative w-full bg-black text-white py-12 px-6 pb-24">
      <div className="max-w-[1400px] mx-auto">
        {/* Featured Romance Card */}
        <div className="relative w-full h-[400px] rounded-2xl overflow-hidden mb-8 group cursor-pointer">
          <img
            src="/romantic-drama-two-people-urban-setting.jpg"
            alt="Romance show"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-end p-12">
            <div className="max-w-2xl">
              <p className="text-xl md:text-2xl text-gray-200 mb-6">
                <span className="font-semibold">Romance</span> · Everyone thinks they're just friends. The truth is more
                complicated.
              </p>
              <Button className="bg-white text-black hover:bg-gray-100 rounded-full px-8 py-6 text-base font-medium inline-flex items-center gap-2">
                Stream now
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </Button>
            </div>
          </div>
        </div>

        {/* Show Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {shows.map((show) => (
            <div key={show.id} className="relative aspect-[3/4] rounded-lg overflow-hidden cursor-pointer group">
              <img
                src={show.image || "/placeholder.svg"}
                alt={show.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

              {/* NeXT TV+ Logo */}
              <div className="absolute top-4 right-4">
                <div className="flex items-center gap-1 text-white">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z" />
                  </svg>
                  <span className="text-sm font-semibold">tv+</span>
                </div>
              </div>

              {/* Hover Overlay with Play Button */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center transform scale-0 group-hover:scale-100 transition-transform duration-300">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="black">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>

              {/* Title Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-lg font-semibold text-white mb-1">{show.title}</h3>
                <p className="text-sm text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {show.category}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* See Full Lineup Button */}
        <div className="flex justify-center">
          <Button
            variant="outline"
            className="border-2 border-white/60 text-white hover:bg-white/10 rounded-full px-8 py-6 text-base font-medium bg-transparent"
          >
            See full lineup ›
          </Button>
        </div>
      </div>

      {/* Pause Button */}
      <button
        className="absolute bottom-8 right-8 w-12 h-12 rounded-full border-2 border-white/60 flex items-center justify-center hover:bg-white/10 transition-colors"
        aria-label="Pause video"
      >
        <Pause className="w-5 h-5 text-white" />
      </button>
    </section>
  )
}
