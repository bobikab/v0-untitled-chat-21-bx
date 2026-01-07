import Navigation from "@/components/navigation"
import ProductNav from "@/components/product-nav"
import CompareModelsHeader from "@/components/compare-models-header"
import HeroChooseSection from "@/components/hero-choose-section"
import ProductComparisonGrid from "@/components/product-comparison-grid"
import AppleFooter from "@/components/apple-footer"

export default function ComparePage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {" "}
      {/* Set overall background to white */}
      {/* Main global nav is sticky on this page */}
      <Navigation sticky={true} />
      {/* Secondary product-specific nav (now with white background) */}
      <ProductNav
        productName="MacBook Pro"
        links={[
          { name: "Overview", href: "#overview" },
          { name: "Tech Specs", href: "#tech-specs" },
          { name: "Compare", href: "#compare", active: true },
          { name: "Switch from PC to Mac", href: "#switch" },
        ]}
      />
      <main className="flex-1">
        <CompareModelsHeader />
        <HeroChooseSection />
        <ProductComparisonGrid />
        {/* Add more sections here as needed for comparison details */}
      </main>
      {/* Using the client footer if it has interactive elements */}
      <AppleFooter />
    </div>
  )
}
