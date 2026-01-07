import Navigation from "@/components/navigation"
import HeroChooseSection from "@/components/hero-choose-section"
import UseCasesSection from "@/components/use-cases-section"
import AppleFooter from "@/components/apple-footer"

export default function HelpMeChoosePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation is explicitly not sticky on this page */}
      <Navigation sticky={false} />

      {/* This div is the "Help Me Choose" bar that needs to be sticky */}
      <div className="sticky top-0 z-10 bg-[#f5f5f7] dark:bg-[#1d1d1f] py-3 border-b border-[#d2d2d7] dark:border-[#424245]">
        <div className="max-w-[980px] mx-auto px-4 sm:px-6">
          <h2 className="text-sm text-[#1d1d1f] dark:text-[#f5f5f7] font-medium">Help Me Choose</h2>
        </div>
      </div>
      <main className="flex-1">
        <HeroChooseSection />
        <UseCasesSection />
      </main>
      <AppleFooter />
    </div>
  )
}
