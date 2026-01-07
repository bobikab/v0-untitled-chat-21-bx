import Link from "next/link"
import { UserSearch, ChevronRight } from "lucide-react"

export default function HireExpertsHowToFind() {
  return (
    <div className="bg-[#f5f5f7] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: Heading */}
          <div>
            <h2 className="text-4xl md:text-5xl font-semibold leading-tight">How to find the right partner</h2>
          </div>

          {/* Right: Card */}
          <div className="bg-white rounded-3xl p-10 shadow-sm">
            {/* Icon */}
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 rounded-2xl border-2 border-[#0071e3] bg-white flex items-center justify-center">
                <UserSearch className="w-8 h-8 text-[#0071e3]" strokeWidth={1.5} />
              </div>
            </div>

            {/* Title */}
            <h3 className="text-2xl font-semibold mb-4 text-center">Get matched</h3>

            {/* Description */}
            <p className="text-base text-[#6e6e73] leading-relaxed mb-6 text-center">
              Tell us a bit about your project, and we'll recommend partners who'd be the best fit.
            </p>

            {/* CTA Link */}
            <div className="text-center">
              <Link href="#" className="inline-flex items-center text-[#0071e3] font-medium hover:underline">
                Get matched
                <ChevronRight className="w-5 h-5 ml-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
