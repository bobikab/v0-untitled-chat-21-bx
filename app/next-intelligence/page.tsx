import { NextIntelligenceHero } from "@/components/next-intelligence-hero"
import { NextIntelligenceShowcase } from "@/components/next-intelligence-showcase"
import { NextIntelligenceCommunication } from "@/components/next-intelligence-communication"
import { NextIntelligenceFeaturesCarousel } from "@/components/next-intelligence-features-carousel"
import { NextIntelligenceImages } from "@/components/next-intelligence-images"
import { NextIntelligenceVisual } from "@/components/next-intelligence-visual"
import { NextIntelligenceProductivity } from "@/components/next-intelligence-productivity"
import { NextIntelligenceCreativeCarousel } from "@/components/next-intelligence-creative-carousel"
import { NextIntelligenceChatGPT } from "@/components/next-intelligence-chatgpt"
import { NextIntelligencePrivacy } from "@/components/next-intelligence-privacy"
import Navigation from "@/components/navigation"
import SiteFooter from "@/components/site-footer"

export default function NextIntelligencePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <NextIntelligenceHero />
      <NextIntelligenceShowcase />
      <NextIntelligenceCommunication />
      <NextIntelligenceFeaturesCarousel />
      <NextIntelligenceImages />
      <NextIntelligenceVisual />
      <NextIntelligenceProductivity />
      <NextIntelligenceCreativeCarousel />
      <NextIntelligenceChatGPT />
      <NextIntelligencePrivacy />
      <SiteFooter />
    </div>
  )
}
