"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Navigation from "@/components/navigation"
import IndustrySubheader from "@/components/industry-subheader"
import IndustryIntroBlurbTransport from "@/components/industry-intro-blurb-transport"
import IndustryHospitalCareTransport from "@/components/industry-hospital-care-transport"
import IndustryCareAtHomeTransport from "@/components/industry-care-at-home-transport"
import IndustryMedicalResearchTransport from "@/components/industry-medical-research-transport"
import IndustryResearchQuoteTransport from "@/components/industry-research-quote-transport"
import IndustryItSecurityTransport from "@/components/industry-it-security-transport"
import IndustryValuesTransport from "@/components/industry-values-transport"
import IndustryDiscussCtaTransport from "@/components/industry-discuss-cta-transport"
import SiteFooter from "@/components/site-footer"

export default function IndustryClientPage() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)

  useEffect(() => {
    if (isDropdownOpen) {
      document.documentElement.style.overflow = "hidden"
      document.body.style.overflow = "hidden"
    } else {
      document.documentElement.style.overflow = "unset"
      document.body.style.overflow = "unset"
    }

    return () => {
      document.documentElement.style.overflow = "unset"
      document.body.style.overflow = "unset"
    }
  }, [isDropdownOpen])

  return (
    <main className="min-h-screen bg-white">
      <div className="bg-[#f5f5f7]">
        <Navigation solidWhite={true} />
      </div>

      <IndustrySubheader onDropdownChange={setIsDropdownOpen} />

      {isDropdownOpen && (
        <div
          className="fixed inset-x-0 z-40 backdrop-blur-xl sm:hidden pointer-events-none"
          style={{ top: "60px" }}
          aria-hidden="true"
        />
      )}

      <section className={`relative w-full transition-all ${isDropdownOpen ? "blur-lg" : ""}`}>
        <div className="relative h-[60vh] min-h-[520px] w-full">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/images%20%2862%29-J1A6ub0rlanFrcHD5dDtd3LnjlSXVM.jpeg"
            alt="Transport Management System modernization showing blue truck with mobile tracking interface"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-8">
          <div className="mx-auto max-w-7xl px-6">
            <p className="text-white/90 text-2xl sm:text-3xl font-semibold tracking-tight">Логистиката е</p>
            <h1 className="text-white text-6xl sm:text-7xl md:text-8xl font-extrabold leading-none drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)]">
              бъдещето.
            </h1>
          </div>
        </div>
      </section>

      <div className="pt-[52px]">
        <IndustryIntroBlurbTransport />

        <IndustryHospitalCareTransport />

        <IndustryCareAtHomeTransport />

        <IndustryMedicalResearchTransport />

        <IndustryResearchQuoteTransport />

        <IndustryItSecurityTransport />

        <IndustryValuesTransport />

        <IndustryDiscussCtaTransport />

        <SiteFooter />
      </div>
    </main>
  )
}
