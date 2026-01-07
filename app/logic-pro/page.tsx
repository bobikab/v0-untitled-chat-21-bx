import Navigation from "@/components/navigation"
import AppleFooter from "@/components/apple-footer"
import Link from "next/link"

export default function LogicProPage() {
  return (
    <div className="min-h-screen bg-[#000000] text-white">
      <Navigation />

      {/* Secondary Navigation */}
      <div className="relative w-full bg-[#000000] border-b border-[#424245]">
        <div className="max-w-[980px] mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            <h1 className="text-xl font-semibold">Logic Pro</h1>

            <nav className="flex items-center gap-8">
              <Link href="#overview" className="text-sm hover:text-gray-300 border-b-2 border-white pb-1">
                Overview
              </Link>
              <Link href="#plug-ins" className="text-sm text-[#d2d2d7] hover:text-white">
                Plug-ins & Sounds
              </Link>
              <Link href="#resources" className="text-sm text-[#d2d2d7] hover:text-white">
                Resources
              </Link>
              <Link href="#tech-specs" className="text-sm text-[#d2d2d7] hover:text-white">
                Tech Specs
              </Link>
              <Link href="#features" className="text-sm text-[#d2d2d7] hover:text-white">
                All New Features
              </Link>

              <div className="flex items-center gap-3 ml-4">
                <button className="px-4 py-1.5 bg-[#0071e3] text-white text-sm font-medium rounded-full hover:bg-[#0077ed] transition-colors">
                  Free Trial
                </button>
                <button className="px-4 py-1.5 bg-[#0071e3] text-white text-sm font-medium rounded-full hover:bg-[#0077ed] transition-colors">
                  Buy
                </button>
              </div>
            </nav>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="w-full bg-[#000000] pt-16 pb-12">
        <div className="max-w-[1200px] mx-auto px-6">
          {/* Hero Text */}
          <div className="text-center mb-12">
            <h2 className="text-[80px] font-semibold leading-none mb-6 text-white">Logic Pro</h2>
            <p className="text-[56px] font-semibold leading-tight text-[#86868b]">Powerful. Creative.</p>
            <p className="text-[56px] font-semibold leading-tight text-[#86868b]">Smarter than ever.</p>
          </div>

          {/* Logic Pro Interface Screenshot */}
          <div className="w-full mt-16">
            <img
              src="/images/design-mode/Screenshot%202025-10-09%20at%2013.36.02.png"
              alt="Logic Pro interface showing multi-track timeline with ChromaGlow plugin and Mac Pro"
              className="w-full h-auto rounded-lg"
            />
          </div>
        </div>
      </section>

      <section className="w-full bg-[#000000] py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          {/* Session Players Heading */}
          <div className="mb-12">
            <h2 className="text-[80px] font-semibold leading-[0.95] mb-8">
              <span className="text-[#2997ff]">Session Players</span>
              <br />
              <span className="text-white">groove with you.</span>
            </h2>
            <p className="text-[28px] text-[#a1a1a6] leading-relaxed max-w-[900px]">
              Session Players can "sit in" on any song. They take your direction on the fly while laying down realistic
              bass lines, keyboard accompaniment, and drum grooves.
            </p>
          </div>

          {/* Session Players Interface Screenshot */}
          <div className="w-full mt-16">
            <img
              src="/images/logic-pro-session-players.png"
              alt="Logic Pro Session Players interface showing bass player controls and instrument tracks"
              className="w-full h-auto rounded-lg"
            />
          </div>
        </div>
      </section>

      <section className="w-full bg-[#000000] py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          {/* Session Players Carousel */}
          <div className="w-full">
            <img
              src="/images/logic-pro-session-players-carousel.png"
              alt="Interactive Session Players carousel showing Bass Player, Keyboard Player, Drummer, Studio Bass, and Studio Piano with detailed controls"
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>

      <section className="w-full bg-[#000000] py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="w-full">
            <img
              src="/images/logic-pro-studio-assistants.png"
              alt="Studio Assistants section with navigation tabs and feature description"
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>

      {/* Spatial Audio Section */}
      <section className="w-full bg-[#000000] py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          {/* Spatial Audio Heading */}
          <div className="mb-12">
            <h2 className="text-[80px] font-semibold leading-[0.95] mb-8">
              <span className="text-[#bf5af2]">Spatial Audio</span>
            </h2>
            <h3 className="text-[56px] font-semibold leading-tight text-white mb-8">
              Take your sound beyond.
              <br />
              And above.
            </h3>
            <p className="text-[21px] text-[#a1a1a6] leading-relaxed max-w-[980px]">
              Welcome to the next generation in sound. It's never been easier to go beyond stereo and create fully
              immersive Spatial Audio mixes using integrated Dolby Atmos tools. Expand your songs into a vibrant
              three-dimensional experience and export to a Dolby Atmos file that's compatible with Apple Music. Whether
              you're working in a recording studio with a Dolby Atmos multispeaker system or using a notebook with
              AirPods Max for binaural monitoring of your surround mix, Logic Pro provides a Spatial Audio authoring
              workflow for everyone.
            </p>
          </div>

          {/* Spatial Audio Interface Screenshot */}
          <div className="w-full mt-16">
            <img
              src="/logic-pro-interface-with-3d-spatial-audio-visualiz.jpg"
              alt="Logic Pro Spatial Audio interface showing 3D positioning and Dolby Atmos mixing tools"
              className="w-full h-auto rounded-lg"
            />
          </div>
        </div>
      </section>

      {/* Updated Studio Assistants Carousel Section */}
      <section className="w-full bg-[#000000] py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          {/* Studio Assistants Carousel with Tabs */}
          <div className="w-full">
            {/* Tab Navigation */}
            <div className="flex items-center gap-12 mb-16 border-b border-[#424245] pb-4">
              <button className="text-[28px] font-medium text-[#2997ff] border-b-2 border-[#2997ff] pb-4 -mb-4">
                Stem Splitter
              </button>
              <button className="text-[28px] font-medium text-[#86868b] hover:text-white transition-colors">
                ChromaGlow
              </button>
              <button className="text-[28px] font-medium text-[#86868b] hover:text-white transition-colors">
                Pitch Correction
              </button>
              <button className="text-[28px] font-medium text-[#86868b] hover:text-white transition-colors">
                Mastering Assistant
              </button>
              <button className="text-[28px] font-medium text-[#86868b] hover:text-white transition-colors">
                Smart Tempo
              </button>
            </div>

            {/* Carousel Content */}
            <div className="relative">
              {/* Navigation Arrows */}
              <button className="absolute left-8 top-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-[#424245] hover:bg-[#535356] flex items-center justify-center z-10 transition-colors">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button className="absolute right-8 top-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-[#424245] hover:bg-[#535356] flex items-center justify-center z-10 transition-colors">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>

              {/* Interface Screenshot Placeholder */}
              <div className="w-full aspect-[16/9] bg-[#1d1d1f] rounded-lg overflow-hidden">
                <img
                  src="/logic-pro-stem-splitter-interface-with-audio-wavef.jpg"
                  alt="Logic Pro Stem Splitter interface showing audio track separation with waveform editor and plugin controls"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Description Text */}
            <div className="mt-12 text-center">
              <p className="text-[24px] text-[#a1a1a6] leading-relaxed max-w-[980px] mx-auto">
                Split nearly any mixed audio recording into six distinct parts: drums, bass, vocals, guitar, piano, and
                other instruments. Recover inspiration from old demo recordings or unfinished ideas from years past.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-[#000000] py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-2 gap-x-16 gap-y-20">
            {/* Feature 1 */}
            <div>
              <div className="w-16 h-1 bg-[#0071e3] mb-8"></div>
              <h3 className="text-[40px] font-semibold leading-tight text-white mb-4">
                Powerful creative tools for professional songwriting, beat-making, editing, and mixing.
              </h3>
            </div>

            {/* Feature 2 */}
            <div>
              <div className="w-16 h-1 bg-[#0071e3] mb-8"></div>
              <h3 className="text-[40px] font-semibold leading-tight text-white mb-4">
                Integrated Dolby Atmos tools for mixing and exporting songs as Spatial Audio.
              </h3>
            </div>

            {/* Feature 3 */}
            <div>
              <div className="w-16 h-1 bg-[#0071e3] mb-8"></div>
              <h3 className="text-[40px] font-semibold leading-tight text-white mb-4">
                A massive collection of plug-ins and sounds to fuel creativity.
              </h3>
            </div>

            {/* Feature 4 */}
            <div>
              <div className="w-16 h-1 bg-[#0071e3] mb-8"></div>
              <h3 className="text-[40px] font-semibold leading-tight text-white mb-4">
                Control music-making sessions from your iPad or iPhone with Logic Remote.
              </h3>
            </div>

            {/* Feature 5 */}
            <div>
              <div className="w-16 h-1 bg-[#0071e3] mb-8"></div>
              <h3 className="text-[40px] font-semibold leading-tight text-white mb-4">
                Call on Session Players for realistic bass, keyboard, or drum accompaniment.
              </h3>
            </div>

            {/* Feature 6 */}
            <div>
              <div className="w-16 h-1 bg-[#0071e3] mb-8"></div>
              <h3 className="text-[40px] font-semibold leading-tight text-white mb-4">
                From warming up your tracks to mastering your mix, powerful tools at every stage.
              </h3>
            </div>
          </div>
        </div>
      </section>

      <AppleFooter />
    </div>
  )
}
