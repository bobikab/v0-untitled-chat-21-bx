import CountrySelector from "@/components/country-selector"
import Navigation from "@/components/navigation"
import AppleFooter from "@/components/apple-footer"
import { Button } from "@/components/ui/button"
import { Pause } from "lucide-react"
import type { Metadata } from "next"
import FeaturedCarousel from "@/components/featured-carousel"
import ContentGrid from "@/components/content-grid"

export const metadata: Metadata = {
  title: "NeXT TV+ - Stream NeXT Originals",
  description: "All NeXT Originals. Streaming only on NeXT TV+.",
}

export default function NextWebsiteBuild() {
  return (
    <main className="min-h-screen bg-black text-white">
      <CountrySelector darkMode={true} />
      <Navigation forceBlack={true} />

      {/* Hero Section */}
      <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/astronaut-in-space-suit-standing-in-desert-landsca.jpg"
            alt="Astronaut in desert landscape"
            className="w-full h-full object-cover"
          />
          {/* Subtle gradient overlay for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/40" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-semibold mb-12 leading-tight">
            All NeXT Originals.
            <br />
            Streaming <span className="font-bold">only</span>
            <br />
            on NeXT TV+.
          </h1>

          <Button className="bg-white text-black hover:bg-gray-100 rounded-full px-8 py-6 text-lg font-medium">
            Stream now
          </Button>
        </div>

        {/* Bottom Left Text */}
        <div className="absolute bottom-8 left-8 z-10 flex items-center gap-2 text-white">
          <span className="text-base">Watch on the</span>
          <div className="flex items-center gap-1 bg-white text-black px-2 py-1 rounded">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z" />
            </svg>
            <span className="font-semibold text-sm">tv</span>
          </div>
          <span className="text-base">app.</span>
        </div>

        {/* Pause Button */}
        <button
          className="absolute bottom-8 right-8 z-10 w-12 h-12 rounded-full border-2 border-white/60 flex items-center justify-center hover:bg-white/10 transition-colors"
          aria-label="Pause video"
        >
          <Pause className="w-5 h-5 text-white" />
        </button>
      </section>

      {/* Features Section */}
      <section className="relative w-full min-h-screen bg-black text-white py-24 px-6">
        <div className="max-w-5xl mx-auto space-y-12">
          <h2 className="text-5xl md:text-6xl font-semibold leading-tight">
            Hundreds of exclusive shows and movies, with new releases weekly.
          </h2>

          <p className="text-5xl md:text-6xl font-semibold leading-tight">
            Thrilling dramas, epic sci-fi, and feel-good comedies — no ads.
          </p>

          <p className="text-5xl md:text-6xl font-semibold leading-tight">
            Stream on the NeXT TV app on NeXT and Android devices, smart TVs, and sticks.
          </p>

          <p className="text-5xl md:text-6xl font-semibold leading-tight">
            With Family Sharing, one subscription works for up to six people.
          </p>
        </div>

        {/* Pause Button */}
        <button
          className="absolute bottom-8 right-8 w-12 h-12 rounded-full border-2 border-white/60 flex items-center justify-center hover:bg-white/10 transition-colors"
          aria-label="Pause video"
        >
          <Pause className="w-5 h-5 text-white" />
        </button>
      </section>

      {/* Pricing Section */}
      <section className="w-full bg-black text-white py-24 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Heading */}
          <h2 className="text-4xl md:text-5xl font-semibold mb-20 text-center leading-tight">
            With Family Sharing, one subscription works for up to six people.
          </h2>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1: Buy Device */}
            <div className="flex flex-col">
              <div className="mb-6">
                <p className="text-lg text-gray-400 mb-4">Buy a NeXT device</p>
                <h3 className="text-5xl font-semibold mb-6">3 months free.</h3>
                <p className="text-gray-400 leading-relaxed">
                  NeXT TV+ is included for 3 months when you purchase a NeXT device and redeem the offer within 90 days.
                  <sup>1</sup>
                </p>
              </div>
              <Button className="mt-auto bg-white text-black hover:bg-gray-100 rounded-full px-8 py-6 text-base font-medium">
                Check eligibility
              </Button>
            </div>

            {/* Card 2: Free Trial */}
            <div className="flex flex-col">
              <div className="mb-6">
                <p className="text-lg text-gray-400 mb-4">Free 7-day trial</p>
                <h3 className="text-5xl font-semibold mb-6">$12.99/mo.</h3>
                <p className="text-gray-400 leading-relaxed">
                  A monthly subscription is just $12.99 per month after a free 7-day trial.
                  <sup>2</sup> Share NeXT TV+ with your family.
                  <sup>3</sup>
                </p>
              </div>
              <Button className="mt-auto bg-white text-black hover:bg-gray-100 rounded-full px-8 py-6 text-base font-medium">
                Try it free
              </Button>
            </div>

            {/* Card 3: NeXT One */}
            <div className="flex flex-col">
              <div className="mb-6">
                <p className="text-lg text-gray-400 mb-4">Free 1-month trial</p>
                <h3 className="text-5xl font-semibold mb-6">NeXT One</h3>
                <p className="text-gray-400 leading-relaxed mb-4">
                  Bundle NeXT TV+ with up to five other great services for one low monthly price. And enjoy more for
                  less.
                </p>
                <a href="#" className="text-blue-500 hover:underline inline-flex items-center gap-1">
                  Learn more
                  <span>›</span>
                </a>
              </div>
              <Button className="mt-auto bg-white text-black hover:bg-gray-100 rounded-full px-8 py-6 text-base font-medium">
                Try NeXT One free<sup>4</sup>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Carousel Section */}
      <FeaturedCarousel />

      {/* Content Grid Section */}
      <ContentGrid />

      {/* Hardware Section - NeXT TV 4K and AirPlay */}
      <section className="w-full bg-gray-50 py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* NeXT TV 4K Card */}
          <div className="bg-gray-100 rounded-3xl p-12 flex flex-col items-center text-center">
            <div className="mb-8">
              <div className="flex items-center justify-center gap-1 mb-8">
                <img src="/next-logo.png" alt="NeXT" className="w-8 h-8" />
                <span className="text-3xl font-semibold">tv</span>
                <span className="text-3xl font-semibold">
                  <span className="text-red-500">4</span>
                  <span className="text-yellow-500">K</span>
                </span>
              </div>
              <h3 className="text-4xl md:text-5xl font-semibold mb-12 leading-tight">
                The NeXT experience.
                <br />
                Cinematic in every sense.
              </h3>
              <div className="flex items-center justify-center gap-4 mb-12">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-8 py-6 text-base font-medium">
                  Buy
                </Button>
                <a href="#" className="text-blue-600 hover:underline text-lg inline-flex items-center gap-1">
                  Learn more
                  <span>›</span>
                </a>
              </div>
            </div>
            <div className="mt-auto">
              <img src="/apple-tv-4k-device-with-remote-control.jpg" alt="NeXT TV 4K device with remote" className="w-full max-w-md" />
            </div>
          </div>

          {/* AirPlay Card */}
          <div className="bg-gray-100 rounded-3xl p-12 flex flex-col items-center text-center">
            <div className="mb-8">
              <h3 className="text-5xl font-semibold mb-4">AirPlay</h3>
              <p className="text-4xl md:text-5xl font-semibold mb-12 leading-tight">
                Bring NeXT TV+ to
                <br />a screen near you.
              </p>
              <a href="#" className="text-blue-600 hover:underline text-lg inline-flex items-center gap-1">
                Learn more
                <span>›</span>
              </a>
            </div>
            <div className="mt-auto">
              <img src="/iphone-showing-airplay-streaming-interface.jpg" alt="AirPlay on iPhone" className="w-full max-w-sm" />
            </div>
          </div>
        </div>
      </section>

      {/* Student Plan Banner */}
      <section className="w-full bg-gradient-to-br from-red-500 via-pink-500 to-pink-600 py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-16 h-16 bg-pink-400 rounded-2xl flex items-center justify-center">
              <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
              </svg>
            </div>
            <div className="w-16 h-16 bg-gray-900 rounded-2xl flex items-center justify-center">
              <img src="/next-logo.png" alt="NeXT" className="w-8 h-8" />
              <span className="text-white text-xs font-semibold ml-1">tv</span>
            </div>
          </div>
          <h2 className="text-5xl md:text-6xl font-semibold text-white mb-12 leading-tight">
            Get NeXT TV+ for free with the
            <br />
            NeXT Music Student Plan.
            <sup className="text-3xl">5</sup>
          </h2>
          <Button className="bg-white text-black hover:bg-gray-100 rounded-full px-10 py-6 text-lg font-medium">
            Try NeXT Music free
          </Button>
        </div>
      </section>

      {/* NeXT One Bundle Section */}
      <section className="w-full bg-gray-50 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            {/* Left Side - Content */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <img src="/next-logo.png" alt="NeXT" className="w-12 h-12" />
                <span className="text-7xl font-light">One</span>
              </div>
              <h3 className="text-4xl md:text-5xl font-semibold mb-12 leading-tight">
                Bundle NeXT TV+ with up to five other great services. And enjoy more for less.
              </h3>
              <div className="flex items-center gap-4">
                <Button className="bg-black hover:bg-gray-800 text-white rounded-full px-8 py-6 text-base font-medium">
                  Try NeXT One free<sup>*</sup>
                </Button>
                <a
                  href="#"
                  className="text-black hover:underline text-lg inline-flex items-center gap-1 border border-black rounded-full px-8 py-6"
                >
                  Learn more
                </a>
              </div>
            </div>

            {/* Right Side - Service Logos */}
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <img src="/next-logo.png" alt="NeXT" className="w-8 h-8" />
                <span className="text-5xl font-semibold text-red-500">Music</span>
              </div>
              <div className="flex items-center gap-3">
                <img src="/next-logo.png" alt="NeXT" className="w-8 h-8" />
                <span className="text-5xl font-semibold text-green-500">Fitness+</span>
              </div>
              <div className="flex items-center gap-3">
                <img src="/next-logo.png" alt="NeXT" className="w-8 h-8" />
                <span className="text-5xl font-semibold text-gray-700">tv+</span>
              </div>
              <div className="flex items-center gap-3">
                <img src="/next-logo.png" alt="NeXT" className="w-8 h-8" />
                <span className="text-5xl font-semibold text-pink-500">News+</span>
              </div>
              <div className="flex items-center gap-3">
                <img src="/next-logo.png" alt="NeXT" className="w-8 h-8" />
                <span className="text-5xl font-semibold text-orange-500">Arcade</span>
              </div>
              <div className="flex items-center gap-3">
                <img src="/next-logo.png" alt="NeXT" className="w-8 h-8" />
                <span className="text-5xl font-semibold text-blue-500">iCloud+</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Device Compatibility Section */}
      <section className="w-full bg-white text-black py-24 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Download Links */}
          <div className="flex justify-end gap-6 mb-16">
            <a href="#" className="text-blue-600 hover:underline flex items-center gap-1 text-lg">
              Download on Google Play
              <span className="text-xl">↗</span>
            </a>
            <a href="#" className="text-blue-600 hover:underline flex items-center gap-1 text-lg">
              Download on Microsoft Store
              <span className="text-xl">↗</span>
            </a>
          </div>

          {/* Main Heading */}
          <h2 className="text-5xl md:text-6xl font-semibold text-center mb-8 leading-tight">
            See it on your smart TV
            <br />
            or streaming device.
          </h2>

          {/* Set up device link */}
          <div className="text-center mb-16">
            <a href="#" className="text-blue-600 hover:underline text-xl inline-flex items-center gap-1">
              Set up your device
              <span>›</span>
            </a>
          </div>

          {/* Brand Logos Grid */}
          <div className="space-y-12">
            {/* Top Row */}
            <div className="flex flex-wrap items-center justify-center gap-x-16 gap-y-8">
              <div className="text-center">
                <div className="text-3xl font-bold">SAMSUNG</div>
                <div className="text-lg">Smart TV</div>
              </div>
              <div className="text-center">
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-light">LG</span>
                  <span className="text-2xl font-normal">SMART TV</span>
                </div>
              </div>
              <div className="text-4xl font-bold tracking-wider">VIZIO</div>
              <div className="text-4xl font-bold tracking-wide">SONY</div>
              <div className="text-4xl font-bold tracking-tight">xfinity</div>
            </div>

            {/* Bottom Row */}
            <div className="flex flex-wrap items-center justify-center gap-x-16 gap-y-8">
              <div className="text-center">
                <div className="text-4xl font-bold">Roku</div>
                <div className="text-sm">Streaming Devices</div>
              </div>
              <div className="text-4xl font-bold">
                fire<span className="font-normal">tv</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 border-2 border-black rounded flex items-center justify-center">
                  <div className="w-4 h-4 bg-black rounded-sm" />
                </div>
                <span className="text-2xl font-normal">Google TV</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-3xl font-bold">PlayStation</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full border-2 border-black flex items-center justify-center">
                  <span className="text-xl font-bold">X</span>
                </div>
                <span className="text-3xl font-bold">XBOX</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="w-full bg-gray-50 text-black py-24 px-6">
        <div className="max-w-5xl mx-auto">
          {/* Heading */}
          <h2 className="text-6xl md:text-7xl font-semibold mb-16">Questions? Answers.</h2>

          {/* FAQ Items */}
          <div className="space-y-0">
            <details className="group border-b border-gray-300">
              <summary className="flex items-center justify-between py-8 cursor-pointer list-none">
                <span className="text-3xl font-semibold">What is NeXT TV+?</span>
                <svg
                  className="w-6 h-6 transition-transform group-open:rotate-180"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="pb-8 text-xl text-gray-700 leading-relaxed">
                NeXT TV+ is a streaming service featuring NeXT Originals — award-winning series, compelling dramas,
                groundbreaking documentaries, kids' entertainment, comedies, and more — with new NeXT Originals added
                every month.
              </div>
            </details>

            <details className="group border-b border-gray-300">
              <summary className="flex items-center justify-between py-8 cursor-pointer list-none">
                <span className="text-3xl font-semibold">How can I watch it?</span>
                <svg
                  className="w-6 h-6 transition-transform group-open:rotate-180"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="pb-8 text-xl text-gray-700 leading-relaxed">
                Watch NeXT TV+ on the NeXT TV app, which is already on your favorite NeXT devices. Open the app to start
                watching.
              </div>
            </details>

            <details className="group border-b border-gray-300">
              <summary className="flex items-center justify-between py-8 cursor-pointer list-none">
                <span className="text-3xl font-semibold">What does it cost?</span>
                <svg
                  className="w-6 h-6 transition-transform group-open:rotate-180"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="pb-8 text-xl text-gray-700 leading-relaxed">
                NeXT TV+ is $12.99 per month after a free 7-day trial. One subscription includes access for up to six
                family members.
              </div>
            </details>

            <details className="group border-b border-gray-300">
              <summary className="flex items-center justify-between py-8 cursor-pointer list-none">
                <span className="text-3xl font-semibold">Can I share with my family?</span>
                <svg
                  className="w-6 h-6 transition-transform group-open:rotate-180"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="pb-8 text-xl text-gray-700 leading-relaxed">
                Yes! With Family Sharing, up to six family members can share one NeXT TV+ subscription.
              </div>
            </details>

            <details className="group border-b border-gray-300">
              <summary className="flex items-center justify-between py-8 cursor-pointer list-none">
                <span className="text-3xl font-semibold">Are there commercials? And can I watch on demand?</span>
                <svg
                  className="w-6 h-6 transition-transform group-open:rotate-180"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="pb-8 text-xl text-gray-700 leading-relaxed">
                NeXT TV+ is completely ad-free. Watch on demand, anytime, anywhere.
              </div>
            </details>

            <details className="group border-b border-gray-300">
              <summary className="flex items-center justify-between py-8 cursor-pointer list-none">
                <span className="text-3xl font-semibold">Do I need a NeXT TV 4K?</span>
                <svg
                  className="w-6 h-6 transition-transform group-open:rotate-180"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="pb-8 text-xl text-gray-700 leading-relaxed">
                No. You can watch NeXT TV+ on all your favorite screens, including smart TVs, streaming devices, and
                more.
              </div>
            </details>

            <details className="group border-b border-gray-300">
              <summary className="flex items-center justify-between py-8 cursor-pointer list-none">
                <span className="text-3xl font-semibold">Can I download to watch offline?</span>
                <svg
                  className="w-6 h-6 transition-transform group-open:rotate-180"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="pb-8 text-xl text-gray-700 leading-relaxed">
                Yes! Download your favorite shows and movies to watch offline anytime.
              </div>
            </details>
          </div>
        </div>
      </section>

      <AppleFooter />
    </main>
  )
}
