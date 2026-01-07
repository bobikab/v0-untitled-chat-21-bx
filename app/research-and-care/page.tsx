"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export default function ResearchAndCarePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { name: "Investigator Support Program", href: "#investigator" },
    { name: "ResearchKit", href: "#researchkit" },
    { name: "CareKit", href: "#carekit" },
    { name: "Developers", href: "#developers" },
    { name: "Resources", href: "#resources" },
    { name: "Publications", href: "#publications" },
    { name: "Feature Validation", href: "#validation" },
    { name: "FAQ", href: "#faq" },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Custom Header with Next.js Logo */}
      <header className="sticky top-0 z-50 w-full bg-[#1d1d1f] text-white">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="flex items-center justify-between h-[48px]">
            {/* Logo and Title */}
            <div className="flex items-center gap-4">
              <Link href="/" className="flex items-center">
                <Image src="/next-logo.png" alt="Next.js Logo" width={32} height={32} className="w-8 h-8" />
              </Link>
              <span className="text-[17px] font-medium">Research & Care</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-[14px] text-gray-300 hover:text-white transition-colors"
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#1d1d1f] border-t border-gray-700">
            <nav className="max-w-[1400px] mx-auto px-6 py-4 flex flex-col gap-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-[14px] text-gray-300 hover:text-white transition-colors py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative w-full min-h-[calc(100vh-48px)] bg-gradient-to-br from-[#5856d6] via-[#7c7ae0] to-[#9d9bea] flex items-center justify-center overflow-hidden">
        {/* Content Container */}
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-white">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-8">
              Building tools to advance research and care. One app at a time.
            </h1>
          </div>

          {/* Illustration */}
          <div className="relative w-full h-[500px] lg:h-[600px]">
            <Image
              src="/medical-research-illustration-with-iphone-showing-.jpg"
              alt="Medical research tools illustration"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-white/5 rounded-full blur-3xl" />
      </section>

      {/* CareKit Section */}
      <section className="py-20 lg:py-32 bg-[#f5f5f7]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Text Content */}
            <div>
              <p className="text-[#ff3b30] text-lg font-semibold mb-4">CareKit</p>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Get a better picture of your patients' health.
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Apps built with CareKit engage patients in their care and recovery by giving them the opportunity to
                track and share daily progress from their devices. Now care providers have the chance to connect with
                patients outside of regular visits, and gather insights to provide better care.
              </p>
              <div className="flex flex-col gap-4">
                <Link href="#carekit" className="text-[#0066cc] text-lg hover:underline">
                  Learn more about CareKit
                </Link>
                <Link href="#carekit-app" className="text-[#0066cc] text-lg hover:underline">
                  Get started on a CareKit app
                </Link>
              </div>
            </div>

            {/* Image */}
            <div className="relative">
              <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden">
                <Image
                  src="/grandfather-and-child-outdoors--child-with-arm-rai.jpg"
                  alt="Johns Hopkins reinvents cardiac patient care with Corrie Health"
                  fill
                  className="object-cover"
                />
                <div className="absolute top-6 left-6 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-2xl text-gray-900">+</span>
                </div>
              </div>
              <div className="mt-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Johns Hopkins reinvents cardiac patient care with Corrie Health.
                </h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ResearchKit and CareKit Work Together Section */}
      <section className="py-20 lg:py-32 bg-[#f5f5f7]">
        <div className="max-w-[1200px] mx-auto px-6">
          {/* App Icons */}
          <div className="flex items-center justify-center gap-8 mb-12">
            <div className="relative w-24 h-24 md:w-32 md:h-32">
              <Image src="/researchkit-app-icon-3d-white-rounded-square-with-.jpg" alt="ResearchKit Icon" fill className="object-contain" />
            </div>
            <div className="relative w-24 h-24 md:w-32 md:h-32">
              <Image src="/carekit-app-icon-3d-white-rounded-square-with-blue.jpg" alt="CareKit Icon" fill className="object-contain" />
            </div>
          </div>

          {/* Heading */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-center text-gray-900 mb-8 leading-tight">
            ResearchKit and CareKit work together seamlessly.
          </h2>

          {/* Description */}
          <p className="text-xl text-center text-gray-600 max-w-4xl mx-auto mb-16 leading-relaxed">
            Each framework has its own customizable modules that can be used to create an app for research or care.
            Whether your app is used to conduct a research study or to offer better patient care, you can utilize
            elements of both frameworks to create it.
          </p>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {/* Left Column */}
            <div className="flex flex-col gap-6 text-center">
              <p className="text-2xl font-semibold text-gray-900">Gather informed consent</p>
              <p className="text-2xl font-semibold text-gray-900">Create surveys</p>
              <p className="text-2xl font-semibold text-gray-900">Conduct active evaluations</p>
            </div>

            {/* Right Column */}
            <div className="flex flex-col gap-6 text-center">
              <p className="text-2xl font-semibold text-gray-900">Build personalized care plans</p>
              <p className="text-2xl font-semibold text-gray-900">Visualize trends</p>
              <p className="text-2xl font-semibold text-gray-900">Connect with patients</p>
            </div>
          </div>
        </div>
      </section>

      {/* Apps Showcase Section */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          {/* Heading */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-center text-gray-900 mb-16 leading-tight">
            Check out some apps built with ResearchKit & CareKit.
          </h2>

          {/* Apps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">
            {/* Corrie Health */}
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <Image
                  src="/yellow-heart-with-stethoscope-icon-medical-app-log.jpg"
                  alt="Corrie Health"
                  width={80}
                  height={80}
                  className="rounded-2xl"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Corrie Health</h3>
                <p className="text-base text-gray-600 mb-2">
                  An app designed to help patients recover from a heart attack.
                </p>
                <p className="text-sm text-gray-500">Johns Hopkins Digital</p>
              </div>
            </div>

            {/* Caremap */}
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <Image src="/red-and-blue-heart-icon-split-in-half-healthcare-a.jpg" alt="Caremap" width={80} height={80} className="rounded-2xl" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Caremap</h3>
                <p className="text-base text-gray-600 mb-2">An app to help plan your child's healthcare.</p>
                <p className="text-sm text-gray-500">Boston Children's Hospital</p>
              </div>
            </div>

            {/* Mom Genes Fight PPD */}
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <Image
                  src="/mom-genes-text-logo-black-handwritten-style.jpg"
                  alt="Mom Genes Fight PPD"
                  width={80}
                  height={80}
                  className="rounded-2xl"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Mom Genes Fight PPD</h3>
                <p className="text-base text-gray-600 mb-2">
                  A study to understand the causes of postpartum depression.
                </p>
                <p className="text-sm text-gray-500">University of North Carolina at Chapel Hill</p>
              </div>
            </div>

            {/* Concussion Tracker */}
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <Image
                  src="/orange-triangle-with-brain-icon-nyu-langone-health.jpg"
                  alt="Concussion Tracker"
                  width={80}
                  height={80}
                  className="rounded-2xl"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Concussion Tracker</h3>
                <p className="text-base text-gray-600 mb-2">
                  A research study that tracks recovery from a concussion diagnosis.
                </p>
                <p className="text-sm text-gray-500">NYU Langone Medical Center</p>
              </div>
            </div>

            {/* VascTrac */}
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <Image src="/red-rounded-square-with-white-connected-nodes-icon.jpg" alt="VascTrac" width={80} height={80} className="rounded-2xl" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">VascTrac</h3>
                <p className="text-base text-gray-600 mb-2">A research study of peripheral artery disease.</p>
                <p className="text-sm text-gray-500">Stanford University</p>
              </div>
            </div>

            {/* WebMD Pregnancy */}
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <Image
                  src="/purple-circle-with-white-pregnant-woman-silhouette.jpg"
                  alt="WebMD Pregnancy"
                  width={80}
                  height={80}
                  className="rounded-2xl"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">WebMD Pregnancy</h3>
                <p className="text-base text-gray-600 mb-2">Track a baby's growth and development, week by week.</p>
                <p className="text-sm text-gray-500">WebMD</p>
              </div>
            </div>
          </div>

          {/* View More Link */}
          <div className="text-center">
            <Link href="#app-store" className="text-[#0066cc] text-lg hover:underline inline-flex items-center gap-2">
              View more apps in App Store
              <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ResearchKit Section */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="max-w-[900px] mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 leading-tight">
            Take your work further with ResearchKit and CareKit.
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Care providers and researchers from all over the world are producing new medical discoveries and advancing
            patient care with apps built using ResearchKit and CareKit – our open source code. With ResearchKit, CareKit
            and other tools you can develop an app that can drive health science through research at scale, or change
            the way you deliver care to patients beyond the confines of a lab or doctor's office. Discover how an app
            could take your work further and join a global community that is transforming health through technology.
          </p>
        </div>
      </section>

      {/* Placeholder for additional sections */}
      <section className="py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-gray-900">
            Empowering researchers and healthcare providers
          </h2>
          <p className="text-xl text-center text-gray-600 max-w-3xl mx-auto">
            Our tools enable groundbreaking research and personalized care through innovative technology and seamless
            integration.
          </p>
        </div>
      </section>
    </div>
  )
}
