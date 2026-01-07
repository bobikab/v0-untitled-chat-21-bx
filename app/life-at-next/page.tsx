import Navigation from "@/components/navigation"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Life at Next - Careers",
  description: "Discover what it's like to work at Next. We recognize the whole you.",
}

export default function LifeAtNextPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-black">
      <Navigation forceWhite={false} />

      {/* Hero Section */}
      <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/diverse-team-collaborating-in-modern-office-worksp.jpg"
            alt="Team members collaborating"
            className="w-full h-full object-cover"
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/60 via-red-900/50 to-orange-800/40" />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-semibold text-white leading-tight">
            We recognize the whole you.
          </h1>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/diverse-team-in-modern-office-meeting-room.jpg"
            alt="Team members in meeting"
            className="w-full h-full object-cover"
          />
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/40" />
        </div>

        {/* Content */}
        <div className="relative z-10 px-6 max-w-4xl mx-auto">
          <blockquote className="space-y-8">
            <p className="text-4xl md:text-5xl lg:text-6xl font-semibold text-white leading-tight text-balance">
              "Different people from different backgrounds — they can connect the dots, maybe in a better way."
            </p>
            <cite className="block text-lg md:text-xl text-white/90 not-italic">Cecile, Machine Learning and AI</cite>
            <div className="flex flex-wrap gap-4 pt-4">
              <button className="px-6 py-3 bg-white text-black rounded-full font-medium hover:bg-gray-100 transition-colors">
                Watch the film
              </button>
              <a href="#" className="px-6 py-3 text-white font-medium hover:underline flex items-center gap-2">
                Learn about working in Machine Learning and AI
                <span aria-hidden="true">›</span>
              </a>
            </div>
          </blockquote>
        </div>
      </section>

      {/* Testimonial Section - Jeronimo */}
      <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/person-in-apple-store-retail-environment.jpg"
            alt="Team member in retail environment"
            className="w-full h-full object-cover"
          />
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/40" />
        </div>

        {/* Content */}
        <div className="relative z-10 px-6 max-w-4xl mx-auto">
          <blockquote className="space-y-8">
            <p className="text-4xl md:text-5xl lg:text-6xl font-semibold text-white leading-tight text-balance">
              "Next saw me personally, saw what I could provide for other people."
            </p>
            <cite className="block text-lg md:text-xl text-white/90 not-italic">Jeronimo, Next Store</cite>
            <div className="flex flex-wrap gap-4 pt-4">
              <button className="px-6 py-3 bg-white text-black rounded-full font-medium hover:bg-gray-100 transition-colors">
                Watch the film
              </button>
              <a href="#" className="px-6 py-3 text-white font-medium hover:underline flex items-center gap-2">
                Learn about working in Next Retail
                <span aria-hidden="true">›</span>
              </a>
            </div>
          </blockquote>
        </div>
      </section>

      {/* Gradient Text Section */}
      <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-orange-500 via-pink-500 to-pink-600">
        <div className="relative z-10 px-6 max-w-6xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-white leading-tight text-balance">
            There's more to you than anyone knows. Bring your lived experience to Next and see how much more there is to
            do, to share, and to discover. Because here, we welcome you for who you are and who you want to become.
          </h2>
        </div>
      </section>

      {/* Inclusion Section */}
      <section className="relative w-full min-h-screen flex items-center justify-center bg-gray-50">
        <div className="px-6 max-w-4xl mx-auto py-20">
          <h3 className="text-xl md:text-2xl font-medium text-black mb-8">Inclusion</h3>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-semibold mb-12">
            <span className="text-orange-500">Everybody in.</span>
          </h2>
          <p className="text-xl md:text-2xl text-black leading-relaxed">
            Diversity includes. Inclusion empowers. And when we bring everybody in, we can do the best work of our lives
            together. That's why we continue to strengthen our long-standing commitment to efforts such as inclusive
            hiring and development and equitable pay for all.
          </p>
        </div>
      </section>

      {/* Professional and Personal Growth Section */}
      <section className="relative w-full min-h-screen flex items-center justify-center bg-gray-50">
        <div className="px-6 max-w-6xl mx-auto py-20">
          <h3 className="text-xl md:text-2xl font-medium text-black mb-8">Professional and Personal Growth</h3>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-semibold mb-16 leading-tight">
            <span className="text-black">Starting here is</span>
            <br />
            <span className="text-orange-500">just the beginning.</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
            <p className="text-lg md:text-xl text-black leading-relaxed">
              People are at the heart of Next and we want you to thrive. From day one, you'll have the opportunity to
              make meaningful contributions to the big picture. You can set yourself up for success with our career
              development framework, as well as guidance and resources that include course offerings from Next
              University.
            </p>
            <p className="text-lg md:text-xl text-black leading-relaxed">
              Change is a constant throughout your career at Next, and you may choose different ways to grow. You can
              seek even greater depth within your expertise, change scope in your current position, or even explore a
              new opportunity here. Whatever you decide, you'll play the lead role in your growth, and we'll be behind
              you all the way.
            </p>
          </div>
        </div>
      </section>

      {/* Diversity Network Associations Section */}
      <section className="relative w-full py-20 bg-gray-50">
        <div className="px-6 max-w-7xl mx-auto">
          {/* Main Card */}
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-gray-800 via-gray-700 to-gray-600 mb-8">
            <div className="relative z-10 px-8 py-16 text-center">
              <h2 className="text-4xl md:text-5xl font-semibold text-white mb-4">Diversity Network Associations</h2>
              <p className="text-lg md:text-xl text-white/90 mb-12">Welcoming is one thing. Belonging is everything.</p>

              {/* Three Portrait Images */}
              <div className="grid grid-cols-3 gap-0 max-w-4xl mx-auto mb-8">
                <div className="relative aspect-[3/4]">
                  <img src="/professional-woman-smiling.png" alt="Team member" className="w-full h-full object-cover" />
                </div>
                <div className="relative aspect-[3/4]">
                  <img src="/professional-black-woman-with-natural-hair-smiling.jpg" alt="Team member" className="w-full h-full object-cover" />
                  <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
                    <span className="text-white font-semibold text-lg">Black@Next</span>
                  </div>
                </div>
                <div className="relative aspect-[3/4]">
                  <img src="/professional-asian-man-smiling.jpg" alt="Team member" className="w-full h-full object-cover" />
                </div>
              </div>

              <button className="px-8 py-3 bg-white text-black rounded-full font-medium hover:bg-gray-100 transition-colors">
                Learn more
              </button>
            </div>
          </div>

          {/* Shared Values and Benefits Cards */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Shared Values Card */}
            <div className="bg-white rounded-3xl p-8 md:p-12">
              <h3 className="text-3xl md:text-4xl font-semibold text-black mb-4">Shared Values</h3>
              <p className="text-lg md:text-xl text-gray-700 mb-8">
                What you work for should reflect what you stand for.
              </p>
              <div className="grid grid-cols-3 gap-4">
                <div className="aspect-square rounded-2xl overflow-hidden">
                  <img
                    src="/abstract-colorful-art-with-red-and-pink.jpg"
                    alt="Values illustration"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-square rounded-2xl overflow-hidden">
                  <img
                    src="/person-smiling-with-blue-background.jpg"
                    alt="Values illustration"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-square rounded-2xl overflow-hidden">
                  <img
                    src="/person-with-colorful-background-purple.jpg"
                    alt="Values illustration"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <button className="mt-8 px-8 py-3 border-2 border-black text-black rounded-full font-medium hover:bg-black hover:text-white transition-colors">
                Learn more
              </button>
            </div>

            {/* Benefits Card */}
            <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl p-8 md:p-12 relative overflow-hidden">
              <h3 className="text-3xl md:text-4xl font-semibold text-black mb-4">Next Benefits</h3>
              <p className="text-lg md:text-xl text-gray-700 mb-8">Resources that matter. Because you do.</p>
              <div className="relative aspect-video rounded-2xl overflow-hidden">
                <img
                  src="/two-people-collaborating-at-desk.jpg"
                  alt="Benefits illustration"
                  className="w-full h-full object-cover"
                />
              </div>
              <button className="mt-8 px-8 py-3 border-2 border-black text-black rounded-full font-medium hover:bg-black hover:text-white transition-colors">
                Learn more
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section - Viviana */}
      <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img src="/modern-office-campus-with-trees-and-road.jpg" alt="Next campus" className="w-full h-full object-cover" />
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/50" />
        </div>

        {/* Content */}
        <div className="relative z-10 px-6 max-w-4xl mx-auto">
          <blockquote className="space-y-8">
            <p className="text-4xl md:text-5xl lg:text-6xl font-semibold text-white leading-tight text-balance">
              "It feels like we're not just coworkers. We're really like Next family here."
            </p>
            <cite className="block text-lg md:text-xl text-white/90 not-italic">Viviana, Next Support</cite>
            <div className="flex flex-wrap gap-4 pt-4">
              <button className="px-6 py-3 bg-white text-black rounded-full font-medium hover:bg-gray-100 transition-colors">
                Watch the film
              </button>
              <a href="#" className="px-6 py-3 text-white font-medium hover:underline flex items-center gap-2">
                Learn about working in Support & Service
                <span aria-hidden="true">›</span>
              </a>
            </div>
          </blockquote>
        </div>
      </section>

      {/* Work at Next CTA Section */}
      <section className="relative w-full min-h-screen flex items-center justify-center bg-white">
        <div className="px-6 max-w-4xl mx-auto text-center py-20">
          <h3 className="text-xl md:text-2xl font-medium text-black mb-8">Work at Next</h3>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-semibold mb-8 leading-tight">
            <span className="text-blue-600">Join a team and inspire the work.</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-700 mb-12 leading-relaxed">
            See our teams, worldwide locations, and opportunities for students.
          </p>
          <button className="px-8 py-3 border-2 border-black text-black rounded-full font-medium hover:bg-black hover:text-white transition-colors">
            Learn more
          </button>
        </div>
      </section>
    </main>
  )
}
