import Navigation from "@/components/navigation"
import AppleFooter from "@/components/apple-footer"
import Link from "next/link"
import { getRoutesByCategory } from "@/lib/routes"

export const revalidate = 30

export default async function SiteMapPage() {
  const routesByCategory = await getRoutesByCategory()

  const categoryTitles: Record<string, string> = {
    main: "Основни страници",
    shopping: "Продукти и пазаруване",
    account: "Акаунт и плащане",
    business: "Бизнес и корпоративни",
    services: "Услуги и поддръжка",
    contact: "Контакти и локации",
    bulgare: "Bulgare специфични",
    grocery: "Хранителни стоки и напитки",
    legal: "Правна информация",
    site: "Информация за сайта",
  }

  return (
    <main className="min-h-screen bg-white">
      <Navigation solidWhite={true} />

      <div className="pt-[44px] pb-16">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-12 pt-12">Bulgare карта на сайта</h1>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12 mb-16">
            {Object.entries(routesByCategory).map(([category, routes]) => (
              <div key={category}>
                <h2 className="text-xl font-semibold text-[#1d1d1f] mb-4">{categoryTitles[category] || category}</h2>
                <ul className="space-y-2">
                  {routes.map((route) => (
                    <li key={route.id}>
                      <Link href={route.url_slug} className="text-[#0066cc] hover:underline">
                        {route.page_name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <AppleFooter />
    </main>
  )
}
