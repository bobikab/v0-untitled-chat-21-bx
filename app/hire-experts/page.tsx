import type { Metadata } from "next"
import Navigation from "@/components/navigation"
import AppleFooter from "@/components/apple-footer"
import HireExpertsHero from "@/components/hire-experts-hero"
import HireExpertsWhyMarketers from "@/components/hire-experts-why-marketers"
import HireExpertsWhyPartner from "@/components/hire-experts-why-partner"
import HireExpertsHowToFind from "@/components/hire-experts-how-to-find"
import HireExpertsBecomePartner from "@/components/hire-experts-become-partner"
import HireExpertsTestimonials from "@/components/hire-experts-testimonials"

export const metadata: Metadata = {
  title: "Hire Experts | NeXT",
  description:
    "Find a freelancer or agency to help with your next project. Get matched with the best Certified Partner for the job.",
}

export default function HireExpertsPage() {
  return (
    <main className="min-h-screen bg-white text-[#1d1d1f]">
      <Navigation />

      <section aria-labelledby="hire-experts-hero">
        <HireExpertsHero />
      </section>

      <section aria-labelledby="why-marketers">
        <HireExpertsWhyMarketers />
      </section>

      <section aria-labelledby="why-partner">
        <HireExpertsWhyPartner />
      </section>

      <section aria-labelledby="how-to-find">
        <HireExpertsHowToFind />
      </section>

      <section aria-labelledby="become-partner">
        <HireExpertsBecomePartner />
      </section>

      <section aria-labelledby="testimonials">
        <HireExpertsTestimonials />
      </section>

      <AppleFooter />
    </main>
  )
}
