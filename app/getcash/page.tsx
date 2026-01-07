import Navigation from "@/components/navigation"
import IphoneSubheader from "@/components/iphone-subheader"
import GetCashPageClient from "@/components/getcash-page-client"
import GetCashHelpSection from "@/components/getcash-help-section"
import GetCashQuestionsSection from "@/components/getcash-questions-section"
import SiteFooter from "@/components/site-footer"

const GREY_BG = "#f5f5f7"

export const metadata = {
  title: "Carrier deals | Get Cash",
  description: "Compare carrier deals for iPhone and get instant credits.",
}

export default function GetCashPage() {
  return (
    <>
      {/* Navigation with requested grey background and NO GAP below */}
      <div
        role="banner"
        className="relative z-50 border-b"
        style={{ backgroundColor: GREY_BG, borderColor: "#e5e5ea" }}
      >
        <Navigation />
      </div>

      {/* iPhone header directly under Navigation (no space) + popup sticky on scroll */}
      <IphoneSubheader activeKey="carrier-deals" bg={GREY_BG} popupOnScroll />

      {/* Page content */}
      <div className="bg-white">
        <GetCashPageClient />
        <GetCashHelpSection />
        <GetCashQuestionsSection />
        <SiteFooter forceLight />
      </div>
    </>
  )
}
