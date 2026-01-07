import Link from "next/link"
import { CheckCircle2 } from "lucide-react"

export default function BrowsePartnersHero() {
  return (
    <section className="w-full bg-white py-16 text-center">
      <div className="max-w-4xl mx-auto px-6">
        <div className="flex justify-center mb-6">
          <CheckCircle2 className="w-16 h-16 text-[#0071e3]" strokeWidth={1.5} />
        </div>
        <h1 className="text-5xl md:text-6xl font-semibold mb-6 text-balance">
          Hire a <span className="text-[#0071e3]">Certified</span> Webflow Partner
        </h1>
        <p className="text-xl text-[#6e6e73] mb-6 max-w-2xl mx-auto text-balance">
          Find a Certified Partner to help with your next project. Browse partners based on what you need and reach out
          to start a conversation
        </p>
        <div className="flex items-center justify-center gap-4 mb-4">
          <Link
            href="/get-matched"
            className="px-6 py-3 bg-[#0071e3] text-white rounded-lg text-base font-medium hover:bg-[#0077ed] transition-colors"
          >
            Get Matched
          </Link>
        </div>
        <Link href="/hire-experts" className="text-[#0071e3] text-lg hover:underline inline-flex items-center gap-1">
          Learn how a Certified Partner can help
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
    </section>
  )
}
