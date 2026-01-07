import CountrySelector from "@/components/country-selector"
import Navigation from "@/components/navigation"
import AppleFooter from "@/components/apple-footer"

export default function FinancingPage() {
  return (
    <main className="min-h-screen bg-white text-[#1d1d1f]">
      <CountrySelector />
      <Navigation forceWhite={true} />

      {/* Main Content */}
      <div className="max-w-[980px] mx-auto px-6 pt-20 pb-16">
        {/* Hero Section */}
        <div className="text-center mb-20">
          <h1 className="text-[56px] leading-[1.07] font-semibold tracking-[-0.005em] mb-6 max-w-4xl mx-auto">
            More ways than ever to pay for the Apple products you love.
          </h1>
          <p className="text-[21px] leading-[1.38] font-normal text-[#1d1d1f] max-w-3xl mx-auto">
            Pay in full with your Apple Card or choose an Apple financing option that works for you. And if you're
            buying a new iPhone, you can also pay monthly with your carrier and take advantage of special deals.
            <sup className="text-[14px]">1</sup>
          </p>
        </div>

        {/* Apple Card Monthly Installments Section */}
        <div className="text-center mb-16">
          <h2 className="text-[40px] leading-[1.1] font-semibold tracking-[-0.003em] mb-8">
            Apple Card Monthly Installments
          </h2>

          {/* Gradient Text */}
          <div className="text-[56px] leading-[1.07] font-semibold tracking-[-0.005em] max-w-4xl mx-auto">
            <span
              className="bg-gradient-to-r from-purple-500 via-pink-500 via-orange-500 to-yellow-500 bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, #8B5CF6 0%, #EC4899 25%, #F97316 50%, #EAB308 75%, #F59E0B 100%)",
              }}
            >
              Pay for your new Apple products over time, interest-free when you choose to check out with Apple Card
              Monthly Installments
            </span>
            <sup className="text-[32px] text-yellow-500">1</sup>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="mb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {/* 3% Cash Back */}
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 border-2 border-black rounded-xl flex items-center justify-center">
                <span className="text-2xl font-semibold">3%</span>
              </div>
              <h3 className="text-[28px] leading-[1.14] font-semibold tracking-[-0.003em] mb-2">
                Get 3% Daily Cash back.
              </h3>
              <p className="text-[28px] leading-[1.14] font-semibold tracking-[-0.003em]">All up front.</p>
            </div>

            {/* Trade In */}
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 border-2 border-black rounded-xl flex items-center justify-center">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z" />
                </svg>
              </div>
              <h3 className="text-[28px] leading-[1.14] font-semibold tracking-[-0.003em] mb-2">
                Trade in your current device.
              </h3>
              <p className="text-[28px] leading-[1.14] font-semibold tracking-[-0.003em]">
                Pay even less per month.<sup className="text-[14px]">2</sup>
              </p>
            </div>

            {/* Only at Apple */}
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 border-2 border-black rounded-xl flex items-center justify-center">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
              </div>
              <h3 className="text-[28px] leading-[1.14] font-semibold tracking-[-0.003em]">Only at Apple.</h3>
            </div>
          </div>

          {/* Call-to-action Heading */}
          <div className="text-center mb-16">
            <h2 className="text-[40px] leading-[1.1] font-semibold tracking-[-0.003em] mb-2">Start shopping with</h2>
            <h2 className="text-[40px] leading-[1.1] font-semibold tracking-[-0.003em]">
              Apple Card Monthly Installments today.
            </h2>
          </div>

          {/* Product Showcase */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* iPhones */}
            <div className="text-center">
              <img
                src="/placeholder.svg?height=300&width=400"
                alt="iPhone collection"
                className="w-full h-[300px] object-contain mb-4"
              />
            </div>

            {/* Mac Products */}
            <div className="text-center">
              <img
                src="/placeholder.svg?height=300&width=400"
                alt="Mac collection"
                className="w-full h-[300px] object-contain mb-4"
              />
            </div>

            {/* Apple Watch */}
            <div className="text-center">
              <img
                src="/placeholder.svg?height=300&width=400"
                alt="Apple Watch collection"
                className="w-full h-[300px] object-contain mb-4"
              />
            </div>
          </div>
        </div>

        {/* Apple Card Benefits Section */}
        <div className="bg-white py-20">
          <div className="max-w-[980px] mx-auto px-6">
            {/* Apple Card Benefits Heading */}
            <div className="text-center mb-16">
              <h2 className="text-[56px] leading-[1.07] font-semibold tracking-[-0.005em] mb-8 max-w-4xl mx-auto">
                Buying with Apple Card gives you all these great benefits, too.
              </h2>
            </div>

            {/* Benefits Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
              {/* Left Column */}
              <div className="space-y-8">
                <div>
                  <p className="text-[21px] leading-[1.38] font-normal text-[#1d1d1f]">
                    Unlimited Daily Cash back with every purchase, including 3% at Apple and 2% when you use Apple Card
                    with Apple Pay.
                  </p>
                </div>
                <div>
                  <p className="text-[21px] leading-[1.38] font-normal text-[#1d1d1f]">
                    No fees.<sup className="text-[14px]">5</sup> Not even hidden ones.
                  </p>
                </div>
                <div>
                  <p className="text-[21px] leading-[1.38] font-normal text-[#1d1d1f]">
                    The privacy and security you expect from iPhone.
                  </p>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-8">
                <div>
                  <p className="text-[21px] leading-[1.38] font-normal text-[#1d1d1f]">
                    An Apple-designed titanium card that can be used anywhere Mastercard is accepted.
                  </p>
                </div>
                <div>
                  <p className="text-[21px] leading-[1.38] font-normal text-[#1d1d1f]">
                    See if you're approved without impacting your credit score.<sup className="text-[14px]">6</sup>
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="text-center space-y-4">
              <div>
                <a href="#" className="text-[21px] text-[#0066cc] hover:underline">
                  Apply for Apple Card Now ›
                </a>
              </div>
              <div>
                <a href="#" className="text-[21px] text-[#0066cc] hover:underline">
                  Learn more ›
                </a>
              </div>
            </div>

            {/* iPhone Mockup */}
            <div className="flex justify-center mt-16">
              <img
                src="/placeholder.svg?height=400&width=300"
                alt="iPhone showing Apple Wallet"
                className="w-[300px] h-[400px] object-contain"
              />
            </div>
          </div>
        </div>

        {/* Carrier Financing Section */}
        <div className="bg-white">
          {/* Purple Banner */}
          <div className="bg-gradient-to-r from-purple-400 to-purple-600 py-4">
            <div className="max-w-[980px] mx-auto px-6">
              <p className="text-center text-white text-[17px] leading-[1.47] font-normal">
                <strong>Already have Apple Card?</strong> There's no additional application needed. Just choose Apple
                Card Monthly Installments when you check out.
              </p>
            </div>
          </div>

          <div className="py-20">
            <div className="max-w-[980px] mx-auto px-6">
              {/* Carrier Financing Options */}
              <div className="text-center mb-16">
                <p className="text-[17px] leading-[1.47] font-normal text-[#86868b] mb-4">Carrier Financing Options</p>
                <h2 className="text-[56px] leading-[1.07] font-semibold tracking-[-0.005em] mb-8 max-w-4xl mx-auto">
                  Buying an iPhone at Apple always pays off.
                </h2>
                <p className="text-[21px] leading-[1.38] font-normal text-[#1d1d1f] max-w-3xl mx-auto">
                  Enjoy the perks of shopping at Apple and the ease of financing through your carrier. Whether you're
                  online or in person at an Apple Store, we can help you compare options, trade in your current
                  smartphone, and activate your new iPhone.
                </p>
              </div>

              {/* Carrier Logos */}
              <div className="flex justify-center items-center space-x-12 mb-20">
                <img src="/placeholder.svg?height=60&width=120&T+logo=" alt="AT&T" className="h-12 object-contain" />
                <img src="/placeholder.svg?height=60&width=120" alt="boost mobile" className="h-12 object-contain" />
                <img src="/placeholder.svg?height=60&width=120" alt="T-Mobile" className="h-12 object-contain" />
                <img src="/placeholder.svg?height=60&width=120" alt="Verizon" className="h-12 object-contain" />
              </div>

              {/* Carrier Deals Section */}
              <div className="text-center mb-16">
                <h3 className="text-[56px] leading-[1.07] font-semibold tracking-[-0.005em] mb-8">Carrier Deals</h3>
                <p className="text-[21px] leading-[1.38] font-normal text-[#1d1d1f] max-w-3xl mx-auto mb-8">
                  Get up to $800–$1000 in credit on a new iPhone with AT&T, Boost Mobile, T-Mobile, or Verizon. Trade-in
                  may be required.<sup className="text-[14px]">†</sup>
                </p>
                <div>
                  <a href="#" className="text-[21px] text-[#0066cc] hover:underline">
                    Find your deal ›
                  </a>
                </div>
              </div>

              {/* iPhone with Carrier Apps */}
              <div className="flex justify-center mb-20">
                <img
                  src="/placeholder.svg?height=500&width=300"
                  alt="iPhone showing carrier apps"
                  className="w-[300px] h-[500px] object-contain"
                />
              </div>

              {/* Apple Pay Section */}
              <div className="text-center py-20 bg-white">
                <div className="mb-8">
                  <svg className="w-16 h-8 mx-auto mb-8" fill="currentColor" viewBox="0 0 64 32">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                    <text x="24" y="20" className="text-[14px] font-normal" fill="currentColor">
                      Pay
                    </text>
                  </svg>
                </div>

                <h2 className="text-[56px] leading-[1.07] font-semibold tracking-[-0.005em] mb-8 max-w-4xl mx-auto">
                  Get it now. Pay for it later.
                </h2>

                <p className="text-[21px] leading-[1.38] font-normal text-[#1d1d1f] max-w-4xl mx-auto mb-12">
                  When you use iPhone and iPad to shop online and in apps, you can make flexible, timely payments with
                  buy now, pay later options like Affirm or Klarna.<sup className="text-[14px]">*</sup> Just select
                  "Other Cards & Pay Later Options" at checkout with Apple Pay to get started.
                </p>

                {/* Payment Provider Logos */}
                <div className="flex justify-center items-center space-x-12">
                  <div className="flex items-center">
                    <span className="text-[32px] font-bold text-blue-600">affirm</span>
                    <div className="w-8 h-8 bg-blue-600 rounded-full ml-2"></div>
                  </div>
                  <div>
                    <span className="text-[32px] font-bold text-pink-500">Klarna</span>
                  </div>
                </div>
              </div>

              {/* Help Section */}
              <div className="text-center py-20 bg-white">
                <div className="mb-8">
                  <svg
                    className="w-16 h-16 mx-auto text-gray-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                      transform="translate(3, -3)"
                    />
                  </svg>
                </div>

                <h2 className="text-[56px] leading-[1.07] font-semibold tracking-[-0.005em] mb-8">Need some help?</h2>

                <p className="text-[21px] leading-[1.38] font-normal text-[#1d1d1f] mb-8">
                  Chat now, call 1-800-MY-APPLE, or{" "}
                  <a href="#" className="text-[#0066cc] hover:underline">
                    find a store ›
                  </a>
                </p>

                <div className="flex justify-center">
                  <button className="bg-[#0071e3] hover:bg-[#0077ed] text-white px-8 py-4 rounded-full text-[17px] font-normal flex items-center space-x-2">
                    <span>Chat now</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <AppleFooter />
    </main>
  )
}
