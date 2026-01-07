import BrowsePartnersHero from "@/components/browse-partners-hero"
import BrowsePartnersFilters from "@/components/browse-partners-filters"
import BrowsePartnersGrid from "@/components/browse-partners-grid"

export default function BrowsePartnersPage() {
  return (
    <main className="min-h-screen bg-white">
      <BrowsePartnersHero />
      <div className="max-w-[1440px] mx-auto px-6 py-12">
        <div className="flex gap-8">
          <BrowsePartnersFilters />
          <BrowsePartnersGrid />
        </div>
      </div>
    </main>
  )
}
