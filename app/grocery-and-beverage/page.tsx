"use client"

import BeyouNavigation from "@/components/lidl-navigation"
import BeyouFooter from "@/components/lidl-footer"
import PromotionalBanner from "@/components/promotional-banner"
import DealsCarousel from "@/components/deals-carousel"
import ProductsGrid from "@/components/products-grid"
import PromotionalSection from "@/components/promotional-section"
import AdditionalProductsGrid from "@/components/additional-products-grid"
import BackToSchoolSection from "@/components/back-to-school-section"
import FinalProductsGrid from "@/components/final-products-grid"
import DailyDealsSection from "@/components/daily-deals-section"
import FeaturedRecipesSection from "@/components/featured-recipes-section" // Added featured recipes import

export default function GroceryAndBeveragePage() {
  return (
    <div
      className="w-full font-black"
      style={{ paddingTop: "0", fontFamily: "'Arial Black', 'Helvetica Bold', sans-serif" }}
    >
      <style jsx global>{`
        body {
          padding-top: 0 !important;
        }
        .grocery-page * {
          font-family: 'Arial Black', 'Helvetica Bold', sans-serif !important;
          font-weight: 900 !important;
        }
      `}</style>
      <main className="min-h-screen bg-white m-0 p-0 grocery-page">
        <BeyouNavigation />
        <PromotionalBanner />
        <DealsCarousel />
        <ProductsGrid />
        <PromotionalSection />
        <AdditionalProductsGrid />
        <BackToSchoolSection />
        <FinalProductsGrid />
        <DailyDealsSection />
        <FeaturedRecipesSection /> {/* Added featured recipes section */}
        <div className="min-h-[calc(100vh-200px)]"></div>
        <BeyouFooter />
      </main>
    </div>
  )
}
