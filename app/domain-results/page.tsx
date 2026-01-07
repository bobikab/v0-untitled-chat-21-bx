import type { Metadata } from "next"
import { Suspense } from "react"
import DomainResultsClient from "@/components/domain-results-client"
import Navigation from "@/components/navigation"
import CountrySelector from "@/components/country-selector"
import DomainSearch from "@/components/domain-search"
import AppleFooter from "@/components/apple-footer"

export const metadata: Metadata = {
  robots: {
    index: true,
    follow: true,
  },
}

export default function DomainResultsPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-black text-[#1d1d1f] dark:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "NeXT Търсене на Домейни",
            description: "Търсете и регистрирайте домейни с най-добрите цени в България",
            url: `${process.env.NEXT_PUBLIC_BASE_URL || "https://benext.bg"}/domain-results`,
            applicationCategory: "BusinessApplication",
            offers: {
              "@type": "AggregateOffer",
              priceCurrency: "BGN",
              description: "Домейни с конкурентни цени в България",
              offerCount: "1000+",
            },
            potentialAction: {
              "@type": "SearchAction",
              target: {
                "@type": "EntryPoint",
                urlTemplate: `${process.env.NEXT_PUBLIC_BASE_URL || "https://benext.bg"}/domain-results?search={search_term_string}`,
              },
              "query-input": "required name=search_term_string",
            },
          }),
        }}
      />
      <CountrySelector />
      <Navigation />
      <div className="border-b border-[#d1d1d6] dark:border-[#333333]">
        <Suspense fallback={<div className="w-full py-16 flex justify-center items-center">Loading search...</div>}>
          <DomainSearch />
        </Suspense>
      </div>

      <Suspense fallback={<div className="w-full py-16 flex justify-center items-center">Loading results...</div>}>
        <DomainResultsClient />
      </Suspense>

      <AppleFooter />
    </main>
  )
}
