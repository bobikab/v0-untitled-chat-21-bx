import Image from "next/image"
import Link from "next/link"
import { Pause, ChevronRight, Plus, ChevronDown } from "lucide-react"
import ProductNav from "@/components/product-nav"
import VideoControls from "@/components/video-controls"
import ColorSelector from "@/components/color-selector"
import FeatureTabs from "@/components/feature-tabs"
import AppleIcon from "@/components/apple-icon"
import FeatureCard from "@/components/feature-card"

export default function IPhoneProductPage() {
  return (
    <main className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Trade-in banner */}
      <div className="w-full bg-[#1d1d1f] py-3 text-center text-sm">
        <p className="px-4">
          Get $170–$630 in credit toward iPhone 16 or iPhone 16 Pro when you trade in iPhone 12 or higher
          <Link href="/shop/buy-iphone" className="text-[#2997ff] hover:underline ml-1">
            Buy <ChevronRight className="inline h-3 w-3" />
          </Link>
        </p>
      </div>

      {/* Product navigation */}
      <ProductNav
        productName="iPhone 16 Pro"
        links={[
          { name: "Overview", href: "/product/iphone-16-pro", active: true },
          { name: "Switch from Android to iPhone", href: "/product/iphone-16-pro/switch" },
          { name: "Tech Specs", href: "/product/iphone-16-pro/specs" },
        ]}
      />

      {/* Hero section */}
      <section className="relative w-full overflow-hidden pt-16 pb-24">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h1 className="text-3xl font-medium mb-2">iPhone 16 Pro</h1>
          <h2 className="text-5xl font-semibold mb-16 tracking-tight">Built for Apple Intelligence.</h2>

          <div className="relative mx-auto max-w-4xl">
            <Image
              src="/placeholder.svg?height=600&width=1200"
              alt="iPhone 16 Pro with glowing PRO text"
              width={1200}
              height={600}
              className="w-full h-auto"
              priority
            />

            <div className="mt-12">
              <Link
                href="/shop/buy-iphone/iphone-16-pro"
                className="bg-[#0071e3] text-white rounded-full px-8 py-3 text-[17px] font-medium hover:bg-[#0077ed] transition-colors duration-200"
              >
                Buy
              </Link>
            </div>

            <div className="mt-8 text-[#86868b]">
              <p className="text-xl">
                From $999 or $41.62/mo. for 24 mo.<sup>1</sup>
              </p>
              <p className="mt-2">
                Apple Intelligence available now<sup>2</sup>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Video highlights section */}
      <section className="w-full bg-black py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
            <h2 className="text-5xl font-semibold tracking-tight">Get the highlights.</h2>
            <Link href="/films/iphone-16-pro" className="text-[#2997ff] hover:underline mt-4 md:mt-0 flex items-center">
              Watch the film <ChevronRight className="ml-1 h-5 w-5" />
            </Link>
          </div>

          <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#0a0a0a]">
            <Image
              src="/placeholder.svg?height=720&width=1280"
              alt="iPhone 16 Pro video thumbnail"
              width={1280}
              height={720}
              className="w-full h-auto"
            />

            <div className="absolute inset-0 flex items-center justify-center">
              <button
                className="flex h-16 w-16 items-center justify-center rounded-full bg-[rgba(0,0,0,0.6)] backdrop-blur-md transition-transform hover:scale-105"
                aria-label="Play video"
              >
                <Pause className="h-6 w-6" />
              </button>
            </div>

            <div className="absolute bottom-8 left-0 right-0 flex justify-center">
              <VideoControls currentSlide={4} totalSlides={7} />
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
              <p className="text-center mb-6">Currently viewing</p>
              <Link href="/shop/buy-iphone/iphone-16-pro" className="text-[#2997ff] hover:underline flex items-center">
                Buy <ChevronRight className="ml-1 h-5 w-5" />
              </Link>
            </div>

            <div className="rounded-2xl overflow-hidden bg-[#0a0a0a] p-6 flex flex-col items-center">
              <Image
                src="/placeholder.svg?height=600&width=400"
                alt="iPhone 16 in Blue"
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
                <span className="w-4 h-4 rounded-full bg-[#f9e5c9] border border-[#444]"></span>
                <span className="w-4 h-4 rounded-full bg-[#f4d8e9] border border-[#444]"></span>
                <span className="w-4 h-4 rounded-full bg-[#576856] border border-[#444]"></span>
              </div>
              <Link
                href="/product/iphone-16"
                className="bg-[#0071e3] text-white rounded-full px-6 py-2 text-[15px] font-medium hover:bg-[#0077ed] transition-colors duration-200 mb-6"
              >
                Learn more
              </Link>
              <Link href="/shop/buy-iphone/iphone-16" className="text-[#2997ff] hover:underline flex items-center">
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
            <h2 className="text-6xl font-semibold tracking-tight mb-4">There's never been</h2>
            <h2 className="text-6xl font-semibold tracking-tight mb-8">a better time to upgrade.</h2>
            <p className="text-2xl text-[#86868b]">
              A few ways <span className="text-white">iPhone 16 Pro</span> gives you more.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FeatureCard
              icon={
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#ff9500] via-[#ff2d55] to-[#af52de] flex items-center justify-center">
                  <AppleIcon className="w-10 h-10 text-black" />
                </div>
              }
              title="Built for Apple Intelligence²"
              description=""
              className="bg-[#0a0a0a] rounded-2xl p-8 flex flex-col items-center text-center"
            />

            <FeatureCard
              icon={<div className="text-[#86868b]">Up to</div>}
              title="16 more hours"
              subtitle="video playback on iPhone 16 Pro Max¹³"
              icon2={
                <div className="w-12 h-12 text-[#86868b]">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M7 10V14H4V10H7ZM7 18V22H4V18H7ZM11 6V2H8V6H11ZM11 10V14H8V10H11ZM11 18V22H8V18H11ZM11 6H15V2H11V6ZM15 10V14H12V10H15ZM15 18V22H12V18H15ZM19 6H16V2H19V6ZM19 10V14H16V10H19ZM19 18V22H16V18H19Z"
                      fill="currentColor"
                    />
                  </svg>
                </div>
              }
              className="bg-[#0a0a0a] rounded-2xl p-8 flex flex-col items-center text-center"
            />

            <FeatureCard
              icon={<div className="text-[#86868b]">Up to</div>}
              title="60% faster"
              subtitle="6-core CPU"
              className="bg-[#0a0a0a] rounded-2xl p-8 flex flex-col items-center text-center"
            />
          </div>
        </div>
      </section>

      {/* A18 Pro Chip section */}
      <section className="w-full bg-black py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-semibold mb-6">
              A <span className="text-white font-bold">phenomenally powerful chip</span>, A18 Pro enables Apple
              Intelligence with a faster Neural Engine, an improved CPU and GPU, and a big jump in memory bandwidth. It
              also drives advanced video and photo features like Camera Control, and it delivers our best- ever graphics
              performance for AAA gaming.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div className="border-t border-[#333] pt-8">
              <h3 className="text-3xl font-semibold mb-2">
                New 16-core Neural Engine{" "}
                <span className="text-[#86868b]">is faster and more efficient, supercharging Apple Intelligence</span>
              </h3>
            </div>

            <div className="border-t border-[#333] pt-8">
              <h3 className="text-3xl font-semibold mb-2">
                New 6-core GPU <span className="text-[#86868b]">gives you enhanced graphics performance</span>
              </h3>
            </div>

            <div className="border-t border-[#333] pt-8">
              <h3 className="text-3xl font-semibold mb-2">
                New 6-core CPU,
                <span className="text-[#86868b]">
                  the fastest in a smartphone, runs complex workloads with less power
                </span>
              </h3>
            </div>

            <div className="border-t border-[#333] pt-8">
              <h3 className="text-3xl font-semibold mb-2">
                17% increase in total system memory bandwidth
                <span className="text-[#86868b]">, the highest ever in iPhone, for outstanding performance</span>
              </h3>
            </div>
          </div>
        </div>
      </section>

      {/* Camera Control section */}
      <section className="w-full bg-black py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="flex flex-col justify-center">
              <h3 className="text-xl font-medium text-[#86868b] mb-4">Visual intelligence</h3>
              <h2 className="text-5xl font-semibold tracking-tight mb-8">
                See the world through
                <br />
                an entirely new lens.
              </h2>

              <p className="text-xl text-[#86868b] leading-relaxed mb-6">
                Use <span className="text-white">visual intelligence</span> through Camera Control to instantly learn
                about objects and places you see. Just{" "}
                <span className="text-white">point your iPhone 16 Pro to discover more</span> or interact with something
                in front of you. Pull up a review of a restaurant you pass, search for where to buy a new item you
                spotted, and more.
              </p>

              <div className="mt-8">
                <button className="bg-[#1d1d1f] hover:bg-[#2a2a2c] text-white rounded-full px-8 py-3 text-[17px] font-medium transition-colors duration-200 flex items-center">
                  Go deeper on Camera Control <Plus className="ml-2 h-5 w-5" />
                </button>
              </div>
            </div>

            <div>
              <Image
                src="/placeholder.svg?height=800&width=600"
                alt="iPhone 16 Pro showing Camera Control with restaurant information"
                width={600}
                height={800}
                className="w-full h-auto rounded-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Ecosystem section */}
      <section className="w-full bg-black py-24">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-6xl font-semibold tracking-tight mb-16">Significant others.</h2>

          <div className="bg-[#0a0a0a] rounded-2xl p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="flex flex-col justify-center">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-3xl font-semibold">iPhone and Mac</h3>
                  <ChevronDown className="h-6 w-6" />
                </div>

                <p className="text-lg text-[#86868b] leading-relaxed">
                  With iPhone Mirroring, you can view your iPhone screen on your Mac and control it without picking up
                  your phone. Continuity features also let you answer calls or messages right from your Mac. You can
                  even copy images, video, or text from your iPhone and paste it all into a different app on your Mac.
                  And with iCloud, you can access your files from either device.
                </p>
              </div>

              <div>
                <Image
                  src="/placeholder.svg?height=600&width=800"
                  alt="iPhone Mirroring on Mac"
                  width={800}
                  height={600}
                  className="w-full h-auto rounded-lg"
                />
              </div>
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
            <h3 className="text-6xl font-semibold tracking-tight">AI-opening possibilities.</h3>
          </div>

          <div className="text-center max-w-4xl mx-auto mb-16">
            <p className="text-xl text-[#86868b] leading-relaxed">
              iPhone 16 Pro is built for Apple Intelligence, the personal intelligence system that helps you{" "}
              <span className="text-white font-medium">write, express yourself, and get things done effortlessly</span>.
              With groundbreaking privacy protections, it gives you peace of mind that no one else can access your data
              — not even Apple.
            </p>
          </div>

          <div className="mt-16">
            <FeatureTabs
              tabs={[
                { id: "productivity", label: "Boost your productivity", isActive: true },
                { id: "express", label: "Express yourself visually", isActive: false },
                { id: "siri", label: "The start of a new era for Siri", isActive: false },
              ]}
            />

            <div className="mt-16 text-center">
              <h3 className="text-3xl font-semibold mb-8">
                Explore new tools that help you write, focus, and communicate.
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-16">
                <div className="rounded-2xl overflow-hidden bg-[#0a0a0a] aspect-[3/4]">
                  <Image
                    src="/placeholder.svg?height=800&width=600"
                    alt="iPhone 16 Pro email composition"
                    width={600}
                    height={800}
                    className="w-full h-auto"
                  />
                </div>

                <div className="flex flex-col justify-center text-right">
                  <p className="text-xl text-[#86868b] leading-relaxed">
                    Just hit record in the Notes or Phone app to capture audio recordings and transcripts. Apple
                    Intelligence generates <span className="text-white font-medium">summaries</span> of your
                    transcripts, so you can get the most important info at a glance.
                  </p>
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
            <h2 className="text-6xl font-semibold tracking-tight mb-2">Great powers come with</h2>
            <h2 className="text-6xl font-semibold tracking-tight">great privacy.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div>
              <p className="text-xl leading-relaxed">
                <span className="text-white font-medium">
                  Apple Intelligence is designed to protect your privacy at every step.
                </span>{" "}
                It's integrated into the core of iPhone through on-device processing. So it's aware of your personal
                information without collecting your personal information.
              </p>
            </div>

            <div>
              <p className="text-xl leading-relaxed">
                And with <span className="text-white font-medium">groundbreaking Private Cloud Compute</span>, Apple
                Intelligence can draw on larger Apple-designed server-based models, running on Apple silicon, to handle
                more complex requests for you while protecting your privacy.
              </p>
            </div>
          </div>

          <div className="text-center mt-16">
            <Link
              href="/apple-intelligence/privacy"
              className="text-[#2997ff] hover:underline text-xl flex items-center justify-center"
            >
              Learn more about Apple Intelligence <ChevronRight className="ml-1 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Titanium section */}
      <section className="w-full bg-black py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <h2 className="text-6xl font-semibold tracking-tight text-[#86868b]">Strength. Beauty.</h2>
            <h2 className="text-6xl font-semibold tracking-tight text-white glow-text">Titanium.</h2>
          </div>

          <div className="mt-16">
            <Image
              src="/placeholder.svg?height=600&width=1200"
              alt="iPhone 16 Pro titanium frame"
              width={1200}
              height={600}
              className="w-full h-auto rounded-2xl"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mt-16">
            <div>
              <p className="text-xl leading-relaxed text-[#86868b]">
                iPhone 16 Pro features a Grade 5 titanium design with a new, refined microblasted texture. Titanium has
                one of the highest strength-to-weight ratios of any metal, making these models{" "}
                <span className="text-white font-medium">incredibly strong and impressively light</span>. iPhone 16 Pro
                comes in four stunning finishes — including new Desert Titanium.
              </p>
            </div>

            <div>
              <p className="text-xl leading-relaxed text-[#86868b]">
                Internal design improvements — including a 100 percent recycled aluminum thermal substructure and back
                glass optimizations that further dissipate heat — enable up to 20 percent{" "}
                <span className="text-white font-medium">better sustained performance</span> than iPhone 15 Pro. So you
                can do all the things you love — like high-intensity gaming — for longer.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Display section */}
      <section className="w-full bg-black py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-2xl overflow-hidden bg-[#0a0a0a] p-4">
              <Image
                src="/placeholder.svg?height=800&width=600"
                alt="iPhone 16 Pro and Pro Max side by side"
                width={600}
                height={800}
                className="w-full h-auto"
              />
              <p className="text-xl font-medium mt-4">iPhone 16 Pro Max has our largest iPhone display ever</p>
            </div>

            <div className="rounded-2xl overflow-hidden bg-[#0a0a0a] p-4">
              <Image
                src="/placeholder.svg?height=800&width=600"
                alt="iPhone 16 Pro showing widgets"
                width={600}
                height={800}
                className="w-full h-auto"
              />
              <p className="text-xl font-medium mt-4">The thinnest borders on any Apple product</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features section */}
      <section className="w-full bg-black py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col md:flex-row gap-12">
            <div className="md:w-1/2 flex flex-col justify-center">
              <h2 className="text-5xl font-semibold tracking-tight mb-8">Take a closer look.</h2>
              <p className="text-xl text-[#86868b]">6.3" iPhone 16 Pro in four colors</p>

              <div className="mt-8">
                <ColorSelector
                  colors={[
                    { name: "Black Titanium", value: "#2d2d2d" },
                    { name: "White Titanium", value: "#e3e3e0" },
                    { name: "Natural Titanium", value: "#e4d5c9" },
                    { name: "Desert Titanium", value: "#b8a89b" },
                  ]}
                  selectedColor="Black Titanium"
                />
              </div>
            </div>

            <div className="md:w-1/2">
              <div className="relative">
                <Image
                  src="/placeholder.svg?height=600&width=800"
                  alt="iPhone 16 Pro color options"
                  width={800}
                  height={600}
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Intelligence section */}
      <section className="w-full bg-black py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col md:flex-row gap-12">
            <div className="md:w-1/2">
              <div className="relative">
                <Image
                  src="/placeholder.svg?height=600&width=800"
                  alt="iPhone 16 Pro with Apple Intelligence"
                  width={800}
                  height={600}
                  className="w-full h-auto"
                />
              </div>
            </div>

            <div className="md:w-1/2 flex flex-col justify-center">
              <h2 className="text-5xl font-semibold tracking-tight mb-8">
                The first iPhone built for Apple Intelligence.
                <br />
                Personal, private, powerful.<sup>2</sup>
              </h2>

              <Link href="/apple-intelligence" className="text-[#2997ff] hover:underline mt-4 flex items-center w-fit">
                Learn more about Apple Intelligence <ChevronRight className="ml-1 h-5 w-5" />
              </Link>
            </div>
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
            <li>
              Video playback time is based on Apple testing using preproduction iPhone 16 Pro Max units. Actual results
              may vary based on settings, environmental conditions, and usage patterns.
            </li>
          </ol>
        </div>
      </section>
    </main>
  )
}
