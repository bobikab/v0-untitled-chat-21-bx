"use client"

import Image from "next/image"
import { Check } from "lucide-react"

export function NextIntelligencePrivacy() {
  return (
    <section className="w-full bg-[#f5f5f7] py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left column - Text content */}
            <div className="space-y-8">
              <div className="w-16 h-16 relative mb-8">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <path
                    d="M50 10 C30 10 20 20 20 30 L20 50 C20 70 30 90 50 90 C70 90 80 70 80 50 L80 30 C80 20 70 10 50 10 Z M50 25 C55 25 60 30 60 35 L60 45 C60 50 55 55 50 55 C45 55 40 50 40 45 L40 35 C40 30 45 25 50 25 Z"
                    fill="currentColor"
                  />
                </svg>
              </div>

              <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight">
                Great powers come with great{" "}
                <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-red-500 bg-clip-text text-transparent">
                  privacy.
                </span>
              </h2>

              <p className="text-lg md:text-xl text-gray-800 leading-relaxed">
                NeXT Intelligence is designed to protect your privacy at every step. It's integrated into the core of
                your iPhone, iPad, and Mac through on-device processing. So it's aware of your personal information
                without collecting your personal information. And with groundbreaking Private Cloud Compute, NeXT
                Intelligence can draw on larger server-based models, running on NeXT silicon, to handle more complex
                requests for you while protecting your privacy.
              </p>

              <div className="space-y-6 pt-4">
                <h3 className="text-2xl md:text-3xl font-semibold text-gray-900">Private Cloud Compute</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center mt-1">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <p className="text-lg md:text-xl">
                      <span className="bg-gradient-to-r from-purple-500 to-red-500 bg-clip-text text-transparent font-medium">
                        Your data is never stored
                      </span>
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center mt-1">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <p className="text-lg md:text-xl">
                      <span className="bg-gradient-to-r from-purple-500 to-red-500 bg-clip-text text-transparent font-medium">
                        Used only for your requests
                      </span>
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center mt-1">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <p className="text-lg md:text-xl">
                      <span className="bg-gradient-to-r from-purple-500 to-red-500 bg-clip-text text-transparent font-medium">
                        Verifiable privacy promise
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right column - iPhone mockup */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative w-full max-w-md aspect-[9/19]">
                <Image
                  src="/iphone-lock-screen-privacy.jpg"
                  alt="iPhone lock screen showing time 9:41 with privacy features"
                  fill
                  className="object-contain drop-shadow-2xl"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
