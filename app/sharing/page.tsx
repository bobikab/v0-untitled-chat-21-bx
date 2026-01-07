import Navigation from "@/components/navigation"
import SharingHero from "@/components/sharing-hero"
import SharingStickySubheader from "@/components/sharing-sticky-subheader"
import SharingSetupSection from "@/components/sharing-setup-section"
import SharingPrivacySubscriptions from "@/components/sharing-privacy-subscriptions"
import SharingServicesSection from "@/components/sharing-services-section"
import SharingParentalControlsSection from "@/components/sharing-parental-controls"
import SharingParentalControlsCards from "@/components/sharing-parental-controls-cards"
import SharingPurchasingPower from "@/components/sharing-purchasing-power"
import SharingFAQ from "@/components/sharing-faq"
import SiteFooter from "@/components/site-footer"

export const metadata = {
  title: "Family Sharing | Bulgare",
  description: "Share what you love with who you love.",
}

export default function SharingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation (unchanged) */}
      <header className="z-40">
        <div id="sharing-nav-wrapper" className="sticky top-[var(--country-selector-height,44px)] z-40 bg-[#2563eb]">
          <Navigation forceBlack customBgColor="#2563eb" />
        </div>

        {/* Popup sub-header that overlays Navigation on scroll */}
        <SharingStickySubheader navWrapperId="sharing-nav-wrapper" />
      </header>

      <main>
        <SharingHero />
        <SharingSetupSection />
        <SharingPrivacySubscriptions />
        <SharingServicesSection />
        <SharingParentalControlsSection />
        <SharingParentalControlsCards />
        <SharingPurchasingPower />
        <SharingFAQ />
        <SiteFooter />
      </main>
    </div>
  )
}
