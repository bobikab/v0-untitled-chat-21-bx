"use client"

import { useState } from "react"
import { AppsDeviceFilter } from "./apps-device-filter"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function AppsExplorationSection() {
  const [selectedDevice, setSelectedDevice] = useState("All")

  const apps = [
    {
      id: "passwords",
      name: "Passwords",
      description:
        "Easily access your passwords, passkeys, and other credentials in one place. Quickly sign in with AutoFill, get alerts for compromised accounts, and sync on the go.",
      icon: "🔑",
      background: "bg-gradient-to-br from-blue-400 via-teal-400 to-green-400",
      image: "/passwords-key-illustration.jpg",
      hasLearnMore: false,
    },
    {
      id: "safari",
      name: "Safari",
      description:
        "Enjoy the internet with blazing-fast speed, optimized battery life, and powerful privacy protections built right in.",
      icon: "🧭",
      background: "bg-blue-500",
      image: "/safari-compass-illustration.jpg",
      hasLearnMore: true,
    },
    {
      id: "maps",
      name: "Maps",
      description:
        "Discover great places and get around with natural language guidance, offline maps, and more — all with your privacy protected.",
      icon: "🗺️",
      background: "bg-sky-400",
      image: "/maps-golden-gate-bridge.jpg",
      hasLearnMore: true,
    },
    {
      id: "weather",
      name: "Weather",
      description:
        "Check current and future weather conditions at a glance. View precipitation forecasts and wind conditions, and get alerts for severe local weather.",
      icon: "☁️",
      background: "bg-blue-400",
      image: "/weather-san-francisco.jpg",
      hasLearnMore: false,
    },
  ]

  return (
    <section className="py-16 px-4 md:px-8 lg:px-12">
      <AppsDeviceFilter selectedDevice={selectedDevice} onDeviceChange={setSelectedDevice} />

      <div className="max-w-[1400px] mx-auto mt-12">
        <h2 className="text-4xl md:text-5xl font-semibold mb-12">
          <span className="text-black">Exploration.</span>{" "}
          <span className="text-gray-400">Discover the world and navigate it with ease.</span>
        </h2>

        <div className="relative">
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory">
            {apps.map((app) => (
              <div
                key={app.id}
                className={`flex-shrink-0 w-[340px] md:w-[400px] rounded-3xl ${app.background} p-8 flex flex-col justify-between min-h-[600px] snap-start`}
              >
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-3xl">
                      {app.icon}
                    </div>
                    <h3 className="text-3xl font-semibold text-white">{app.name}</h3>
                  </div>

                  <p className="text-white text-lg leading-relaxed mb-6">{app.description}</p>

                  <div className="flex items-center gap-4">
                    <Button variant="secondary" className="bg-white text-black hover:bg-gray-100 rounded-full px-6">
                      Open
                    </Button>
                    {app.hasLearnMore && <button className="text-white hover:underline">Learn more ›</button>}
                  </div>
                </div>

                <div className="mt-8 relative h-[280px] w-full">
                  <Image
                    src={app.image || "/placeholder.svg"}
                    alt={`${app.name} illustration`}
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
