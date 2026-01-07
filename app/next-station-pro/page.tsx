import Navigation from "@/components/navigation"
import AppleFooter from "@/components/apple-footer"
import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Next Station Pro - Transformed by NeXT silicon | NeXT България",
  description:
    "Открийте Next Station Pro - най-мощната работна станция, трансформирана от NeXT silicon. Невероятна производителност за професионалисти.",
  openGraph: {
    title: "Next Station Pro - Transformed by NeXT silicon",
    description: "Открийте Next Station Pro - най-мощната работна станция с NeXT silicon.",
    url: "/next-station-pro",
  },
}

export default function NextStationProPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-black">
      <Navigation />

      {/* Hero Section */}
      <section className="w-full bg-[#f5f5f7] dark:bg-[#1d1d1f] min-h-[calc(100vh-88px)] flex flex-col items-center justify-center relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col items-center justify-center relative z-10">
          {/* Navigation Tabs */}
          <div className="flex gap-8 mb-12">
            <Link
              href="#overview"
              className="text-sm font-medium text-[#1d1d1f] dark:text-white hover:text-[#0071e3] transition-colors"
            >
              Overview
            </Link>
            <Link
              href="#tech-specs"
              className="text-sm font-medium text-[#6e6e73] dark:text-[#a1a1a6] hover:text-[#0071e3] transition-colors"
            >
              Tech Specs
            </Link>
            <Link
              href="#compare"
              className="text-sm font-medium text-[#6e6e73] dark:text-[#a1a1a6] hover:text-[#0071e3] transition-colors"
            >
              Compare
            </Link>
            <Link
              href="#buy"
              className="inline-block rounded-full px-4 py-1.5 text-sm font-medium bg-[#0071e3] text-white hover:bg-[#0077ed] transition-colors"
            >
              Buy
            </Link>
          </div>

          {/* Heading */}
          <h1 className="text-7xl md:text-8xl lg:text-9xl font-semibold text-[#1d1d1f] dark:text-white mb-6 text-center tracking-tight">
            Next Station Pro
          </h1>

          {/* Subtitle */}
          <p className="text-2xl md:text-3xl text-[#6e6e73] dark:text-[#a1a1a6] mb-16 text-center">
            Transformed by NeXT silicon.
          </p>

          {/* Product Image */}
          <div className="relative w-full max-w-5xl aspect-[16/10] mb-8">
            <Image
              src="/next-station-pro-front-view-with-perforated-alumin.jpg"
              alt="Next Station Pro - Front view"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>
      </section>

      {/* Mind-blowing Performance Section */}
      <section className="w-full bg-white dark:bg-black py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-semibold text-[#1d1d1f] dark:text-white mb-6 leading-tight">
            Mind-blowing performance now comes standard.{" "}
            <span className="text-[#86868b]">
              Next Station Pro is a game-changing combination of NeXT silicon performance and PCIe expansion for
              specialized workflows. And every configuration comes with the incredible M2 Ultra.
            </span>
          </h2>

          <p className="text-2xl font-semibold text-[#1d1d1f] dark:text-white mb-4">
            From $6999 or $583.25/mo. for 12 mo.*
          </p>

          <Link href="#event" className="text-[#0071e3] hover:underline text-xl font-medium inline-flex items-center">
            Watch the event
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>

          {/* M2 Ultra Card */}
          <div className="mt-16 bg-[#1d1d1f] rounded-3xl p-16 flex items-center justify-center min-h-[500px]">
            <div className="text-center">
              <div className="relative w-32 h-32 mx-auto mb-8">
                <Image
                  src="/next-logo-white-on-transparent-background.jpg"
                  alt="NeXT Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="text-white text-8xl md:text-9xl font-semibold mb-4">M2</div>
              <div
                className="text-8xl md:text-9xl font-semibold"
                style={{
                  background: "linear-gradient(90deg, #e0b3ff 0%, #a3c7ff 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                ULTRA
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Performance Specs Section */}
      <section className="w-full bg-white dark:bg-black py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-xs font-semibold text-[#1d1d1f] dark:text-white tracking-wider mb-8">PERFORMANCE</div>

          <h2 className="text-5xl md:text-6xl font-semibold text-[#1d1d1f] dark:text-white mb-4 leading-tight">
            A seismic chip.{" "}
            <span className="text-[#86868b]">
              M2 Ultra puts a powerful CPU in every Next Station Pro. Its GPU with massive unified memory does things
              other GPUs can't. And its Media Engine has the performance of seven Afterburner cards built in. Now pros
              can tackle the most demanding workflows with unprecedented speed and efficiency.
            </span>
          </h2>

          <button className="mt-8 px-6 py-3 border-2 border-[#1d1d1f] dark:border-white rounded-full text-[#1d1d1f] dark:text-white font-medium hover:bg-[#1d1d1f] hover:text-white dark:hover:bg-white dark:hover:text-[#1d1d1f] transition-colors inline-flex items-center gap-2">
            Go inside M2 Ultra
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </button>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-16 mt-20">
            {/* Row 1 */}
            <div className="border-t border-[#d2d2d7] dark:border-[#424245] pt-6">
              <div className="text-7xl md:text-8xl font-semibold text-[#1d1d1f] dark:text-white mb-2">
                24<span className="text-5xl">-core CPU</span>
              </div>
              <p className="text-lg text-[#86868b]">
                runs up to 1.8x faster than a 28-core Intel-based Next Station Pro¹
              </p>
            </div>

            <div className="border-t border-[#d2d2d7] dark:border-[#424245] pt-6">
              <div className="text-sm text-[#86868b] mb-2">Up to</div>
              <div className="text-7xl md:text-8xl font-semibold text-[#1d1d1f] dark:text-white mb-2">
                76<span className="text-5xl">-core GPU</span>
              </div>
              <p className="text-lg text-[#86868b]">with up to 3.4x faster graphics performance²</p>
            </div>

            <div className="border-t border-[#d2d2d7] dark:border-[#424245] pt-6">
              <div className="text-7xl md:text-8xl font-semibold text-[#1d1d1f] dark:text-white mb-2">
                800<span className="text-5xl">GB/s</span>
              </div>
              <p className="text-lg text-[#86868b]">memory bandwidth</p>
            </div>

            {/* Row 2 */}
            <div className="border-t border-[#d2d2d7] dark:border-[#424245] pt-6">
              <div className="text-sm text-[#86868b] mb-2">Up to</div>
              <div className="text-7xl md:text-8xl font-semibold text-[#1d1d1f] dark:text-white mb-2">
                192<span className="text-5xl">GB</span>
              </div>
            </div>

            <div className="border-t border-[#d2d2d7] dark:border-[#424245] pt-6">
              <div className="text-sm text-[#86868b] mb-2">Up to</div>
              <div className="text-7xl md:text-8xl font-semibold text-[#1d1d1f] dark:text-white mb-2">
                22<span className="text-5xl"> streams</span>
              </div>
            </div>

            <div className="border-t border-[#d2d2d7] dark:border-[#424245] pt-6">
              <div className="text-sm text-[#86868b] mb-2">Support for up to</div>
              <div className="text-7xl md:text-8xl font-semibold text-[#1d1d1f] dark:text-white mb-2">8</div>
            </div>
          </div>
        </div>
      </section>

      {/* Performance Comparison Section */}
      <section className="w-full bg-[#f5f5f7] dark:bg-[#1d1d1f] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-semibold text-[#1d1d1f] dark:text-white mb-8">
            Compared to a standard Intel-based Next Station Pro.
          </h2>

          <p className="text-xl text-[#1d1d1f] dark:text-white mb-2">
            <span className="font-semibold">3D rendering</span>{" "}
            <span className="text-[#86868b]">
              / Video processing / Video editing / 3D interaction / Video transcoding / Scientific computing / Code
              compiling / Motion graphics / 3D simulation / Photo editing
            </span>
          </p>

          <div className="mt-16">
            <h3 className="text-2xl font-semibold text-[#1d1d1f] dark:text-white mb-8">
              Faster render performance in OTOY Octane X⁴
            </h3>

            {/* Comparison Bars */}
            <div className="space-y-8">
              <div>
                <div className="flex items-center gap-4 mb-2">
                  <div className="flex-1 bg-[#1d1d1f] dark:bg-white h-12 rounded-lg relative">
                    <div className="absolute inset-0 flex items-center px-4">
                      <span className="text-white dark:text-[#1d1d1f] text-sm font-medium">
                        Next Station Pro with M2 Ultra and 60-core GPU
                      </span>
                    </div>
                  </div>
                  <div className="text-5xl font-semibold text-[#1d1d1f] dark:text-white whitespace-nowrap">7.6x</div>
                </div>
              </div>

              <div>
                <div className="flex items-center gap-4 mb-2">
                  <div className="w-[15%] bg-[#d2d2d7] dark:bg-[#424245] h-12 rounded-lg relative">
                    <div className="absolute inset-0 flex items-center px-4">
                      <span className="text-[#1d1d1f] dark:text-white text-sm font-medium truncate">Baseline</span>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-[#86868b] mt-2">
                  Next Station Pro with 8-core Intel Xeon W and Radeon Pro W5500X (baseline)
                </p>
              </div>
            </div>
          </div>

          <div className="mt-24 pt-16 border-t border-[#d2d2d7] dark:border-[#424245]">
            <h2 className="text-4xl md:text-5xl font-semibold text-[#1d1d1f] dark:text-white mb-8">
              Compared to a configured Intel-based Next Station Pro.
            </h2>

            <p className="text-xl text-[#1d1d1f] dark:text-white mb-2">
              <span className="font-semibold">3D rendering</span>{" "}
              <span className="text-[#86868b]">
                / Video processing / Video editing / 3D interaction / Video transcoding / Scientific computing / Code
                compiling / Motion graphics / 3D simulation / Photo editing
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* Pro Apps Optimized Section */}
      <section className="w-full bg-white dark:bg-black py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-5xl md:text-6xl font-semibold text-[#1d1d1f] dark:text-white mb-6 leading-tight">
            Thousands of pro apps optimized for NeXT silicon.
          </h2>

          <p className="text-2xl text-[#86868b] leading-relaxed max-w-6xl mb-16">
            Because macOS was designed to scale with NeXT silicon, M2 Ultra brings a huge boost in app performance and
            capability to Next Station Pro. And there are thousands of apps optimized to unlock the full power of NeXT
            silicon. From rendering effects to compositing 8K scenes to analyzing enormous data sets, your go-to apps
            run faster and smoother than ever — so you can go all out.
          </p>

          {/* App Carousel */}
          <div className="relative">
            {/* App Label */}
            <div className="text-sm text-[#86868b] mb-4">Avid Pro Tools</div>

            {/* Carousel Container */}
            <div className="relative bg-[#f5f5f7] dark:bg-[#1d1d1f] rounded-3xl overflow-hidden">
              {/* Navigation Arrows */}
              <button
                className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/80 dark:bg-black/80 backdrop-blur-sm flex items-center justify-center hover:bg-white dark:hover:bg-black transition-colors"
                aria-label="Previous app"
              >
                <svg
                  className="w-6 h-6 text-[#1d1d1f] dark:text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              <button
                className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/80 dark:bg-black/80 backdrop-blur-sm flex items-center justify-center hover:bg-white dark:hover:bg-black transition-colors"
                aria-label="Next app"
              >
                <svg
                  className="w-6 h-6 text-[#1d1d1f] dark:text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>

              {/* App Screenshot */}
              <div className="relative w-full aspect-[16/9]">
                <Image
                  src="/avid-pro-tools-interface-multi-track-audio-editi.jpg"
                  alt="Avid Pro Tools interface showing multi-track audio editing"
                  fill
                  className="object-cover"
                />
              </div>

              {/* macOS Dock */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent pt-20 pb-4">
                <div className="flex items-center justify-center gap-2 px-4">
                  <div className="w-14 h-14 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center">
                    <span className="text-2xl">🔍</span>
                  </div>
                  <div className="w-14 h-14 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center">
                    <span className="text-2xl">📱</span>
                  </div>
                  <div className="w-14 h-14 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center">
                    <span className="text-2xl">🧭</span>
                  </div>
                  <div className="w-14 h-14 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center">
                    <span className="text-2xl">✉️</span>
                  </div>
                  <div className="w-14 h-14 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center">
                    <span className="text-2xl">🗺️</span>
                  </div>
                  <div className="w-14 h-14 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center">
                    <span className="text-2xl">📷</span>
                  </div>
                  <div className="w-14 h-14 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center">
                    <span className="text-2xl">📹</span>
                  </div>
                  <div className="w-14 h-14 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center">
                    <span className="text-2xl">📅</span>
                  </div>
                  <div className="w-14 h-14 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center">
                    <span className="text-2xl">👤</span>
                  </div>
                  <div className="w-14 h-14 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center">
                    <span className="text-2xl">📝</span>
                  </div>
                  <div className="w-14 h-14 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center">
                    <span className="text-2xl">📰</span>
                  </div>
                  <div className="w-14 h-14 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center">
                    <span className="text-2xl">📺</span>
                  </div>
                  <div className="w-14 h-14 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center">
                    <span className="text-2xl">⚙️</span>
                  </div>
                  <div className="w-14 h-14 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center">
                    <span className="text-2xl">🛍️</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Category Labels */}
            <div className="mt-8 text-center">
              <p className="text-xl mb-4">
                <span className="font-semibold text-[#1d1d1f] dark:text-white">Music production</span>
                <span className="text-[#86868b]"> / Video transcoding / 3D rendering / Animation</span>
              </p>
              <p className="text-base text-[#86868b]">
                NeXT Logic Pro, Avid Pro Tools, Steinberg Cubase, Ableton Live, and more.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PCIe Expansion Internal View Section */}
      <section className="w-full bg-[#1d1d1f] dark:bg-black py-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
          {/* Left: Internal View Image */}
          <div className="relative min-h-[600px] lg:min-h-screen">
            <Image
              src="/next-station-pro-internal-components-pcie-slots-ci.jpg"
              alt="Next Station Pro internal components"
              fill
              className="object-cover"
            />
            {/* Logo Overlay */}
            <div className="absolute top-8 left-8 flex items-center gap-3">
              <div className="relative w-8 h-8">
                <Image
                  src="/next-logo-white-on-transparent-background.jpg"
                  alt="NeXT Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <span className="text-white text-xl font-medium">Next Station Pro</span>
            </div>
          </div>

          {/* Right: Specifications */}
          <div className="bg-white dark:bg-[#1d1d1f] flex flex-col justify-center px-12 lg:px-20 py-16">
            <div className="space-y-16">
              <div className="border-b border-[#d2d2d7] dark:border-[#424245] pb-8">
                <h3 className="text-3xl font-semibold text-[#1d1d1f] dark:text-white mb-3">One PCIe x4 gen 3</h3>
                <p className="text-xl text-[#86868b]">NeXT I/O card</p>
              </div>

              <div className="border-b border-[#d2d2d7] dark:border-[#424245] pb-8">
                <h3 className="text-3xl font-semibold text-[#1d1d1f] dark:text-white mb-3">Four PCIe x8 gen 4</h3>
                <p className="text-xl text-[#86868b]">Two single height</p>
                <p className="text-xl text-[#86868b]">Two double height</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* macOS and Environmental Two-Column Section */}
      <section className="w-full bg-white dark:bg-black py-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
          {/* Left: macOS Gradient Card */}
          <div
            className="relative min-h-[600px] flex flex-col items-center justify-center px-12 py-20"
            style={{
              background: "linear-gradient(180deg, #4a4a8a 0%, #2d4a7c 25%, #1a5f7a 50%, #2d7a5f 75%, #5fb878 100%)",
            }}
          >
            <div className="text-center text-white">
              <div className="text-sm font-medium mb-8 tracking-wide">nextOS</div>
              <h2 className="text-5xl md:text-6xl font-semibold mb-6 leading-tight">
                Come for the power.
                <br />
                Stay for the fun.
              </h2>
              <Link href="#macos" className="inline-flex items-center text-lg font-medium hover:underline mt-8">
                Learn more
                <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Right: Environmental Card */}
          <div className="bg-white dark:bg-[#1d1d1f] min-h-[600px] flex flex-col items-center justify-center px-12 py-20">
            <div className="text-center max-w-xl">
              <div className="relative w-16 h-16 mx-auto mb-8">
                <Image
                  src="/next-logo-white-on-transparent-background.jpg"
                  alt="NeXT Logo"
                  fill
                  className="object-contain dark:invert"
                />
                <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full" />
              </div>
              <h2 className="text-4xl md:text-5xl font-semibold text-[#1d1d1f] dark:text-white mb-6 leading-tight">
                Designed with the <span className="bg-green-500 text-white px-2 py-1 rounded-lg">earth</span> in mind.
              </h2>
              <p className="text-lg text-[#6e6e73] dark:text-[#a1a1a6] mb-8 leading-relaxed">
                Recycled materials. Responsible packaging. More power efficient than ever. Next Station Pro was
                engineered to minimize its environmental impact.
              </p>
              <Link
                href="#environment"
                className="inline-flex items-center text-[#0071e3] text-lg font-medium hover:underline"
              >
                Learn more about NeXT and the environment
                <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* NeXT at Work Hero Section */}
      <section className="w-full bg-white dark:bg-black py-0">
        <div className="relative w-full min-h-[700px]">
          <Image
            src="/two-professional-people-collaborating-at-computer-.jpg"
            alt="NeXT at Work - Professionals collaborating"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
            <h2 className="text-6xl md:text-7xl font-semibold text-white mb-6">NeXT at Work</h2>
            <p className="text-2xl text-white mb-8 max-w-2xl">Get the power to take your business to the next level.</p>
            <div className="flex flex-col gap-4">
              <Link
                href="#next-at-work"
                className="inline-flex items-center text-white text-lg font-medium hover:underline"
              >
                Learn about NeXT at Work
                <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
              <Link
                href="#business"
                className="inline-flex items-center text-white text-lg font-medium hover:underline"
              >
                Learn more about Next Station for business
                <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Expansion Capabilities Section */}
      <section className="w-full bg-white dark:bg-black py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-xs font-semibold text-[#1d1d1f] dark:text-white tracking-wider mb-8">EXPANSION</div>

          <h2 className="text-5xl md:text-6xl font-semibold text-[#1d1d1f] dark:text-white mb-6 leading-tight">
            Expand the capabilities.{" "}
            <span className="text-[#86868b]">
              For the first time, breakthrough NeXT silicon performance is combined with the versatility of PCI
              expansion. Next Station Pro features seven expansion slots, six of which are PCIe gen 4 — providing twice
              the bandwidth for audio and video I/O, networking, and storage cards. The latest PCIe gen 4 SSD cards, for
              example, are capable of a colossal 26GB/s.
              <sup className="text-sm">12</sup>
            </span>
          </h2>

          {/* Expansion Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-16 mt-20">
            <div className="border-t border-[#d2d2d7] dark:border-[#424245] pt-6">
              <div className="text-sm text-[#86868b] mb-2">PCIe</div>
              <div className="text-7xl md:text-8xl font-semibold text-[#1d1d1f] dark:text-white mb-2">
                gen <span className="text-8xl md:text-9xl">4</span>
              </div>
              <p className="text-lg text-[#86868b]">with up to 2x bandwidth</p>
            </div>

            <div className="border-t border-[#d2d2d7] dark:border-[#424245] pt-6">
              <div className="text-sm text-[#86868b] mb-2">Up to</div>
              <div className="text-7xl md:text-8xl font-semibold text-[#1d1d1f] dark:text-white mb-2">7</div>
              <p className="text-lg text-[#86868b]">
                PCIe slots<sup className="text-sm">13</sup>
              </p>
            </div>

            <div className="border-t border-[#d2d2d7] dark:border-[#424245] pt-6">
              <div className="text-sm text-[#86868b] mb-2">Up to</div>
              <div className="text-7xl md:text-8xl font-semibold text-[#1d1d1f] dark:text-white mb-2">
                300<span className="text-6xl">W</span>
              </div>
              <p className="text-lg text-[#86868b]">auxiliary power</p>
            </div>
          </div>
        </div>
      </section>

      {/* Performance Section */}
      <section className="w-full bg-white dark:bg-black py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-semibold text-[#1d1d1f] dark:text-white mb-6">
              Невероятна мощ.
              <br />
              <span className="text-[#0071e3]">Безкрайни възможности.</span>
            </h2>
            <p className="text-xl text-[#6e6e73] dark:text-[#a1a1a6] max-w-3xl mx-auto">
              Next Station Pro е проектиран за професионалисти, които изискват максимална производителност. С NeXT
              silicon получавате невероятна скорост и ефективност за най-взискателните задачи.
            </p>
          </div>

          {/* Feature Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#f5f5f7] dark:bg-[#1d1d1f] rounded-3xl p-8">
              <div className="text-5xl font-semibold text-[#0071e3] mb-4">До 3x</div>
              <p className="text-xl text-[#1d1d1f] dark:text-white font-medium mb-2">по-бърза производителност</p>
              <p className="text-base text-[#6e6e73] dark:text-[#a1a1a6]">в сравнение с предишното поколение</p>
            </div>

            <div className="bg-[#f5f5f7] dark:bg-[#1d1d1f] rounded-3xl p-8">
              <div className="text-5xl font-semibold text-[#0071e3] mb-4">До 192GB</div>
              <p className="text-xl text-[#1d1d1f] dark:text-white font-medium mb-2">унифицирана памет</p>
              <p className="text-base text-[#6e6e73] dark:text-[#a1a1a6]">за безпроблемна работа с огромни проекти</p>
            </div>

            <div className="bg-[#f5f5f7] dark:bg-[#1d1d1f] rounded-3xl p-8">
              <div className="text-5xl font-semibold text-[#0071e3] mb-4">8 порта</div>
              <p className="text-xl text-[#1d1d1f] dark:text-white font-medium mb-2">Thunderbolt 4</p>
              <p className="text-base text-[#6e6e73] dark:text-[#a1a1a6]">за максимална свързаност и разширяемост</p>
            </div>
          </div>
        </div>
      </section>

      <AppleFooter />
    </main>
  )
}
