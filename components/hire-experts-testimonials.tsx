import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Image from "next/image"

export default function HireExpertsTestimonials() {
  return (
    <div className="bg-[#f5f5f7] py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-8">
        <h2 className="text-center text-5xl font-semibold tracking-tight text-[#1d1d1f] lg:text-6xl mb-16">
          Real customers, real results
        </h2>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          {/* Top Section */}
          <div className="p-8 lg:p-12">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              {/* Left - Company Info */}
              <div>
                <div className="flex items-center gap-4 mb-8">
                  <div className="flex items-center gap-3">
                    <div className="font-bold text-2xl text-[#1d1d1f]">U Wondersauce</div>
                    <span className="text-2xl text-[#6e6e73]">×</span>
                    <div className="font-bold text-2xl text-[#1d1d1f]">GRUBHUB</div>
                  </div>
                </div>

                <div className="flex items-start gap-4 mb-8">
                  <div className="w-16 h-16 rounded-full bg-gray-200 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg text-[#1d1d1f]">Charlie Streit</h3>
                    <p className="text-sm text-[#6e6e73]">Senior Associate Producer, Grubhub</p>
                  </div>
                </div>
              </div>

              {/* Right - Testimonial */}
              <div className="flex flex-col justify-center">
                <blockquote className="text-lg leading-relaxed text-[#1d1d1f] mb-6">
                  "Wondersauce was the ultimate complementary partner, building a web experience around our goals and
                  really making our vision come to life quickly. We were thrilled with the overall execution of the
                  experience from Wondersauce."
                </blockquote>
                <Button
                  variant="ghost"
                  className="w-fit text-[#0071e3] hover:text-[#0077ed] hover:bg-transparent p-0 h-auto font-medium"
                >
                  Read story
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Bottom - Screenshot */}
          <div className="relative aspect-[16/9] bg-gradient-to-br from-orange-400 to-orange-500">
            <Image
              src="/grubhub-campaign-design-with-burger-and-branding-o.jpg"
              alt="Grubhub 2022 Delivered campaign"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
