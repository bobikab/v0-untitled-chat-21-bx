import Link from "next/link"
import Navigation from "@/components/navigation"
import CountrySelector from "@/components/country-selector"

export default function HelpMeChoosePage() {
  return (
    <main className="min-h-screen bg-white text-[#1d1d1f]">
      <CountrySelector />
      <Navigation />

      {/* Hero section */}
      <section className="w-full bg-[#f5f5f7] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-5xl md:text-6xl font-semibold tracking-tight mb-6">Help me choose.</h1>
          <p className="text-xl md:text-2xl text-[#86868b] max-w-2xl">
            Answer a few questions to find the best Mac for you.
          </p>
        </div>
      </section>

      {/* Questionnaire section */}
      <section className="w-full py-16">
        <div className="max-w-3xl mx-auto px-6">
          <div className="bg-[#f5f5f7] rounded-3xl p-8 mb-12">
            <h2 className="text-2xl font-semibold mb-6">What will you use your Mac for?</h2>

            <div className="space-y-4">
              <div className="bg-white rounded-xl p-6 cursor-pointer hover:shadow-md transition-shadow duration-200">
                <div className="flex items-center">
                  <div className="w-6 h-6 border-2 border-[#0071e3] rounded-full mr-4 flex items-center justify-center">
                    <div className="w-3 h-3 bg-[#0071e3] rounded-full"></div>
                  </div>
                  <span className="text-lg">Everyday use (browsing, email, social media)</span>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 cursor-pointer hover:shadow-md transition-shadow duration-200">
                <div className="flex items-center">
                  <div className="w-6 h-6 border-2 border-[#d2d2d7] rounded-full mr-4"></div>
                  <span className="text-lg">School or university work</span>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 cursor-pointer hover:shadow-md transition-shadow duration-200">
                <div className="flex items-center">
                  <div className="w-6 h-6 border-2 border-[#d2d2d7] rounded-full mr-4"></div>
                  <span className="text-lg">Professional creative work (photo, video, design)</span>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 cursor-pointer hover:shadow-md transition-shadow duration-200">
                <div className="flex items-center">
                  <div className="w-6 h-6 border-2 border-[#d2d2d7] rounded-full mr-4"></div>
                  <span className="text-lg">Business and productivity</span>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 cursor-pointer hover:shadow-md transition-shadow duration-200">
                <div className="flex items-center">
                  <div className="w-6 h-6 border-2 border-[#d2d2d7] rounded-full mr-4"></div>
                  <span className="text-lg">Gaming and entertainment</span>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 cursor-pointer hover:shadow-md transition-shadow duration-200">
                <div className="flex items-center">
                  <div className="w-6 h-6 border-2 border-[#d2d2d7] rounded-full mr-4"></div>
                  <span className="text-lg">Software development</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#f5f5f7] rounded-3xl p-8 mb-12">
            <h2 className="text-2xl font-semibold mb-6">How important is portability to you?</h2>

            <div className="space-y-4">
              <div className="bg-white rounded-xl p-6 cursor-pointer hover:shadow-md transition-shadow duration-200">
                <div className="flex items-center">
                  <div className="w-6 h-6 border-2 border-[#0071e3] rounded-full mr-4 flex items-center justify-center">
                    <div className="w-3 h-3 bg-[#0071e3] rounded-full"></div>
                  </div>
                  <span className="text-lg">Very important - I'll take it everywhere</span>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 cursor-pointer hover:shadow-md transition-shadow duration-200">
                <div className="flex items-center">
                  <div className="w-6 h-6 border-2 border-[#d2d2d7] rounded-full mr-4"></div>
                  <span className="text-lg">Somewhat important - I'll move it occasionally</span>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 cursor-pointer hover:shadow-md transition-shadow duration-200">
                <div className="flex items-center">
                  <div className="w-6 h-6 border-2 border-[#d2d2d7] rounded-full mr-4"></div>
                  <span className="text-lg">Not important - It will stay in one place</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#f5f5f7] rounded-3xl p-8">
            <h2 className="text-2xl font-semibold mb-6">What's your budget range?</h2>

            <div className="space-y-4">
              <div className="bg-white rounded-xl p-6 cursor-pointer hover:shadow-md transition-shadow duration-200">
                <div className="flex items-center">
                  <div className="w-6 h-6 border-2 border-[#d2d2d7] rounded-full mr-4"></div>
                  <span className="text-lg">Under $1000</span>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 cursor-pointer hover:shadow-md transition-shadow duration-200">
                <div className="flex items-center">
                  <div className="w-6 h-6 border-2 border-[#0071e3] rounded-full mr-4 flex items-center justify-center">
                    <div className="w-3 h-3 bg-[#0071e3] rounded-full"></div>
                  </div>
                  <span className="text-lg">$1000 - $1500</span>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 cursor-pointer hover:shadow-md transition-shadow duration-200">
                <div className="flex items-center">
                  <div className="w-6 h-6 border-2 border-[#d2d2d7] rounded-full mr-4"></div>
                  <span className="text-lg">$1500 - $2000</span>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 cursor-pointer hover:shadow-md transition-shadow duration-200">
                <div className="flex items-center">
                  <div className="w-6 h-6 border-2 border-[#d2d2d7] rounded-full mr-4"></div>
                  <span className="text-lg">$2000+</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 flex justify-center">
            <Link
              href="/shop/help-me-choose/results"
              className="bg-[#0071e3] text-white rounded-full px-8 py-3 text-lg font-medium hover:bg-[#0077ed] transition-colors duration-200"
            >
              See my results
            </Link>
          </div>
        </div>
      </section>

      {/* Steve's quote */}
      <section className="w-full py-16 bg-[#f5f5f7]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="text-2xl leading-relaxed italic mb-4">
            "It's really hard to design products by focus groups. A lot of times, people don't know what they want until
            you show it to them."
          </p>
          <p className="text-lg">— Steve Jobs</p>
        </div>
      </section>
    </main>
  )
}
