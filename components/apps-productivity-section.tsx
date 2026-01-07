"use client"

import { useState } from "react"
import { AppsDeviceFilter } from "./apps-device-filter"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function AppsProductivitySection() {
  const [selectedDevice, setSelectedDevice] = useState("All")

  const apps = [
    {
      id: "voice-memos",
      name: "Voice Memos",
      description:
        "Transform your iPhone, iPad, or NeXT Watch into a portable recorder. Layer recordings, add vocals to existing song ideas, and import directly to Logic Pro.",
      icon: "🎙️",
      background: "bg-gray-800",
      image: "/voice-memos-waveform.jpg",
      hasLearnMore: false,
    },
    {
      id: "notes",
      name: "Notes",
      description:
        "Jot down short or long notes — anytime, anywhere. You can add checklists, images, drawings, audio recordings, and even scanned documents.",
      icon: "📝",
      background: "bg-yellow-400",
      image: "/notes-checklist.jpg",
      hasLearnMore: false,
      textColor: "text-black",
    },
    {
      id: "reminders",
      name: "Reminders",
      description:
        "Remember everything from to-do lists to project tasks. Quickly create reminders on the go with Siri and customize your lists and alerts with powerful tools.",
      icon: "✓",
      background: "bg-gray-100",
      image: "/reminders-today-list.jpg",
      hasLearnMore: false,
      textColor: "text-black",
    },
    {
      id: "calendar",
      name: "Calendar",
      description:
        "Plan your time effectively with multiple calendars in one place. Share calendars with others using iCloud and collaborate on events.",
      icon: "📅",
      background: "bg-gray-100",
      image: "/calendar-schedule.jpg",
      hasLearnMore: false,
      textColor: "text-black",
    },
  ]

  return (
    <section className="py-16 px-4 md:px-8 lg:px-12 bg-gray-50">
      <AppsDeviceFilter selectedDevice={selectedDevice} onDeviceChange={setSelectedDevice} />

      <div className="max-w-[1400px] mx-auto mt-12">
        <h2 className="text-4xl md:text-5xl font-semibold mb-12">
          <span className="text-black">Productivity.</span>{" "}
          <span className="text-gray-400">All you need to make your work a work of art.</span>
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
                    <div
                      className={`w-16 h-16 ${
                        app.textColor === "text-black" ? "bg-black/10" : "bg-white/20"
                      } backdrop-blur-sm rounded-2xl flex items-center justify-center text-3xl`}
                    >
                      {app.icon}
                    </div>
                    <h3 className={`text-3xl font-semibold ${app.textColor || "text-white"}`}>{app.name}</h3>
                  </div>

                  <p className={`${app.textColor || "text-white"} text-lg leading-relaxed mb-6`}>{app.description}</p>

                  <div className="flex items-center gap-4">
                    <Button
                      variant="secondary"
                      className={`${
                        app.textColor === "text-black"
                          ? "bg-black text-white hover:bg-gray-800"
                          : "bg-white text-black hover:bg-gray-100"
                      } rounded-full px-6`}
                    >
                      Open
                    </Button>
                    {app.hasLearnMore && (
                      <button className={`${app.textColor || "text-white"} hover:underline`}>Learn more ›</button>
                    )}
                  </div>
                </div>

                <div className="mt-8 relative h-[280px] w-full">
                  <Image
                    src={app.image || "/placeholder.svg"}
                    alt={`${app.name} interface`}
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
