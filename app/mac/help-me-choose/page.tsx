import Image from "next/image"
import Link from "next/link"
import Navigation from "@/components/navigation"
import CountrySelector from "@/components/country-selector"

export default function HelpMeChoosePage() {
  return (
    <main className="min-h-screen bg-white text-[#1d1d1f]">
      <CountrySelector />
      <Navigation />

      {/* Hero section */}
      <section className="w-full bg-white py-16">
        <div className="max-w-[980px] mx-auto px-4 sm:px-6">
          <h1 className="text-5xl font-semibold tracking-tight mb-6">Help me choose.</h1>
        </div>
      </section>

      {/* Main content */}
      <section className="w-full bg-[#f5f5f7] py-12">
        <div className="max-w-[980px] mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
            <div className="p-12">
              <h2 className="text-3xl font-semibold mb-8">Answer a few questions to find the best Mac for you.</h2>

              <div className="space-y-8">
                {/* Question 1 */}
                <div>
                  <h3 className="text-xl font-medium mb-4">What will you use your Mac for?</h3>
                  <div className="space-y-3">
                    <div className="bg-[#f5f5f7] rounded-lg p-4 flex items-center cursor-pointer hover:bg-[#f0f0f0] transition-colors">
                      <div className="w-6 h-6 border-2 border-[#0071e3] rounded-full mr-4 flex items-center justify-center">
                        <div className="w-3 h-3 bg-[#0071e3] rounded-full"></div>
                      </div>
                      <span>Everyday use (browsing, email, photos)</span>
                    </div>

                    <div className="bg-[#f5f5f7] rounded-lg p-4 flex items-center cursor-pointer hover:bg-[#f0f0f0] transition-colors">
                      <div className="w-6 h-6 border-2 border-[#d2d2d7] rounded-full mr-4"></div>
                      <span>School or university work</span>
                    </div>

                    <div className="bg-[#f5f5f7] rounded-lg p-4 flex items-center cursor-pointer hover:bg-[#f0f0f0] transition-colors">
                      <div className="w-6 h-6 border-2 border-[#d2d2d7] rounded-full mr-4"></div>
                      <span>Professional creative work (photo, video, design)</span>
                    </div>

                    <div className="bg-[#f5f5f7] rounded-lg p-4 flex items-center cursor-pointer hover:bg-[#f0f0f0] transition-colors">
                      <div className="w-6 h-6 border-2 border-[#d2d2d7] rounded-full mr-4"></div>
                      <span>Business and productivity</span>
                    </div>
                  </div>
                </div>

                {/* Question 2 */}
                <div>
                  <h3 className="text-xl font-medium mb-4">How important is portability to you?</h3>
                  <div className="space-y-3">
                    <div className="bg-[#f5f5f7] rounded-lg p-4 flex items-center cursor-pointer hover:bg-[#f0f0f0] transition-colors">
                      <div className="w-6 h-6 border-2 border-[#0071e3] rounded-full mr-4 flex items-center justify-center">
                        <div className="w-3 h-3 bg-[#0071e3] rounded-full"></div>
                      </div>
                      <span>Very important - I'll take it everywhere</span>
                    </div>

                    <div className="bg-[#f5f5f7] rounded-lg p-4 flex items-center cursor-pointer hover:bg-[#f0f0f0] transition-colors">
                      <div className="w-6 h-6 border-2 border-[#d2d2d7] rounded-full mr-4"></div>
                      <span>Somewhat important - I'll move it occasionally</span>
                    </div>

                    <div className="bg-[#f5f5f7] rounded-lg p-4 flex items-center cursor-pointer hover:bg-[#f0f0f0] transition-colors">
                      <div className="w-6 h-6 border-2 border-[#d2d2d7] rounded-full mr-4"></div>
                      <span>Not important - It will stay in one place</span>
                    </div>
                  </div>
                </div>

                {/* Question 3 */}
                <div>
                  <h3 className="text-xl font-medium mb-4">What's your budget range?</h3>
                  <div className="space-y-3">
                    <div className="bg-[#f5f5f7] rounded-lg p-4 flex items-center cursor-pointer hover:bg-[#f0f0f0] transition-colors">
                      <div className="w-6 h-6 border-2 border-[#d2d2d7] rounded-full mr-4"></div>
                      <span>Under $1000</span>
                    </div>

                    <div className="bg-[#f5f5f7] rounded-lg p-4 flex items-center cursor-pointer hover:bg-[#f0f0f0] transition-colors">
                      <div className="w-6 h-6 border-2 border-[#0071e3] rounded-full mr-4 flex items-center justify-center">
                        <div className="w-3 h-3 bg-[#0071e3] rounded-full"></div>
                      </div>
                      <span>$1000 - $1500</span>
                    </div>

                    <div className="bg-[#f5f5f7] rounded-lg p-4 flex items-center cursor-pointer hover:bg-[#f0f0f0] transition-colors">
                      <div className="w-6 h-6 border-2 border-[#d2d2d7] rounded-full mr-4"></div>
                      <span>$1500 - $2000</span>
                    </div>

                    <div className="bg-[#f5f5f7] rounded-lg p-4 flex items-center cursor-pointer hover:bg-[#f0f0f0] transition-colors">
                      <div className="w-6 h-6 border-2 border-[#d2d2d7] rounded-full mr-4"></div>
                      <span>$2000+</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-12 flex justify-center">
                <Link
                  href="/mac/help-me-choose/results"
                  className="bg-[#0071e3] text-white rounded-full px-8 py-3 text-sm font-medium hover:bg-[#0077ed] transition-colors duration-200"
                >
                  See my results
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-12 flex justify-center">
            <Image
              src="/placeholder.svg?height=400&width=800"
              alt="Mac lineup"
              width={800}
              height={400}
              className="w-full max-w-3xl h-auto"
            />
          </div>
        </div>
      </section>
    </main>
  )
}
