export function NextIntelligenceCommunication() {
  return (
    <section className="py-24 px-4 bg-[#f5f5f7]">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left side - Device mockups */}
          <div className="relative">
            <div className="relative w-full aspect-[4/3]">
              {/* MacBook mockup */}
              <div className="absolute left-0 top-0 w-[70%] z-10">
                <div className="relative bg-[#1d1d1f] rounded-lg p-2 shadow-2xl">
                  {/* MacBook notch */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl z-20" />

                  {/* MacBook screen */}
                  <div className="relative bg-white rounded overflow-hidden aspect-[16/10]">
                    <img
                      src="/email-composition-interface-with-weather-widget.jpg"
                      alt="Email composition on Mac"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                {/* MacBook base */}
                <div className="h-2 bg-[#c0c0c0] rounded-b-lg" />
              </div>

              {/* iPhone mockup */}
              <div className="absolute right-0 bottom-0 w-[45%] z-20">
                <div className="relative bg-black rounded-[3rem] p-3 shadow-2xl">
                  {/* Dynamic Island */}
                  <div className="absolute top-6 left-1/2 -translate-x-1/2 w-24 h-7 bg-black rounded-full z-30" />

                  {/* iPhone screen */}
                  <div className="relative bg-white rounded-[2.5rem] overflow-hidden aspect-[9/19.5]">
                    <img
                      src="/messages-app-with-translation-feature-and-keyboard.jpg"
                      alt="Messages with translation"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Text content */}
          <div className="space-y-6">
            <h2 className="text-5xl font-semibold bg-gradient-to-r from-blue-500 via-purple-500 to-blue-600 bg-clip-text text-transparent">
              Communication
            </h2>

            <h3 className="text-6xl font-semibold leading-tight text-[#1d1d1f]">
              More connection.
              <br />
              Less noise.
            </h3>

            <p className="text-xl leading-relaxed text-[#1d1d1f]">
              NeXT Intelligence simplifies your everyday communication and helps you stay focused. Communicate across
              languages with Live Translation. Strike just the right tone with Writing Tools. And minimize distractions
              with prioritized notifications.
            </p>

            <a href="#" className="inline-flex items-center gap-1 text-blue-600 hover:underline text-lg font-medium">
              Replay
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
