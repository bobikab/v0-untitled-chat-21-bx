import Navigation from "@/components/navigation"
import BulgareFooter from "@/components/apple-footer"
import Image from "next/image"
import Link from "next/link"

export default function NextOnePage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#f5f5f7]">
      <Navigation navBg="bg-[#161617]" />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-white py-20 px-4">
          <div className="max-w-[980px] mx-auto text-center">
            {/* NeXT Logo + One */}
            <div className="flex items-center justify-center gap-3 mb-12">
              <Image
                src="/images/design-mode/next-logo.png"
                alt="NeXT"
                width={80}
                height={80}
                className="object-contain"
              />
              <h1 className="text-[56px] md:text-[64px] font-semibold text-[#1d1d1f] leading-none">One</h1>
            </div>

            {/* Main Heading */}
            <h2 className="text-[48px] md:text-[64px] lg:text-[80px] font-semibold text-[#1d1d1f] leading-[1.05] mb-6 text-balance">
              The best of NeXT.
              <br />
              All in one.
            </h2>

            {/* Description */}
            <p className="text-[19px] md:text-[21px] text-[#1d1d1f] leading-[1.47] max-w-[800px] mx-auto mb-8 text-pretty">
              NeXT One bundles up to six NeXT software subscriptions for one lower monthly price, including up to 2TB of
              NeXTCloud storage. And with the Family plan or Premier plan, you can invite up to five other people to
              join — with private access on all of their devices. It's never been easier to get more. For less.
            </p>

            {/* CTA Button */}
            <Link
              href="#"
              className="inline-block bg-[#0071e3] hover:bg-[#0077ed] text-white text-[17px] font-normal px-6 py-3 rounded-full transition-colors duration-200"
            >
              Try NeXT One free*
            </Link>
          </div>
        </section>

        {/* Services Showcase - Masonry Grid */}
        <section className="bg-white py-16 px-4">
          <div className="max-w-[1400px] mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 auto-rows-[200px]">
              {/* NeXTStep Development */}
              <div className="relative col-span-1 row-span-1 rounded-2xl overflow-hidden group cursor-pointer">
                <Image
                  src="/developer-coding-on-next-workstation-with-interfac.jpg"
                  alt="NeXTStep Development"
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white font-semibold text-lg">NeXTStep</div>
              </div>

              {/* NeXT Media */}
              <div className="relative col-span-1 md:col-span-2 row-span-1 rounded-2xl overflow-hidden group cursor-pointer">
                <Image
                  src="/cinematic-video-editing-interface-on-next-computer.jpg"
                  alt="NeXT Media"
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <div className="text-white font-semibold text-lg">NeXT Media+</div>
                  <button className="mt-2 bg-white text-black px-4 py-1.5 rounded-full text-sm font-medium hover:bg-gray-100 transition-colors">
                    Stream now
                  </button>
                </div>
              </div>

              {/* NeXT Sound */}
              <div className="relative col-span-1 row-span-2 rounded-2xl overflow-hidden group cursor-pointer bg-gradient-to-br from-purple-600 to-pink-600">
                <Image
                  src="/music-production-studio-with-next-sound-synthesis.jpg"
                  alt="NeXT Sound"
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105 mix-blend-overlay opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white font-semibold text-lg">NeXT Sound</div>
              </div>

              {/* NeXT Games */}
              <div className="relative col-span-1 md:col-span-2 row-span-1 rounded-2xl overflow-hidden group cursor-pointer">
                <Image
                  src="/colorful-3d-game-graphics-on-next-cube-display.jpg"
                  alt="NeXT Games"
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 right-4 text-white font-semibold text-lg">NeXT Games</div>
              </div>

              {/* NeXT Fitness */}
              <div className="relative col-span-1 row-span-1 rounded-2xl overflow-hidden group cursor-pointer">
                <Image
                  src="/fitness-tracking-app-on-next-display.jpg"
                  alt="NeXT Fitness"
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white font-semibold text-lg">NeXT Fitness+</div>
              </div>

              {/* NeXT Research */}
              <div className="relative col-span-1 row-span-1 rounded-2xl overflow-hidden group cursor-pointer">
                <Image
                  src="/scientific-research-papers-and-data-visualization.jpg"
                  alt="NeXT Research"
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white font-semibold text-lg">NeXT Research+</div>
              </div>

              {/* NeXT Collaboration */}
              <div className="relative col-span-1 md:col-span-2 row-span-1 rounded-2xl overflow-hidden group cursor-pointer">
                <Image
                  src="/team-collaboration-workspace-on-next-network.jpg"
                  alt="NeXT Collaboration"
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white font-semibold text-lg">NeXT Workspace</div>
              </div>

              {/* NeXT Publishing */}
              <div className="relative col-span-1 row-span-1 rounded-2xl overflow-hidden group cursor-pointer">
                <Image
                  src="/digital-publishing-and-typography-on-next.jpg"
                  alt="NeXT Publishing"
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white font-semibold text-lg">NeXT Publishing+</div>
              </div>

              {/* NeXT Education */}
              <div className="relative col-span-1 row-span-1 rounded-2xl overflow-hidden group cursor-pointer">
                <Image
                  src="/educational-software-interface-on-next-computer.jpg"
                  alt="NeXT Education"
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white font-semibold text-lg">NeXT Education</div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Overview */}
        <section className="bg-white py-20 px-4">
          <div className="max-w-[1200px] mx-auto">
            <h2 className="text-[48px] md:text-[64px] font-semibold text-[#1d1d1f] text-center mb-16 leading-tight text-balance">
              A world of world-class software.
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {/* NeXTCloud+ */}
              <div className="flex flex-col">
                <div className="w-16 h-16 mb-4 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-[24px] font-semibold text-[#1d1d1f] mb-2">NeXTCloud+</h3>
                <p className="text-[17px] text-[#1d1d1f] mb-3">
                  Up to 2TB of storage for everything from files and documents to device backups and project archives,
                  synced across all your workstations. Plus powerful features to protect your data.
                </p>
                <Link href="#" className="text-[17px] text-[#0066cc] hover:underline">
                  Learn more &rsaquo;
                </Link>
              </div>

              {/* NeXT Media+ */}
              <div className="flex flex-col">
                <div className="w-16 h-16 mb-4 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-2xl bg-[#1d1d1f] flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M21 3H3c-1.11 0-2 .89-2 2v12c0 1.1.89 2 2 2h5v2h8v-2h5c1.1 0 1.99-.9 1.99-2L23 5c0-1.11-.9-2-2-2zm0 14H3V5h18v12z" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-[24px] font-semibold text-[#1d1d1f] mb-2">NeXT Media+</h3>
                <p className="text-[17px] text-[#1d1d1f] mb-3">
                  Access premium multimedia content, feature presentations, and educational videos from the most
                  creative minds in technology and design — with new NeXT Originals added every month.
                </p>
                <Link href="#" className="text-[17px] text-[#0066cc] hover:underline">
                  Learn more &rsaquo;
                </Link>
              </div>

              {/* NeXT Sound */}
              <div className="flex flex-col">
                <div className="w-16 h-16 mb-4 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-500 to-red-500 flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 3v9.28c-.47-.17-.97-.28-1.5-.28C8.01 12 6 14.01 6 16.5S8.01 21 10.5 21c2.31 0 4.2-1.75 4.45-4H15V6h4V3h-7z" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-[24px] font-semibold text-[#1d1d1f] mb-2">NeXT Sound</h3>
                <p className="text-[17px] text-[#1d1d1f] mb-3">
                  Stream or download professional audio libraries and sound synthesis tools. Experience spatial audio,
                  live sound processing, and the world's most advanced digital signal processing — all integrated.
                </p>
                <Link href="#" className="text-[17px] text-[#0066cc] hover:underline">
                  Learn more &rsaquo;
                </Link>
              </div>

              {/* NeXT Games */}
              <div className="flex flex-col">
                <div className="w-16 h-16 mb-4 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M21.58 16.09l-1.09-7.66C20.21 6.46 18.52 5 16.53 5H7.47C5.48 5 3.79 6.46 3.51 8.43l-1.09 7.66C2.2 17.63 3.39 19 4.94 19c.68 0 1.32-.27 1.8-.75L9 16h6l2.25 2.25c.48.48 1.13.75 1.8.75 1.56 0 2.75-1.37 2.53-2.91zM11 11H9v2H8v-2H6v-1h2V8h1v2h2v1zm4-0.5c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm2 3c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-[24px] font-semibold text-[#1d1d1f] mb-2">NeXT Games</h3>
                <p className="text-[17px] text-[#1d1d1f] mb-3">
                  Get unlimited access to over 200 incredibly fun games with no ads and no in-app purchases. Enjoy
                  exclusive titles optimized for NeXT's advanced graphics capabilities.
                </p>
                <Link href="#" className="text-[17px] text-[#0066cc] hover:underline">
                  Learn more &rsaquo;
                </Link>
              </div>

              {/* NeXT Fitness+ */}
              <div className="flex flex-col">
                <div className="w-16 h-16 mb-4 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.57 14.86L22 13.43 20.57 12 17 15.57 8.43 7 12 3.43 10.57 2 9.14 3.43 7.71 2 5.57 4.14 4.14 2.71 2.71 4.14l1.43 1.43L2 7.71l1.43 1.43L2 10.57 3.43 12 7 8.43 15.57 17 12 20.57 13.43 22l1.43-1.43L16.29 22l2.14-2.14 1.43 1.43 1.43-1.43-1.43-1.43L22 16.29z" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-[24px] font-semibold text-[#1d1d1f] mb-2">NeXT Fitness+</h3>
                <p className="text-[17px] text-[#1d1d1f] mb-3">
                  12 workout types, from Strength to Yoga to HIIT, with new workouts added every week. All designed to
                  work seamlessly with your NeXT health monitoring system.
                </p>
                <Link href="#" className="text-[17px] text-[#0066cc] hover:underline">
                  Learn more &rsaquo;
                </Link>
              </div>

              {/* NeXT Research+ */}
              <div className="flex flex-col">
                <div className="w-16 h-16 mb-4 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-red-500 to-pink-600 flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-[24px] font-semibold text-[#1d1d1f] mb-2">NeXT Research+</h3>
                <p className="text-[17px] text-[#1d1d1f] mb-3">
                  Access to hundreds of academic journals, research papers, and technical documentation. Stay informed
                  with curated content from leading institutions and technology pioneers.
                </p>
                <Link href="#" className="text-[17px] text-[#0066cc] hover:underline">
                  Learn more &rsaquo;
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Subscription Plans */}
        <section className="bg-[#f5f5f7] py-20 px-4">
          <div className="max-w-[1200px] mx-auto">
            <h2 className="text-[48px] md:text-[64px] font-semibold text-[#1d1d1f] text-center mb-16 leading-tight text-balance">
              The biggest bang, binge,
              <br />
              and blast for your buck.
            </h2>

            <div className="grid md:grid-cols-3 gap-6">
              {/* Individual Plan */}
              <div className="bg-white rounded-3xl p-8 flex flex-col">
                <h3 className="text-[28px] font-semibold text-[#1d1d1f] mb-2">Individual</h3>
                <div className="text-[40px] font-semibold text-[#f56300] mb-4">$19.95/mo.</div>
                <p className="text-[17px] text-[#1d1d1f] mb-6">
                  Save <span className="text-[#f56300]">$12/mo.**</span> on your favorite content and NeXTCloud+
                  storage.
                </p>

                <hr className="border-t border-[#d2d2d7] my-6" />

                <div className="flex flex-col gap-3 text-[17px] text-[#1d1d1f]">
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" />
                    </svg>
                    <span className="font-semibold">NeXTCloud+</span>
                    <span className="ml-auto bg-[#0071e3] text-white text-[13px] px-2 py-0.5 rounded-full">50GB</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M21 3H3c-1.11 0-2 .89-2 2v12c0 1.1.89 2 2 2h5v2h8v-2h5c1.1 0 1.99-.9 1.99-2L23 5c0-1.11-.9-2-2-2zm0 14H3V5h18v12z" />
                    </svg>
                    <span className="font-semibold">NeXT Media+</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 3v9.28c-.47-.17-.97-.28-1.5-.28C8.01 12 6 14.01 6 16.5S8.01 21 10.5 21c2.31 0 4.2-1.75 4.45-4H15V6h4V3h-7z" />
                    </svg>
                    <span className="font-semibold">NeXT Sound</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M21.58 16.09l-1.09-7.66C20.21 6.46 18.52 5 16.53 5H7.47C5.48 5 3.79 6.46 3.51 8.43l-1.09 7.66C2.2 17.63 3.39 19 4.94 19c.68 0 1.32-.27 1.8-.75L9 16h6l2.25 2.25c.48.48 1.13.75 1.8.75 1.56 0 2.75-1.37 2.53-2.91zM11 11H9v2H8v-2H6v-1h2V8h1v2h2v1zm4-0.5c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm2 3c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z" />
                    </svg>
                    <span className="font-semibold">NeXT Games</span>
                  </div>
                </div>
              </div>

              {/* Family Plan */}
              <div className="bg-white rounded-3xl p-8 flex flex-col">
                <h3 className="text-[28px] font-semibold text-[#1d1d1f] mb-2">Family</h3>
                <div className="text-[40px] font-semibold text-[#f56300] mb-4">$25.95/mo.</div>
                <p className="text-[17px] text-[#1d1d1f] mb-2">
                  Save <span className="text-[#f56300]">$14/mo.**</span> on even more NeXTCloud+ storage and content for
                  the whole family.
                </p>
                <div className="flex items-center gap-2 text-[14px] text-[#6e6e73] mb-6">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
                  </svg>
                  <span>Share with up to five people</span>
                </div>

                <hr className="border-t border-[#d2d2d7] my-6" />

                <div className="flex flex-col gap-3 text-[17px] text-[#1d1d1f]">
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" />
                    </svg>
                    <span className="font-semibold">NeXTCloud+</span>
                    <span className="ml-auto bg-[#0071e3] text-white text-[13px] px-2 py-0.5 rounded-full">200GB</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M21 3H3c-1.11 0-2 .89-2 2v12c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />
                    </svg>
                    <span className="font-semibold">NeXT Media+</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 3v9.28c-.47-.17-.97-.28-1.5-.28C8.01 12 6 14.01 6 16.5S8.01 21 10.5 21c2.31 0 4.2-1.75 4.45-4H15V6h4V3h-7z" />
                    </svg>
                    <span className="font-semibold">NeXT Sound</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M21.58 16.09l-1.09-7.66C20.21 6.46 18.52 5 16.53 5H7.47C5.48 5 3.79 6.46 3.51 8.43l-1.09 7.66C2.2 17.63 3.39 19 4.94 19c.68 0 1.32-.27 1.8-.75L9 16h6l2.25 2.25c.48.48 1.13.75 1.8.75 1.56 0 2.75-1.37 2.53-2.91zM11 11H9v2H8v-2H6v-1h2V8h1v2h2v1zm4-0.5c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm2 3c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z" />
                    </svg>
                    <span className="font-semibold">NeXT Games</span>
                  </div>
                </div>
              </div>

              {/* Premier Plan */}
              <div className="bg-white rounded-3xl p-8 flex flex-col">
                <h3 className="text-[28px] font-semibold text-[#1d1d1f] mb-2">Premier</h3>
                <div className="text-[40px] font-semibold text-[#bf5af2] mb-4">$37.95/mo.</div>
                <p className="text-[17px] text-[#1d1d1f] mb-2">
                  Save <span className="text-[#bf5af2]">$32/mo.**</span> on all six NeXT subscriptions and 2TB of
                  NeXTCloud+ storage.
                </p>
                <div className="flex items-center gap-2 text-[14px] text-[#6e6e73] mb-6">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
                  </svg>
                  <span>Share with up to five people</span>
                </div>

                <hr className="border-t border-[#d2d2d7] my-6" />

                <div className="flex flex-col gap-3 text-[17px] text-[#1d1d1f]">
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" />
                    </svg>
                    <span className="font-semibold">NeXTCloud+</span>
                    <span className="ml-auto bg-[#0071e3] text-white text-[13px] px-2 py-0.5 rounded-full">2TB</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M21 3H3c-1.11 0-2 .89-2 2v12c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />
                    </svg>
                    <span className="font-semibold">NeXT Media+</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 3v9.28c-.47-.17-.97-.28-1.5-.28C8.01 12 6 14.01 6 16.5S8.01 21 10.5 21c2.31 0 4.2-1.75 4.45-4H15V6h4V3h-7z" />
                    </svg>
                    <span className="font-semibold">NeXT Sound</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M21.58 16.09l-1.09-7.66C20.21 6.46 18.52 5 16.53 5H7.47C5.48 5 3.79 6.46 3.51 8.43l-1.09 7.66C2.2 17.63 3.39 19 4.94 19c.68 0 1.32-.27 1.8-.75L9 16h6l2.25 2.25c.48.48 1.13.75 1.8.75 1.56 0 2.75-1.37 2.53-2.91zM11 11H9v2H8v-2H6v-1h2V8h1v2h2v1zm4-0.5c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm2 3c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z" />
                    </svg>
                    <span className="font-semibold">NeXT Games</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.57 14.86L22 13.43 20.57 12 17 15.57 8.43 7 12 3.43 10.57 2 9.14 3.43 7.71 2 5.57 4.14 4.14 2.71 2.71 4.14l1.43 1.43L2 7.71l1.43 1.43L2 10.57 3.43 12 7 8.43 15.57 17 12 20.57 13.43 22l1.43-1.43L16.29 22l2.14-2.14 1.43 1.43 1.43-1.43-1.43-1.43L22 16.29z" />
                    </svg>
                    <span className="font-semibold">NeXT Fitness+</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />
                    </svg>
                    <span className="font-semibold">NeXT Research+</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="bg-[#1d1d1f] py-20 px-4">
          <div className="max-w-[980px] mx-auto">
            <h2 className="text-[48px] md:text-[64px] font-semibold text-white text-center mb-16 leading-tight">
              Questions? Answers.
            </h2>

            <div className="space-y-0">
              <details className="group border-t border-[#424245]">
                <summary className="flex items-center justify-between py-6 cursor-pointer list-none">
                  <span className="text-[21px] md:text-[24px] font-semibold text-white">
                    How do I sign up for NeXT One?
                  </span>
                  <svg
                    className="w-8 h-8 text-white transition-transform group-open:rotate-45"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </summary>
                <div className="pb-6 text-[17px] text-[#a1a1a6] leading-[1.47]">
                  <p>
                    You can sign up for NeXT One directly from your NeXT workstation or through the NeXT website. Simply
                    choose your plan, and you'll get instant access to all included services.
                  </p>
                </div>
              </details>

              <details className="group border-t border-[#424245]">
                <summary className="flex items-center justify-between py-6 cursor-pointer list-none">
                  <span className="text-[21px] md:text-[24px] font-semibold text-white">
                    What does it cost? Is it a monthly or annual subscription?
                  </span>
                  <svg
                    className="w-8 h-8 text-white transition-transform group-open:rotate-45"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </summary>
                <div className="pb-6 text-[17px] text-[#a1a1a6] leading-[1.47]">
                  <p>
                    NeXT One offers monthly subscription plans starting at $19.95/month for Individual, $25.95/month for
                    Family, and $37.95/month for Premier. All plans are billed monthly and can be canceled anytime.
                  </p>
                </div>
              </details>

              <details className="group border-t border-[#424245]">
                <summary className="flex items-center justify-between py-6 cursor-pointer list-none">
                  <span className="text-[21px] md:text-[24px] font-semibold text-white">
                    How do I access my NeXT One subscriptions?
                  </span>
                  <svg
                    className="w-8 h-8 text-white transition-transform group-open:rotate-45"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </summary>
                <div className="pb-6 text-[17px] text-[#a1a1a6] leading-[1.47]">
                  <p>
                    All your NeXT One services are accessible through your NeXT workstation's unified interface. Simply
                    log in with your NeXT ID, and all subscriptions will be automatically available across all your
                    devices.
                  </p>
                </div>
              </details>

              <details className="group border-t border-[#424245]">
                <summary className="flex items-center justify-between py-6 cursor-pointer list-none">
                  <span className="text-[21px] md:text-[24px] font-semibold text-white">
                    Do I get a free trial? And what does it include?
                  </span>
                  <svg
                    className="w-8 h-8 text-white transition-transform group-open:rotate-45"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </summary>
                <div className="pb-6 text-[17px] text-[#a1a1a6] leading-[1.47]">
                  <p>
                    Yes! New subscribers get a free 30-day trial of NeXT One. The trial includes full access to all
                    services in your chosen plan. You can cancel anytime during the trial period without being charged.
                  </p>
                </div>
              </details>

              <details className="group border-t border-[#424245]">
                <summary className="flex items-center justify-between py-6 cursor-pointer list-none">
                  <span className="text-[21px] md:text-[24px] font-semibold text-white">
                    What if I need more NeXTCloud storage?
                  </span>
                  <svg
                    className="w-8 h-8 text-white transition-transform group-open:rotate-45"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </summary>
                <div className="pb-6 text-[17px] text-[#a1a1a6] leading-[1.47]">
                  <p>
                    You can upgrade your storage at any time. The Premier plan includes 2TB of storage, which is enough
                    for most users. If you need even more, additional storage options are available for purchase.
                  </p>
                </div>
              </details>

              <details className="group border-t border-b border-[#424245]">
                <summary className="flex items-center justify-between py-6 cursor-pointer list-none">
                  <span className="text-[21px] md:text-[24px] font-semibold text-white">
                    Can I share with my family? How do I set it up?
                  </span>
                  <svg
                    className="w-8 h-8 text-white transition-transform group-open:rotate-45"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </summary>
                <div className="pb-6 text-[17px] text-[#a1a1a6] leading-[1.47]">
                  <p>
                    Yes! Both the Family and Premier plans allow you to share with up to five other people. Each person
                    gets their own private account with full access to all included services. Set up family sharing from
                    your NeXT account settings.
                  </p>
                </div>
              </details>
            </div>
          </div>
        </section>
      </main>

      <BulgareFooter forceLight={true} />
    </div>
  )
}
