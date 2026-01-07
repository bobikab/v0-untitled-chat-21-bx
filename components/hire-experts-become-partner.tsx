import { Button } from "@/components/ui/button"
import { CheckCircle2 } from "lucide-react"

export default function HireExpertsBecomePartner() {
  return (
    <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-8 lg:py-32">
      <div className="grid gap-16 lg:grid-cols-2 lg:gap-20 items-center">
        {/* Left Content */}
        <div>
          <h2 className="text-5xl font-semibold tracking-tight text-[#1d1d1f] lg:text-6xl text-balance">
            Become a <span className="text-[#0071e3]">Certified</span> Partner
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-[#6e6e73]">
            Join the growing network of Certified Webflow Partners — find and win new clients, connect with a thriving
            community, get access to exclusive events and training, and get listed in our partner directory.
          </p>
          <Button
            size="lg"
            className="mt-8 bg-[#0071e3] hover:bg-[#0077ed] text-white rounded-full px-6 h-12 text-base font-medium"
          >
            Apply now
          </Button>
        </div>

        {/* Right Dashboard Preview */}
        <div className="relative">
          {/* Welcome Card */}
          <div className="relative z-10 bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-[#0071e3]/10 flex items-center justify-center">
                <div className="w-6 h-6 rounded-full bg-[#0071e3]" />
              </div>
              <div>
                <h3 className="font-semibold text-[#1d1d1f]">Starlight Studio</h3>
                <p className="text-sm text-[#6e6e73]">View profile</p>
              </div>
            </div>

            <h4 className="text-xl font-semibold text-[#1d1d1f] mb-4">Welcome to your Partner Hub!</h4>
            <p className="text-sm text-[#6e6e73] mb-4">
              Sell 400 points worth of site plans and showcase three sites on your profile to unlock your Certified
              Partner badge.
            </p>
            <p className="text-sm font-medium text-[#1d1d1f] mb-3">
              Start enjoying the following benefits immediately:
            </p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-center gap-2 text-sm text-[#6e6e73]">
                <CheckCircle2 className="w-4 h-4 text-[#0071e3]" />
                <span>Early beta access</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-[#6e6e73]">
                <CheckCircle2 className="w-4 h-4 text-[#0071e3]" />
                <span>Prioritized support</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-[#6e6e73]">
                <CheckCircle2 className="w-4 h-4 text-[#0071e3]" />
                <span>Partner community access</span>
              </li>
            </ul>
            <Button className="w-full bg-[#0071e3] hover:bg-[#0077ed] text-white rounded-lg h-11">
              Go to your Partner Hub
            </Button>
          </div>

          {/* Badge Card - Positioned behind */}
          <div className="absolute top-8 -right-8 w-72 h-72 bg-gradient-to-br from-[#0a1929] to-[#1a2332] rounded-2xl shadow-xl flex items-center justify-center">
            <div className="relative">
              {/* Glowing badge icon */}
              <div className="w-40 h-40 relative">
                <div className="absolute inset-0 bg-[#0071e3]/20 rounded-full blur-2xl" />
                <svg
                  viewBox="0 0 100 100"
                  className="w-full h-full relative z-10"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M50 5L57 25L77 20L67 38L85 50L67 62L77 80L57 75L50 95L43 75L23 80L33 62L15 50L33 38L23 20L43 25L50 5Z"
                    stroke="#0071e3"
                    strokeWidth="2"
                    fill="none"
                    className="drop-shadow-[0_0_10px_rgba(0,113,227,0.5)]"
                  />
                  <path
                    d="M35 50L45 60L65 40"
                    stroke="#0071e3"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="drop-shadow-[0_0_10px_rgba(0,113,227,0.5)]"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Progress indicator on the right */}
          <div className="absolute -right-16 top-1/2 -translate-y-1/2 hidden xl:block">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#0071e3] flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-white" />
                </div>
                <div className="text-sm">
                  <div className="font-medium text-[#1d1d1f]">Certified Partner</div>
                  <div className="text-[#6e6e73]">Points this year</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
