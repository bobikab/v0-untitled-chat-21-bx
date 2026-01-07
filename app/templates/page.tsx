import { Suspense } from "react"
import Navigation from "@/components/navigation"
import AppleFooter from "@/components/apple-footer"
import TemplatesHero from "@/components/templates-hero"
import TemplatesSidebar from "@/components/templates-sidebar"
import TemplatesGrid from "@/components/templates-grid"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Featured Website Templates",
  description: "Browse our collection of professionally designed website templates for every need",
}

export default function TemplatesPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navigation forceWhite={true} />

      <div className="max-w-[1440px] mx-auto px-6 py-12">
        <TemplatesHero />

        <div className="flex gap-8 mt-8">
          <aside className="w-64 flex-shrink-0 hidden lg:block">
            <TemplatesSidebar />
          </aside>

          <div className="flex-1">
            <Suspense fallback={<div className="py-16 text-center">Loading templates...</div>}>
              <TemplatesGrid />
            </Suspense>
          </div>
        </div>
      </div>

      <AppleFooter />
    </main>
  )
}
