import Image from "next/image"
import Link from "next/link"
import Navigation from "@/components/navigation"

export default function NextPhonePage() {
  return (
    <main className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Navigation */}
      <Navigation forceBlack />

      {/* Trade-in banner */}
      <div className="w-full bg-[#1d1d1f] py-3 text-center text-sm">
        <p className="px-4">
          Get up to $200–$700 in credit toward iPhone 17 Pro when you trade in iPhone 13 or higher.‡
        </p>
      </div>

      {/* Hero section */}
      <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-black">
        <div className="relative z-10 text-center px-6">
          {/* iPhone 17 text */}
          <h1 className="text-[#ff9f5a] text-5xl md:text-6xl font-semibold mb-8 tracking-tight">iPhone 17</h1>

          {/* Large PRO text */}
          <div className="mb-12">
            <h2 className="text-[120px] md:text-[200px] lg:text-[280px] font-black tracking-tighter leading-none">
              <span className="bg-gradient-to-b from-[#ff9f5a] to-[#ff7b3d] bg-clip-text text-transparent">PRO</span>
            </h2>
          </div>

          {/* Product image */}
          <div className="relative mx-auto max-w-5xl mb-12">
            <Image
              src="/iphone-17-pro-in-orange-copper-color-showing-back-.jpg"
              alt="iPhone 17 Pro in orange copper"
              width={1200}
              height={800}
              className="w-full h-auto"
              priority
            />
          </div>

          {/* Buy button */}
          <div className="mb-6">
            <Link
              href="/shop/buy-iphone/iphone-17-pro"
              className="inline-block bg-[#0071e3] text-white rounded-full px-10 py-3.5 text-[17px] font-medium hover:bg-[#0077ed] transition-colors duration-200"
            >
              Buy
            </Link>
          </div>

          {/* Pricing */}
          <div className="text-white">
            <p className="text-xl">From $1099 or $45.79/mo. for 24 mo.*</p>
          </div>
        </div>
      </section>

      {/* Sticky product navigation */}
      <div className="sticky top-0 z-40 bg-[#1d1d1f]/95 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h3 className="text-xl font-semibold">iPhone 17 Pro</h3>
          <div className="flex items-center gap-3">
            <Link
              href="#explore"
              className="px-5 py-2 rounded-full border border-white/30 text-sm font-medium hover:bg-white/10 transition-colors"
            >
              Explore
            </Link>
            <Link
              href="/shop/buy-iphone/iphone-17-pro"
              className="px-5 py-2 rounded-full bg-[#0071e3] text-sm font-medium hover:bg-[#0077ed] transition-colors"
            >
              Buy
            </Link>
          </div>
        </div>
      </div>

      {/* Get the highlights section */}
      <section className="relative w-full min-h-screen bg-[#1d1d1f] py-20">
        <div className="max-w-7xl mx-auto px-6">
          {/* Section header */}
          <div className="flex items-start justify-between mb-12">
            <h2 className="text-6xl md:text-7xl lg:text-8xl font-semibold tracking-tight">Get the highlights.</h2>
            <Link
              href="#watch-film"
              className="text-[#2997ff] text-lg font-medium flex items-center gap-2 hover:underline mt-4"
            >
              Watch the film
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
                <path fill="#1d1d1f" d="M10 8l6 4-6 4V8z" />
              </svg>
            </Link>
          </div>

          {/* Video carousel */}
          <div className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden bg-black">
            <Image
              src="/iphone-17-pro-water-droplets-close-up-black-and-wh.jpg"
              alt="iPhone 17 Pro with water droplets"
              fill
              className="object-cover"
            />

            {/* Carousel controls */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-black/60 backdrop-blur-md rounded-full px-6 py-3">
              {/* Dots */}
              <div className="flex items-center gap-2">
                <button className="w-2 h-2 rounded-full bg-white" aria-label="Slide 1" />
                <button className="w-16 h-1 rounded-full bg-white" aria-label="Slide 2 (current)" />
                <button className="w-2 h-2 rounded-full bg-white/40" aria-label="Slide 3" />
                <button className="w-2 h-2 rounded-full bg-white/40" aria-label="Slide 4" />
                <button className="w-2 h-2 rounded-full bg-white/40" aria-label="Slide 5" />
                <button className="w-2 h-2 rounded-full bg-white/40" aria-label="Slide 6" />
              </div>

              {/* Pause button */}
              <button className="w-8 h-8 flex items-center justify-center" aria-label="Pause">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <rect x="6" y="4" width="4" height="16" />
                  <rect x="14" y="4" width="4" height="16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
