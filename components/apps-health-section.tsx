"use client"

import { AppsDeviceFilter } from "./apps-device-filter"
import Image from "next/image"
import { ArrowRight } from "lucide-react"

export function AppsHealthSection() {
  return (
    <section className="py-16 px-4 md:px-8 lg:px-12">
      <AppsDeviceFilter />

      <div className="max-w-[1400px] mx-auto mt-12">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold mb-12">
          <span className="text-black">Health & Fitness.</span>{" "}
          <span className="text-gray-400">Wellness for your body and mind.</span>
        </h2>

        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory">
          {/* Vitals Card */}
          <div className="flex-none w-[90vw] md:w-[400px] lg:w-[450px] rounded-3xl bg-gradient-to-br from-blue-950 to-slate-900 p-8 snap-start">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="2" />
                  <circle cx="12" cy="5" r="2" />
                  <circle cx="12" cy="19" r="2" />
                  <circle cx="5" cy="12" r="2" />
                  <circle cx="19" cy="12" r="2" />
                </svg>
              </div>
              <h3 className="text-3xl font-semibold text-white">Vitals</h3>
            </div>

            <p className="text-white/90 text-lg mb-6 leading-relaxed">
              Wear your NeXT Watch to sleep to better understand your vital health status and receive notifications if
              any of your metrics are outside your typical range.
            </p>

            <button className="px-6 py-2 bg-white text-black rounded-full font-medium hover:bg-gray-100 transition-colors">
              Open
            </button>

            <div className="mt-8 relative h-64">
              <Image src="/health-vitals-overnight-monitoring-dashboard.jpg" alt="Vitals health monitoring" fill className="object-contain" />
            </div>
          </div>

          {/* NeXT Health Card */}
          <div className="flex-none w-[90vw] md:w-[400px] lg:w-[450px] rounded-3xl bg-gradient-to-br from-pink-300 via-pink-200 to-orange-200 p-8 snap-start">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center">
                <svg className="w-8 h-8 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </div>
              <h3 className="text-3xl font-semibold text-black">NeXT Health</h3>
            </div>

            <p className="text-black/80 text-lg mb-6 leading-relaxed">
              Organize and access your health and fitness data in one secure, central place — and share your information
              with those you trust.
            </p>

            <div className="flex gap-3">
              <button className="px-6 py-2 bg-black text-white rounded-full font-medium hover:bg-gray-900 transition-colors">
                Open
              </button>
              <button className="text-black hover:text-gray-700 transition-colors flex items-center gap-2">
                Learn more <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-8 relative h-64">
              <Image src="/health-data-visualization-abstract-bars.jpg" alt="NeXT Health data" fill className="object-contain" />
            </div>
          </div>

          {/* Fitness Card */}
          <div className="flex-none w-[90vw] md:w-[400px] lg:w-[450px] rounded-3xl bg-gray-100 p-8 snap-start">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 rounded-2xl bg-black flex items-center justify-center">
                <svg className="w-8 h-8" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" fill="none" stroke="#FF0080" strokeWidth="2" />
                  <circle cx="12" cy="12" r="7" fill="none" stroke="#00FF00" strokeWidth="2" />
                  <circle cx="12" cy="12" r="4" fill="none" stroke="#00D4FF" strokeWidth="2" />
                </svg>
              </div>
              <h3 className="text-3xl font-semibold text-black">Fitness</h3>
            </div>

            <p className="text-black/80 text-lg mb-6 leading-relaxed">
              View and share your fitness and activity details, and subscribe to NeXT Fitness+ for thousands of
              trainer-guided video and audio workouts and meditations.
            </p>

            <div className="flex gap-3">
              <button className="px-6 py-2 bg-black text-white rounded-full font-medium hover:bg-gray-900 transition-colors">
                Open
              </button>
              <button className="text-black hover:text-gray-700 transition-colors flex items-center gap-2">
                Try NeXT Fitness+ free <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-8 relative h-64">
              <Image src="/person-exercising-with-activity-rings-overlay.jpg" alt="Fitness workouts" fill className="object-contain" />
            </div>
          </div>

          {/* Workout Card */}
          <div className="flex-none w-[90vw] md:w-[400px] lg:w-[450px] rounded-3xl bg-black p-8 snap-start">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-400 to-green-500 flex items-center justify-center">
                <svg className="w-8 h-8 text-black" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M13.49 5.48c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm-3.6 13.9l1-4.4 2.1 2v6h2v-7.5l-2.1-2 .6-3c1.3 1.5 3.3 2.5 5.5 2.5v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1l-5.2 2.2v4.7h2v-3.4l1.8-.7-1.6 8.1-4.9-1-.4 2 7 1.4z" />
                </svg>
              </div>
              <h3 className="text-3xl font-semibold text-white">Workout</h3>
            </div>

            <p className="text-white/90 text-lg mb-6 leading-relaxed">
              Track your workouts, view advanced metrics, and receive updates like progress along the route.
            </p>

            <button className="px-6 py-2 bg-white text-black rounded-full font-medium hover:bg-gray-100 transition-colors">
              Open
            </button>

            <div className="mt-8 relative h-64">
              <Image src="/workout-type-icons-green-on-black.jpg" alt="Workout types" fill className="object-contain" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
