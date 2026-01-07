import Navigation from "@/components/navigation"
import AppleFooter from "@/components/apple-footer"
import DevelopersHero from "@/components/developers-hero"
import DevelopersJumpNav from "@/components/developers-jump-nav"
import DevelopersRaceCertification from "@/components/developers-race-certification"
import DevelopersAISection from "@/components/developers-ai-section"
import DevelopersSolutionsSection from "@/components/developers-solutions-section"
import DevelopersTechnologiesSection from "@/components/developers-technologies-section"
import DevelopersLanguagesSection from "@/components/developers-languages-section"
import DevelopersFeaturedSolutions from "@/components/developers-featured-solutions"
import DevelopersCommunitySection from "@/components/developers-community-section"
import DevelopersResourcesSection from "@/components/developers-resources-section"

export default function DevelopersPage() {
  return (
    <main className="min-h-screen bg-white text-[#1d1d1f]">
      <Navigation />
      <DevelopersHero />
      <DevelopersJumpNav />
      <DevelopersRaceCertification />
      <DevelopersAISection />
      <DevelopersSolutionsSection />
      <DevelopersTechnologiesSection />
      <DevelopersLanguagesSection />
      <DevelopersFeaturedSolutions />
      <DevelopersCommunitySection />
      <DevelopersResourcesSection />
      <AppleFooter />
    </main>
  )
}
