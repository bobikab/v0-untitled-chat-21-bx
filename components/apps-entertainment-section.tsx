"use client"

import { AppsDeviceFilter } from "./apps-device-filter"
import Image from "next/image"
import { ArrowRight } from "lucide-react"

export function AppsEntertainmentSection() {
  return (
    <section className="py-16 px-4 md:px-8 lg:px-12">
      <AppsDeviceFilter />

      <div className="max-w-[1400px] mx-auto mt-12">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold mb-12">
          <span className="text-black">Entertainment & Home.</span>{" "}
          <span className="text-gray-400">Brilliant ways to watch, read, listen, and relax.</span>
        </h2>

        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory">
          {/* NeXT Games Card */}
          <div className="flex-none w-[90vw] md:w-[400px] lg:w-[450px] rounded-3xl bg-gradient-to-br from-blue-950 to-blue-900 p-8 snap-start">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L4 7v10l8 5 8-5V7l-8-5zm0 2.18l6 3.75v7.14l-6 3.75-6-3.75V7.93l6-3.75z" />
                </svg>
              </div>
              <h3 className="text-3xl font-semibold text-white">NeXT Games</h3>
            </div>

            <p className="text-white/90 text-lg mb-6 leading-relaxed">
              Launch all your games in one personalized app. Access any game you've downloaded from the App Store in
              your library, explore curated recommendations, and play with friends across your NeXT devices.
            </p>

            <button className="px-6 py-2 bg-white text-black rounded-full font-medium hover:bg-gray-100 transition-colors">
              Learn more
            </button>

            <div className="mt-8 relative h-64">
              <Image src="/gaming-avatars-and-game-icons-colorful.jpg" alt="NeXT Games interface" fill className="object-contain" />
            </div>
          </div>

          {/* NeXT Arcade Card */}
          <div className="flex-none w-[90vw] md:w-[400px] lg:w-[450px] rounded-3xl bg-black p-8 snap-start overflow-hidden">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
                </svg>
              </div>
              <h3 className="text-3xl font-semibold text-white">NeXT Arcade</h3>
            </div>

            <p className="text-white/90 text-lg mb-6 leading-relaxed">
              Enjoy unlimited access to 200+ games with no ads or in-app purchases across all your NeXT devices.
              Subscribe and enjoy with your entire family.
            </p>

            <div className="flex gap-3">
              <button className="px-6 py-2 bg-white text-black rounded-full font-medium hover:bg-gray-100 transition-colors">
                Learn more
              </button>
              <button className="px-6 py-2 bg-transparent text-white border border-white/30 rounded-full font-medium hover:border-white/50 transition-colors flex items-center gap-2">
                Get started <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-8 relative h-64">
              <Image src="/ninja-turtle-character-with-game-elements-3d.jpg" alt="NeXT Arcade games" fill className="object-contain" />
            </div>
          </div>

          {/* NeXT Sports Card */}
          <div className="flex-none w-[90vw] md:w-[400px] lg:w-[450px] rounded-3xl bg-gradient-to-br from-green-900 to-green-950 p-8 snap-start">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
                  <path d="M7 12h10M12 7v10" />
                </svg>
              </div>
              <h3 className="text-3xl font-semibold text-white">NeXT Sports</h3>
            </div>

            <p className="text-white/90 text-lg mb-6 leading-relaxed">
              Get scores fast with NeXT Sports. Follow live games with play-by-play updates on your iPhone Lock Screen,
              plus get scores and stats for all your favorite teams.
            </p>

            <button className="px-6 py-2 bg-white text-black rounded-full font-medium hover:bg-gray-100 transition-colors">
              Open
            </button>

            <div className="mt-8 relative h-64">
              <Image src="/baseball-game-score-card-mlb-dodgers-yankees.jpg" alt="NeXT Sports scores" fill className="object-contain" />
            </div>
          </div>

          {/* NeXT TV Card */}
          <div className="flex-none w-[90vw] md:w-[400px] lg:w-[450px] rounded-3xl bg-gradient-to-br from-gray-900 to-black p-8 snap-start">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center">
                <svg className="w-8 h-8 text-black" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M21 3H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h5v2h8v-2h5c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 14H3V5h18v12z" />
                </svg>
              </div>
              <h3 className="text-3xl font-semibold text-white">NeXT TV</h3>
            </div>

            <p className="text-white/90 text-lg mb-6 leading-relaxed">
              Watch live sports and premium channels, plus thousands of movies and shows on NeXT TV+.
            </p>

            <div className="flex gap-3">
              <button className="px-6 py-2 bg-white text-black rounded-full font-medium hover:bg-gray-100 transition-colors">
                Open
              </button>
              <button className="text-white hover:text-gray-300 transition-colors flex items-center gap-2">
                Learn more <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-8 relative h-64">
              <Image
                src="/streaming-service-logos-amc-sundance-now.jpg"
                alt="NeXT TV streaming services"
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
