import Navigation from "@/components/navigation"
import MusicLiveSection from "@/components/music-live-section"
import MusicClassicalSection from "@/components/music-classical-section"
import ExclusiveContentSection from "@/components/exclusive-content-section"
import AppleMusicStickyNav from "@/components/apple-music-sticky-nav"
import AppleMusicHeroWithPricing from "@/components/apple-music-hero-with-pricing"
import AppleMusicPromotionalBanner from "@/components/apple-music-promotional-banner"
import MusicNewSectionOne from "@/components/music-new-section-one"
import MusicNewSectionTwo from "@/components/music-new-section-two"
import AppleMusicPricingComparison from "@/components/apple-music-pricing-comparison"
import BulgareFooter from "@/components/apple-footer"
import WorkingWithAppleMusic from "@/components/working-with-apple-music"
import AppleMusicFaq from "@/components/apple-music-faq"
import { getAllSubscriptionsData } from "@/lib/subscriptions-data"

export default async function SubscriptionsPage() {
  const data = await getAllSubscriptionsData()

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navigation navBg="bg-white" />
      {data.stickyNav && <AppleMusicStickyNav data={data.stickyNav} />}
      <main className="flex-1">
        {/* Header Section */}
        {data.hero && data.pricingPlans && (
          <AppleMusicHeroWithPricing hero={data.hero} pricingPlans={data.pricingPlans} />
        )}
        {/* Promotional Banner */}
        <AppleMusicPromotionalBanner />
        {/* Content Sections */}
        {data.contentSections.map((section) => {
          if (section.section_type === "live") {
            return <MusicLiveSection key={section.id} data={section} />
          } else if (section.section_type === "classical") {
            return <MusicClassicalSection key={section.id} data={section} />
          } else if (section.section_type === "exclusive") {
            return <ExclusiveContentSection key={section.id} data={section} />
          } else if (section.section_type === "new_one") {
            return <MusicNewSectionOne key={section.id} data={section} />
          } else if (section.section_type === "new_two") {
            return <MusicNewSectionTwo key={section.id} data={section} />
          }
          return null
        })}
        {/* Pricing Comparison */}
        {data.pricingHeader &&
          data.comparisonPlans &&
          data.pricingFeatures &&
          data.promotionalCards &&
          data.studentBanner && (
            <AppleMusicPricingComparison
              header={data.pricingHeader}
              plans={data.comparisonPlans}
              features={data.pricingFeatures}
              promotionalCards={data.promotionalCards}
              studentBanner={data.studentBanner}
            />
          )}
        {/* FAQ */}
        {data.faq && data.faqItems && <AppleMusicFaq faq={data.faq} items={data.faqItems} />}
        {/* Working with Apple Music */}
        {data.working && <WorkingWithAppleMusic data={data.working} />}
        <BulgareFooter />
      </main>
    </div>
  )
}
