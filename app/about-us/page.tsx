import { AboutHeroSection } from "@/components/about-hero-section"
import { AboutStatsSection } from "@/components/about-stats-section"
import { AboutCompanySection } from "@/components/about-company-section"
import { AboutHistorySection } from "@/components/about-history-section"

export default function AboutUsPage() {
  return (
    <main className="min-h-screen">
      <AboutHeroSection />
      <AboutStatsSection />
      <AboutCompanySection />
      <AboutHistorySection />
    </main>
  )
}
