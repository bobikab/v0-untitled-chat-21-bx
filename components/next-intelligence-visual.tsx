"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"

export function NextIntelligenceVisual() {
  return (
    <section className="py-20 px-4 bg-[#f5f5f7]">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - iPhone mockup */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md">
              <Image
                src="/visual-intelligence-iphone-feed.jpg"
                alt="iPhone showing visual intelligence feature with social media feed"
                width={400}
                height={800}
                className="w-full h-auto"
              />
            </div>
          </div>

          {/* Right side - Text content */}
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-semibold">
              <span className="bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                Visual intelligence
              </span>
            </h2>
            <h3 className="text-5xl md:text-6xl lg:text-7xl font-semibold leading-tight">
              Let your iPhone take it all in.
            </h3>
            <p className="text-xl text-gray-700 leading-relaxed">
              Learn more about what's in front of you, whether you're out and about or using your iPhone. Instantly turn
              a poster into a Calendar event. Summarize what you're viewing. Ask questions, like recipe ideas for what's
              in your fridge. And search seamlessly across your favorite apps, like finding where to buy a cool outfit
              you see online.
              <sup className="text-sm">6</sup>
            </p>
            <Button variant="link" className="text-blue-600 hover:text-blue-700 p-0 h-auto text-lg">
              Pause ⏸
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
