'use client'

import Navigation from "@/components/navigation"
import PromoBanner from "@/components/promo-banner"
import IpadAirHero from "@/components/ipad-air-hero"
import IpadAirColorsSection from "@/components/ipad-air-colors-section"
import IpadAirHighlightsSection from "@/components/ipad-air-highlights-section"
import IpadAirSizesSection from "@/components/ipad-air-sizes-section"
import IpadAirM3Section from "@/components/ipad-air-m3-section"
import IpadAirAppleIntelligenceSection from "@/components/ipad-air-apple-intelligence-section"
import IpadAirPrivacySection from "@/components/ipad-air-privacy-section"
import IpadAirPencilSection from "@/components/ipad-air-pencil-section"
import IpadAirWhyBuySection from "@/components/ipad-air-why-buy-section"
import IpadAirDesignedToMakeADifferenceSection from "@/components/ipad-air-designed-to-make-a-difference-section"
import IpadAirConnectivitySection from "@/components/ipad-air-connectivity-section"
import IpadAirCameraSection from "@/components/ipad-air-camera-section"
import IpadAirStickyNav from "@/components/ipad-air-sticky-nav"
import AppleFooter from "@/components/apple-footer"

export default function IpadAirPage() {
  return (
    <>
      <Navigation navBg="#d9edf7" />
      <IpadAirStickyNav />
      <PromoBanner />
      <main>
        <IpadAirHero />
        <IpadAirColorsSection />
        <IpadAirHighlightsSection />
        <IpadAirSizesSection />
        <IpadAirM3Section />
        <IpadAirAppleIntelligenceSection />
        <IpadAirPrivacySection />
        <IpadAirPencilSection />
        <IpadAirWhyBuySection />
        <IpadAirDesignedToMakeADifferenceSection />
        <IpadAirConnectivitySection />
        <IpadAirCameraSection />
      </main>
      <AppleFooter />
    </>
  )
}
