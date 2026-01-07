import Navigation from "@/components/navigation"
import Image from "next/image"
import { FileText } from "lucide-react"

export default function WorkWithNextPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section - Your work is meaningful */}
      <section className="relative h-screen flex items-center justify-center">
        <Image
          src="/diverse-team-collaborating-at-office-table.jpg"
          alt="Team collaborating"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/70 via-purple-800/60 to-blue-900/70" />
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-semibold text-white leading-tight">
            Your work is as meaningful to us as it is to you.
          </h1>
        </div>
      </section>

      {/* Gradient Section - Where you'll work */}
      <section className="relative h-screen flex items-center justify-center bg-gradient-to-b from-purple-600 via-purple-500 to-cyan-400">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-6xl font-semibold text-white leading-tight">
            Next is where you&apos;ll work with others who share your passion. Where business serves expertise. Where a
            healthy respect for courage and original thinking inspires you to bring your best to what we do together.
          </h2>
        </div>
      </section>

      {/* Testimonial Section - Shravan */}
      <section className="relative h-screen flex items-center justify-center">
        <Image
          src="/person-working-with-tablet-manufacturing.jpg"
          alt="Manufacturing design work"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <blockquote className="space-y-8">
            <p className="text-4xl md:text-5xl font-semibold text-white leading-tight">
              &ldquo;If you want to really understand how something is made, get into the details, and be super
              creative, then Next is the place.&rdquo;
            </p>
            <p className="text-xl text-white/90">Shravan, Manufacturing Design Engineering Manager</p>
            <div className="flex flex-wrap gap-4 pt-4">
              <button className="px-6 py-3 bg-white text-black rounded-full font-medium hover:bg-gray-100 transition-colors">
                Watch the film
              </button>
              <button className="text-white hover:text-white/80 transition-colors flex items-center gap-2">
                Learn about working in Operations and Supply Chain
                <span>&rsaquo;</span>
              </button>
            </div>
          </blockquote>
        </div>
      </section>

      {/* Collaboration Section */}
      <section className="relative bg-black py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12">
            <p className="text-white text-lg mb-6">Collaboration</p>
            <h2 className="text-6xl md:text-8xl font-bold leading-tight">
              <span className="text-white">Great ideas</span>
              <br />
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                rise to the challenge.
              </span>
            </h2>
          </div>
          <div className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden">
            <Image
              src="/overhead-view-team-collaborating-in-circle.jpg"
              alt="Team collaboration from above"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* How We Work Section */}
      <section className="relative bg-black py-20">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16">
            <p className="text-white text-lg mb-6">How We Work</p>
            <h2 className="text-5xl md:text-7xl font-bold leading-tight">
              <span className="text-white">Next&apos;s most enduring design </span>
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                may be Next itself.
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div className="text-white/90 text-lg leading-relaxed">
              <p>
                Next is organized by functional specialties rather than business units — rare for a company our size.
                We&apos;re experts leading experts: hardware experts lead hardware, software experts lead software, and
                design experts lead design. This differs from most other large companies, where general managers oversee
                managers. Next is Next because those with the most expertise in an area of work have decision rights for
                that area.
              </p>
            </div>
            <div className="text-white/90 text-lg leading-relaxed">
              <p>
                Leaders at Next combine their expertise with two other important characteristics: immersion in the
                details and a willingness to collaboratively debate during collective decision-making. For people at
                every level here, it can be liberating — even exhilarating — to work with experts who offer relevant
                guidance and mentoring. This approach to leadership is a commitment to collaboration that leads to
                innovation.
              </p>
            </div>
          </div>

          <div className="bg-zinc-900 rounded-2xl p-8 flex items-start gap-6">
            <FileText className="w-12 h-12 text-white flex-shrink-0" />
            <div>
              <p className="text-white text-lg mb-3">Learn more about how Next is organized for innovation.</p>
              <a href="#" className="text-blue-500 hover:text-blue-400 transition-colors flex items-center gap-2">
                View the Harvard Business Review article (PDF)
                <span>&rsaquo;</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
