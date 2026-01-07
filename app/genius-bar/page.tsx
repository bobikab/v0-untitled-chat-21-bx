import Navigation from "@/components/navigation"
import AppleFooter from "@/components/apple-footer"
import Image from "next/image"
import Link from "next/link"

export default function GeniusBarPage() {
  return (
    <>
      <Navigation forceWhite />
      <main className="bg-[#f5f5f7] min-h-screen">
        {/* Hero Section */}
        <section className="max-w-[1200px] mx-auto px-6 pt-16 pb-12">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-12 gap-8">
            {/* Left: Genius Bar heading */}
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-[#1d1d1f] tracking-tight">Genius Bar</h1>

            {/* Right: Icon and tagline */}
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 flex-shrink-0">
                <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="32" cy="32" r="4" fill="#0071e3" />
                  <circle cx="32" cy="12" r="3" fill="#0071e3" />
                  <circle cx="32" cy="52" r="3" fill="#0071e3" />
                  <circle cx="12" cy="32" r="3" fill="#0071e3" />
                  <circle cx="52" cy="32" r="3" fill="#0071e3" />
                  <circle cx="20" cy="20" r="2.5" fill="#0071e3" />
                  <circle cx="44" cy="20" r="2.5" fill="#0071e3" />
                  <circle cx="20" cy="44" r="2.5" fill="#0071e3" />
                  <circle cx="44" cy="44" r="2.5" fill="#0071e3" />
                  <line x1="32" y1="16" x2="32" y2="28" stroke="#0071e3" strokeWidth="1.5" />
                  <line x1="32" y1="36" x2="32" y2="48" stroke="#0071e3" strokeWidth="1.5" />
                  <line x1="16" y1="32" x2="28" y2="32" stroke="#0071e3" strokeWidth="1.5" />
                  <line x1="36" y1="32" x2="48" y2="32" stroke="#0071e3" strokeWidth="1.5" />
                  <line x1="23" y1="23" x2="29" y2="29" stroke="#0071e3" strokeWidth="1.5" />
                  <line x1="35" y1="35" x2="41" y2="41" stroke="#0071e3" strokeWidth="1.5" />
                  <line x1="23" y1="41" x2="29" y2="35" stroke="#0071e3" strokeWidth="1.5" />
                  <line x1="35" y1="29" x2="41" y2="23" stroke="#0071e3" strokeWidth="1.5" />
                </svg>
              </div>
              <div className="text-right">
                <p className="text-xl md:text-2xl font-semibold text-[#1d1d1f]">For any question,</p>
                <p className="text-xl md:text-2xl font-semibold text-[#1d1d1f]">a genius answer.</p>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative w-full h-[400px] md:h-[500px] lg:h-[600px] rounded-3xl overflow-hidden mb-12">
            <Image
              src="/apple-store-genius-bar-with-employees-helping-cust.jpg"
              alt="Apple Store Genius Bar with employees helping customers"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Description Text */}
          <div className="max-w-3xl mb-8">
            <p className="text-xl md:text-2xl text-[#6e6e73] leading-relaxed">
              <span className="font-semibold text-[#1d1d1f]">Make a Genius Bar reservation</span> at your nearest Apple
              Store for in-person support, repairs with genuine Apple parts, and more.{" "}
              <span className="font-semibold text-[#1d1d1f]">It's simple</span> — exactly how support should be.
            </p>
          </div>

          {/* CTA Button */}
          <Link
            href="#"
            className="inline-block bg-[#0071e3] text-white rounded-full px-8 py-3 text-lg font-medium hover:bg-[#0077ed] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3] focus-visible:ring-offset-2"
          >
            Get started
          </Link>
        </section>
      </main>
      <AppleFooter />
    </>
  )
}
