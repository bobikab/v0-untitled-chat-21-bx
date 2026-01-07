import Link from "next/link"
import { BadgeCheck } from "lucide-react"

export default function HireExpertsHero() {
  return (
    <div className="bg-white py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* Badge Icon */}
        <div className="flex justify-center mb-8">
          <div className="w-20 h-20 rounded-2xl bg-[#0071e3] flex items-center justify-center">
            <BadgeCheck className="w-12 h-12 text-white" strokeWidth={2} />
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-5xl md:text-7xl font-semibold leading-tight mb-6">
          Hire a <span className="text-[#0071e3]">Certified</span>
          <br />
          Webflow Partner
        </h1>

        {/* Description */}
        <p className="text-xl md:text-2xl text-[#6e6e73] max-w-4xl mx-auto mb-10 leading-relaxed">
          Find a freelancer or agency to help with your next project. Tell us what you need and we'll match you with the
          best Certified Partner for the job — or browse the partner directory for yourself!
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Link
            href="#"
            className="inline-block rounded-full bg-[#0071e3] text-white px-8 py-3 text-lg font-medium hover:bg-[#0077ed] transition-colors"
          >
            Get matched
          </Link>
          <Link
            href="#"
            className="inline-block rounded-full bg-[#1d1d1f] text-white px-8 py-3 text-lg font-medium hover:bg-[#2d2d2f] transition-colors"
          >
            Browse partners
          </Link>
        </div>

        {/* Partner Logos Section */}
        <div className="mt-20">
          <p className="text-xs font-semibold tracking-wider text-[#6e6e73] uppercase mb-8">
            CHOOSE FROM OVER 1,200 CERTIFIED PARTNERS
          </p>
          <div className="flex flex-wrap items-center justify-center gap-12 md:gap-16 opacity-60">
            <div className="text-2xl font-bold text-[#1d1d1f]">Outliant</div>
            <div className="text-2xl font-bold text-[#1d1d1f]">RAMOTION</div>
            <div className="text-2xl font-bold text-[#1d1d1f]">Refokus</div>
            <div className="text-2xl font-bold text-[#1d1d1f]">SHADOW</div>
            <div className="text-2xl font-bold text-[#1d1d1f]">SOCIALDRIVER</div>
          </div>
        </div>
      </div>
    </div>
  )
}
