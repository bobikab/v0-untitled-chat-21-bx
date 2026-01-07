import Navigation from "@/components/navigation"
import Link from "next/link"
import Image from "next/image"

export default function GuidePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation forceWhite />

      {/* Secondary Header */}
      <div className="sticky top-[calc(var(--country-selector-height,44px)+44px)] z-30 bg-white border-b border-gray-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <h1 className="text-xl font-semibold text-gray-900">NeXT Remote Desktop User Guide</h1>
          <Link href="#" className="text-sm text-[#0071e3] hover:underline">
            Communities
          </Link>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-[#f5f5f7] py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="flex-1">
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-4">
                NeXT Remote Desktop User Guide
              </h2>
              <p className="text-2xl text-gray-600 mb-8">for Mac</p>
              <button className="inline-flex items-center gap-2 text-[#0071e3] text-xl hover:underline">
                Table of Contents
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </button>
            </div>
            <div className="flex-shrink-0">
              <div className="relative w-64 h-64">
                <Image
                  src="/3d-app-icon-with-binoculars-on-blue-rounded-square.jpg"
                  alt="Remote Desktop App Icon"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Section 1: Control the screen */}
      <section className="py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1">
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/mac-desktop-screenshot-showing-remote-desktop-appl.jpg"
                  alt="Remote Desktop Control Screen"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Control the screen and communicate with users
              </h3>
              <p className="text-xl text-gray-600 mb-8">
                You can control the screen and message users, allowing them to interact with you.
              </p>
              <Link href="#" className="inline-flex items-center gap-2 text-[#0071e3] text-xl hover:underline">
                Control or observe a computer
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Section 2: Create lists */}
      <section className="py-20 bg-[#f5f5f7]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row-reverse items-center gap-12">
            <div className="flex-1">
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/remote-desktop-window-showing-list-of-computers-or.jpg"
                  alt="Computer Lists Management"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Create lists of computers</h3>
              <p className="text-xl text-gray-600 mb-8">
                Create different lists of computers so they can be managed effectively.
              </p>
              <Link href="#" className="inline-flex items-center gap-2 text-[#0071e3] text-xl hover:underline">
                Manage computer lists
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Section 3: Manage computers remotely */}
      <section className="py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1">
              <div className="relative w-full aspect-[4/3] flex items-center justify-center">
                <Image
                  src="/placeholder.svg?height=400&width=600"
                  alt="Remote Management Diagram"
                  width={600}
                  height={400}
                  className="object-contain"
                />
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Manage computers remotely</h3>
              <p className="text-xl text-gray-600 mb-8">
                You can manage computers remotely, send files, and update settings.
              </p>
              <Link href="#" className="inline-flex items-center gap-2 text-[#0071e3] text-xl hover:underline">
                Learn how to install files
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Feature Sections can be added here */}
      <section className="py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1">
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/remote-desktop-security-settings-and-permissions-i.jpg"
                  alt="Security Settings"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Secure remote connections</h3>
              <p className="text-xl text-gray-600 mb-8">
                Manage permissions and security settings to ensure safe remote access to your computers.
              </p>
              <Link href="#" className="inline-flex items-center gap-2 text-[#0071e3] text-xl hover:underline">
                Learn about security
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation Footer */}
      <section className="py-12 bg-white border-t border-gray-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex justify-end">
            <div className="text-right">
              <div className="text-sm text-gray-600 mb-2">Next</div>
              <Link href="#" className="inline-flex items-center gap-2 text-[#0071e3] text-xl hover:underline">
                Manage computers
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Helpful Section */}
      <section className="py-8 bg-[#f5f5f7] border-t border-gray-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-4">
            <span className="text-base text-gray-900">Helpful?</span>
            <button className="px-8 py-2 border-2 border-[#0071e3] text-[#0071e3] rounded-full hover:bg-[#0071e3] hover:text-white transition-colors">
              Yes
            </button>
            <button className="px-8 py-2 border-2 border-gray-400 text-gray-700 rounded-full hover:bg-gray-100 transition-colors">
              No
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
