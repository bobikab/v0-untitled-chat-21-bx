import Navigation from "@/components/navigation"
import SiteFooter from "@/components/site-footer"
import { AppsHero } from "@/components/apps-hero"
import { AppsLatestUpdates } from "@/components/apps-latest-updates"
import { AppsCreativitySection } from "@/components/apps-creativity-section"
import { AppsCommunicationSection } from "@/components/apps-communication-section"
import { AppsExplorationSection } from "@/components/apps-exploration-section"
import { AppsProductivitySection } from "@/components/apps-productivity-section"
import { AppsEntertainmentSection } from "@/components/apps-entertainment-section"
import { AppsHealthSection } from "@/components/apps-health-section"
import { AppsNewsSection } from "@/components/apps-news-section"
import { AppsEvenMoreSection } from "@/components/apps-even-more-section"

export default function AppsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main>
        <AppsHero />
        <AppsLatestUpdates />
        <AppsCreativitySection />
        <AppsCommunicationSection />
        <AppsExplorationSection />
        <AppsProductivitySection />
        <AppsEntertainmentSection />
        <AppsHealthSection />
        <AppsNewsSection />
        <AppsEvenMoreSection />
      </main>
      <SiteFooter />
    </div>
  )
}
