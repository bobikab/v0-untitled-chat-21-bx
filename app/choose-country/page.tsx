import Navigation from "@/components/navigation"
import AppleFooter from "@/components/apple-footer"
import { regions } from "@/lib/countries"
import Link from "next/link"

export default function ChooseCountryPage() {
  return (
    <div className="bg-white dark:bg-black text-black dark:text-white">
      <Navigation solidWhite={true} />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-4xl font-semibold pb-4 mb-8 border-b border-gray-200 dark:border-gray-800 text-[#1d1d1f] dark:text-white">
          Choose Your Country or Region
        </h1>

        {regions.map((region) => (
          <section key={region.name} className="mb-12">
            <h2 className="text-3xl font-semibold mb-6 text-[#1d1d1f] dark:text-white">{region.name}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-3">
              {region.countries.map((country) => (
                <Link
                  key={country.name}
                  href={country.href}
                  className="text-sm text-blue-600 dark:text-blue-500 hover:underline"
                >
                  {country.name}
                </Link>
              ))}
            </div>
          </section>
        ))}
      </main>
      <div className="bg-[#f5f5f7] dark:bg-[#1d1d1f]">
        <AppleFooter />
      </div>
    </div>
  )
}
