import Image from "next/image"
import Link from "next/link"
import { Play, ChevronRight, ChevronDown } from "lucide-react"
import ProductNav from "@/components/product-nav"
import VideoControls from "@/components/video-controls"
import ColorSelector from "@/components/color-selector"
import FeatureTabs from "@/components/feature-tabs"
import AppleIcon from "@/components/apple-icon"
import FeatureCard from "@/components/feature-card"

export default function IPhone16Page() {
  return (
    <main className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Trade-in banner */}
      <div className="w-full bg-[#1d1d1f] py-3 text-center text-sm">
        <p className="px-4">
          Get $120–$530 in credit toward iPhone 16 when you trade in iPhone 11 or higher
          <Link href="/shop/buy-iphone" className="text-[#2997ff] hover:underline ml-1">
            Buy <ChevronRight className="inline h-3 w-3" />
          </Link>
        </p>
      </div>

      {/* Product navigation */}
      <ProductNav
        productName="iPhone 16"
        links={[
          { name: "Overview", href: "/product/iphone-16", active: true },
          { name: "Switch from Android to iPhone", href: "/product/iphone-16/switch" },
          { name: "Tech Specs", href: "/product/iphone-16/specs" },
        ]}
      />

      {/* Hero section */}
      <section className="relative w-full overflow-hidden pt-16 pb-24">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h1 className="text-3xl font-medium mb-2">iPhone 16</h1>
          <h2 className="text-5xl font-semibold mb-16 tracking-tight">Powered by Apple Intelligence.</h2>

          <div className="relative mx-auto max-w-4xl">
            <Image
              src="/placeholder.svg?height=600&width=1200"
              alt="iPhone 16 in vibrant colors"
              width={1200}
              height={600}
              className="w-full h-auto"
              priority
            />

            <div className="mt-12">
              <Link
                href="/shop/buy-iphone/iphone-16"
                className="bg-[#0071e3] text-white rounded-full px-8 py-3 text-[17px] font-medium hover:bg-[#0077ed] transition-colors duration-200"
              >
                Buy
              </Link>
            </div>

            <div className="mt-8 text-[#86868b]">
              <p className="text-xl">
                From $799 or $33.29/mo. for 24 mo.<sup>1</sup>
              </p>
              <p className="mt-2">
                Apple Intelligence available now<sup>2</sup>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Color options section */}
      <section className="w-full bg-black py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col md:flex-row gap-12">
            <div className="md:w-1/2 flex flex-col justify-center">
              <h2 className="text-5xl font-semibold tracking-tight mb-8">Vibrant. Colorful. You.</h2>
              <p className="text-xl text-[#86868b]">6.1" iPhone 16 in five stunning colors</p>

              <div className="mt-8">
                <ColorSelector
                  colors={[
                    { name: "Ultramarine", value: "#7c95e6" },
                    { name: "Black", value: "#2d2d2d" },
                    { name: "Teal", value: "#576856" },
                    { name: "Pink", value: "#f4d8e9" },
                    { name: "White", value: "#f9e5c9" },
                  ]}
                  selectedColor="Ultramarine"
                />
              </div>
            </div>

            <div className="md:w-1/2">
              <div className="relative">
                <Image
                  src="/placeholder.svg?height=600&width=800"
                  alt="iPhone 16 color options"
                  width={800}
                  height={600}
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video highlights section */}
      <section className="w-full bg-black py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
            <h2 className="text-5xl font-semibold tracking-tight">See it in action.</h2>
            <Link href="/films/iphone-16" className="text-[#2997ff] hover:underline mt-4 md:mt-0 flex items-center">
              Watch the film <ChevronRight className="ml-1 h-5 w-5" />
            </Link>
          </div>

          <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#0a0a0a]">
            <Image
              src="/placeholder.svg?height=720&width=1280"
              alt="iPhone 16 video thumbnail"
              width={1280}
              height={720}
              className="w-full h-auto"
            />

            <div className="absolute inset-0 flex items-center justify-center">
              <button
                className="flex h-16 w-16 items-center justify-center rounded-full bg-[rgba(0,0,0,0.6)] backdrop-blur-md transition-transform hover:scale-105"
                aria-label="Play video"
              >
                <Play className="h-6 w-6" />
              </button>
            </div>

            <div className="absolute bottom-8 left-0 right-0 flex justify-center">
              <VideoControls currentSlide={2} totalSlides={5} />
            </div>
          </div>
        </div>
      </section>

      {/* Camera Control section */}
      <section className="w-full bg-black py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <h2 className="text-6xl font-semibold tracking-tight mb-4">Camera Control</h2>
            <p className="text-xl text-[#86868b] max-w-3xl mx-auto">
              A new way to capture and create. Just press and hold the dedicated Camera Control button to instantly
              launch the camera app, even when your phone is locked.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <Image
                src="/placeholder.svg?height=800&width=600"
                alt="iPhone 16 Camera Control button"
                width={600}
                height={800}
                className="w-full h-auto rounded-2xl"
              />
            </div>

            <div className="flex flex-col justify-center">
              <h3 className="text-3xl font-semibold mb-6">Instant access to your camera</h3>
              <p className="text-xl text-[#86868b] leading-relaxed mb-8">
                The new Camera Control button gives you quick access to your camera with a simple press. Capture the
                moment without fumbling through apps or unlocking your phone.
              </p>

              <h3 className="text-3xl font-semibold mb-6">Intuitive controls</h3>
              <p className="text-xl text-[#86868b] leading-relaxed">
                Press lightly to focus, press firmly to capture. Swipe to zoom in and out or adjust exposure. It's like
                having a professional camera in your pocket.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* A16 Chip section */}
      <section className="w-full bg-black py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <h2 className="text-6xl font-semibold tracking-tight mb-4">A16 Bionic</h2>
            <p className="text-xl text-[#86868b] max-w-3xl mx-auto">
              Incredible performance. Remarkable efficiency. Ready for Apple Intelligence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div className="border-t border-[#333] pt-8">
              <h3 className="text-3xl font-semibold mb-2">
                5-core GPU <span className="text-[#86868b]">delivers smooth graphics for games and apps</span>
              </h3>
            </div>

            <div className="border-t border-[#333] pt-8">
              <h3 className="text-3xl font-semibold mb-2">
                6-core CPU <span className="text-[#86868b]">handles demanding tasks with ease</span>
              </h3>
            </div>

            <div className="border-t border-[#333] pt-8">
              <h3 className="text-3xl font-semibold mb-2">
                16-core Neural Engine <span className="text-[#86868b]">powers Apple Intelligence features</span>
              </h3>
            </div>

            <div className="border-t border-[#333] pt-8">
              <h3 className="text-3xl font-semibold mb-2">
                All-day battery life <span className="text-[#86868b]">for up to 20 hours of video playback</span>
              </h3>
            </div>
          </div>
        </div>
      </section>

      {/* Model comparison section */}
      <section className="w-full bg-black py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="rounded-2xl overflow-hidden bg-[#0a0a0a] p-6 flex flex-col items-center">
              <Image
                src="/placeholder.svg?height=600&width=400"
                alt="iPhone 16 in Ultramarine"
                width={400}
                height={600}
                className="w-full max-w-[300px] h-auto mb-6"
              />
              <h3 className="text-3xl font-semibold mb-4">iPhone 16</h3>
              <p className="text-xl text-[#86868b] mb-4">
                From $799 or $33.29/mo. for 24 mo.<sup>1</sup>
              </p>
              <div className="flex justify-center space-x-2 mb-4">
                <span className="w-4 h-4 rounded-full bg-[#7c95e6] border border-[#444]"></span>
                <span className="w-4 h-4 rounded-full bg-[#2d2d2d] border border-[#444]"></span>
                <span className="w-4 h-4 rounded-full bg-[#576856] border border-[#444]"></span>
                <span className="w-4 h-4 rounded-full bg-[#f4d8e9] border border-[#444]"></span>
                <span className="w-4 h-4 rounded-full bg-[#f9e5c9] border border-[#444]"></span>
              </div>
              <p className="text-center mb-6">Currently viewing</p>
              <Link href="/shop/buy-iphone/iphone-16" className="text-[#2997ff] hover:underline flex items-center">
                Buy <ChevronRight className="ml-1 h-5 w-5" />
              </Link>
            </div>

            <div className="rounded-2xl overflow-hidden bg-[#0a0a0a] p-6 flex flex-col items-center">
              <Image
                src="/placeholder.svg?height=600&width=400"
                alt="iPhone 16 Pro in Natural Titanium"
                width={400}
                height={600}
                className="w-full max-w-[300px] h-auto mb-6"
              />
              <h3 className="text-3xl font-semibold mb-4">iPhone 16 Pro</h3>
              <p className="text-xl text-[#86868b] mb-4">
                From $999 or $41.62/mo. for 24 mo.<sup>1</sup>
              </p>
              <div className="flex justify-center space-x-2 mb-4">
                <span className="w-4 h-4 rounded-full bg-[#2d2d2d] border border-[#444]"></span>
                <span className="w-4 h-4 rounded-full bg-[#e3e3e0] border border-[#444]"></span>
                <span className="w-4 h-4 rounded-full bg-[#e4d5c9] border border-[#444]"></span>
                <span className="w-4 h-4 rounded-full bg-[#b8a89b] border border-[#444]"></span>
              </div>
              <Link
                href="/product/iphone-16-pro"
                className="bg-[#0071e3] text-white rounded-full px-6 py-2 text-[15px] font-medium hover:bg-[#0077ed] transition-colors duration-200 mb-6"
              >
                Learn more
              </Link>
              <Link href="/shop/buy-iphone/iphone-16-pro" className="text-[#2997ff] hover:underline flex items-center">
                Buy <ChevronRight className="ml-1 h-5 w-5" />
              </Link>
            </div>
          </div>

          <div className="mt-12 flex justify-center">
            <button className="bg-[#1d1d1f] hover:bg-[#2a2a2c] text-white rounded-full px-8 py-3 text-[17px] font-medium transition-colors duration-200 flex items-center">
              Compare all iPhone models <ChevronRight className="ml-2 h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Upgrade section */}
      <section className="w-full bg-black py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16">
            <h2 className="text-6xl font-semibold tracking-tight mb-4">Upgrade to iPhone 16</h2>
            <p className="text-2xl text-[#86868b]">More reasons to make the switch.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FeatureCard
              icon={
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#ff9500] via-[#ff2d55] to-[#af52de] flex items-center justify-center">
                  <AppleIcon className="w-10 h-10 text-black" />
                </div>
              }
              title="Built for Apple Intelligence²"
              description="Powerful features that help you create, communicate, and get things done."
              className="bg-[#0a0a0a] rounded-2xl p-8 flex flex-col items-center text-center"
            />

            <FeatureCard
              icon={<div className="text-[#86868b]">Up to</div>}
              title="20 hours"
              subtitle="video playback"
              className="bg-[#0a0a0a] rounded-2xl p-8 flex flex-col items-center text-center"
            />

            <FeatureCard
              icon={<div className="text-[#86868b]">New</div>}
              title="Camera Control"
              subtitle="Dedicated button for quick access"
              className="bg-[#0a0a0a] rounded-2xl p-8 flex flex-col items-center text-center"
            />
          </div>
        </div>
      </section>

      {/* Design section */}
      <section className="w-full bg-black py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <h2 className="text-6xl font-semibold tracking-tight mb-4">Beautiful design.</h2>
            <h2 className="text-6xl font-semibold tracking-tight mb-8">Built to last.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div>
              <Image
                src="/placeholder.svg?height=800&width=600"
                alt="iPhone 16 design details"
                width={600}
                height={800}
                className="w-full h-auto rounded-2xl mb-8"
              />
              <p className="text-xl text-[#86868b] leading-relaxed">
                iPhone 16 features a durable color-infused glass design with an aluminum frame made from 100% recycled
                materials. The Ceramic Shield front is tougher than any smartphone glass.
              </p>
            </div>

            <div>
              <Image
                src="/placeholder.svg?height=800&width=600"
                alt="iPhone 16 water resistance"
                width={600}
                height={800}
                className="w-full h-auto rounded-2xl mb-8"
              />
              <p className="text-xl text-[#86868b] leading-relaxed">
                With industry-leading IP68 water resistance, iPhone 16 can withstand accidental spills and submersion in
                up to 6 meters of water for up to 30 minutes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Apple Intelligence section */}
      <section className="w-full bg-black py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <h2 className="text-5xl font-semibold tracking-tight mb-6">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#4285f4] via-[#ea4335] to-[#fbbc05]">
                Apple Intelligence.
              </span>
            </h2>
            <h3 className="text-6xl font-semibold tracking-tight">Your personal intelligence system.</h3>
          </div>

          <div className="text-center max-w-4xl mx-auto mb-16">
            <p className="text-xl text-[#86868b] leading-relaxed">
              iPhone 16 is built for Apple Intelligence, which helps you write, express yourself, and get things done
              effortlessly. With groundbreaking privacy protections, it gives you peace of mind that no one else can
              access your data — not even Apple.
            </p>
          </div>

          <div className="mt-16">
            <FeatureTabs
              tabs={[
                { id: "writing", label: "Writing Tools", isActive: true },
                { id: "photos", label: "Photo Capabilities", isActive: false },
                { id: "siri", label: "All-New Siri", isActive: false },
              ]}
            />

            <div className="mt-16 text-center">
              <h3 className="text-3xl font-semibold mb-8">Powerful tools that understand your needs.</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-16">
                <div className="flex flex-col justify-center text-left">
                  <p className="text-xl text-[#86868b] leading-relaxed">
                    Apple Intelligence can help you write the perfect email, summarize long texts, or create
                    personalized responses. It understands context and your personal style to help you communicate more
                    effectively.
                  </p>
                </div>

                <div className="rounded-2xl overflow-hidden bg-[#0a0a0a] aspect-[3/4]">
                  <Image
                    src="/placeholder.svg?height=800&width=600"
                    alt="iPhone 16 showing writing tools"
                    width={600}
                    height={800}
                    className="w-full h-auto"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy section */}
      <section className="w-full bg-black py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <AppleIcon className="w-16 h-16 mx-auto mb-8" />
            <h2 className="text-6xl font-semibold tracking-tight">Privacy. That's iPhone.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div>
              <p className="text-xl leading-relaxed">
                <span className="text-white font-medium">iPhone is designed to protect your information.</span> Face ID
                data never leaves your iPhone and is never backed up to iCloud or anywhere else. iOS and apps are
                designed to minimize the collection of your data.
              </p>
            </div>

            <div>
              <p className="text-xl leading-relaxed">
                <span className="text-white font-medium">Apple Intelligence runs on-device whenever possible.</span>{" "}
                When more processing power is needed, it uses Private Cloud Compute, which is designed to keep your data
                private even when processed on Apple servers.
              </p>
            </div>
          </div>

          <div className="text-center mt-16">
            <Link href="/privacy" className="text-[#2997ff] hover:underline text-xl flex items-center justify-center">
              Learn more about Apple's approach to privacy <ChevronRight className="ml-1 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Ecosystem section */}
      <section className="w-full bg-black py-24">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-6xl font-semibold tracking-tight mb-16">Part of a greater whole.</h2>

          <div className="bg-[#0a0a0a] rounded-2xl p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="flex flex-col justify-center">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-3xl font-semibold">iPhone and Apple Watch</h3>
                  <ChevronDown className="h-6 w-6" />
                </div>

                <p className="text-lg text-[#86868b] leading-relaxed">
                  iPhone and Apple Watch work seamlessly together. Answer calls and messages, control your music, and
                  use Apple Pay right from your wrist. Your health and fitness data syncs automatically between devices,
                  giving you a complete picture of your wellbeing.
                </p>
              </div>

              <div>
                <Image
                  src="/placeholder.svg?height=600&width=800"
                  alt="iPhone 16 with Apple Watch"
                  width={800}
                  height={600}
                  className="w-full h-auto rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Environment section */}
      <section className="w-full bg-black py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <h2 className="text-6xl font-semibold tracking-tight mb-4">Designed with the</h2>
            <h2 className="text-6xl font-semibold tracking-tight">environment in mind.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-full text-[#86868b]"
                >
                  <path
                    d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path d="M12 6V12L16 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-4">100%</h3>
              <p className="text-[#86868b]">recycled aluminum enclosure</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-full text-[#86868b]"
                >
                  <path
                    d="M12 6.00001C10.2006 3.90307 7.19377 3.2551 4.93923 5.17534C2.68468 7.09558 2.36727 10.3061 4.13778 12.5772C5.60984 14.4654 10.0648 18.4479 11.5249 19.7369C11.6882 19.8811 11.7699 19.9532 11.8652 19.9815C11.9483 20.0062 12.0393 20.0062 12.1225 19.9815C12.2178 19.9532 12.2994 19.8811 12.4628 19.7369C13.9229 18.4479 18.3778 14.4654 19.8499 12.5772C21.6204 10.3061 21.3417 7.07538 19.0484 5.17534C16.7551 3.2753 13.7994 3.90307 12 6.00001Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-4">Rare earth magnets</h3>
              <p className="text-[#86868b]">100% recycled in all magnets</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-full text-[#86868b]"
                >
                  <path
                    d="M9.5 3.5H14.5M5.5 7.5H18.5M5.5 7.5C4.39543 7.5 3.5 8.39543 3.5 9.5V18.5C3.5 19.6046 4.39543 20.5 5.5 20.5H18.5C19.6046 20.5 20.5 19.6046 20.5 18.5V9.5C20.5 8.39543 19.6046 7.5 18.5 7.5M12 16.5V11.5M14.5 14L9.5 14"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-4">Plastic-free packaging</h3>
              <p className="text-[#86868b]">100% fiber-based</p>
            </div>
          </div>

          <div className="text-center mt-16">
            <Link
              href="/environment"
              className="text-[#2997ff] hover:underline text-xl flex items-center justify-center"
            >
              Learn more about Apple's environmental efforts <ChevronRight className="ml-1 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer notes */}
      <section className="w-full bg-black py-12 text-[#86868b] text-xs">
        <div className="mx-auto max-w-7xl px-6">
          <ol className="list-decimal pl-4 space-y-2">
            <li>
              Monthly pricing is after trade-in and requires a 24-month installment loan with 0% APR. Trade-in values
              will vary based on the condition, year, and configuration of your eligible trade-in device.
            </li>
            <li>
              Apple Intelligence features will be available in English (U.S.) first, with additional languages and
              regions to follow. Some features require iOS 18.1 or later.
            </li>
          </ol>
        </div>
      </section>
    </main>
  )
}
