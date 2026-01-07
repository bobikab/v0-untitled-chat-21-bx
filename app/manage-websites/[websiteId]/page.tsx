import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import WebsiteDashboardSidebar from "@/components/website-dashboard-sidebar"
import WebsiteDashboardHeader from "@/components/website-dashboard-header"
import { ExternalLink, MoreVertical, TrendingUp } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

// Mock data for website details
const mockWebsiteData: Record<string, any> = {
  "1": {
    id: 1,
    name: "BULGARSOFT",
    url: "https://bobikab04.wix...",
    thumbnail: "/modern-tech-website-with-blue-theme.jpg",
    plan: "Free plan",
    domain: "https://bobikab04.wix...",
    businessEmail: "No business email",
  },
  "2": {
    id: 2,
    name: "My Site 2",
    url: "https://bobikab04.wix...",
    thumbnail: "/elegant-fashion-website-dark-theme.jpg",
    plan: "Free plan",
    domain: "https://bobikab04.wix...",
    businessEmail: "No business email",
  },
}

export default function WebsiteDashboardPage({ params }: { params: { websiteId: string } }) {
  const website = mockWebsiteData[params.websiteId] || mockWebsiteData["1"]

  return (
    <div className="flex min-h-screen">
      <WebsiteDashboardSidebar />

      <div className="flex-1 ml-[214px]">
        <WebsiteDashboardHeader websiteName={website.name} />

        <main className="bg-[#f5f5f7] dark:bg-[#1d1d1f]">
          <div className="max-w-[1400px] mx-auto px-6 py-8">
            {/* Header Section */}
            <div className="flex items-center justify-between mb-8">
              <h1 className="text-4xl font-semibold text-[#1d1d1f] dark:text-white">Welcome back, bobi</h1>
              <div className="flex items-center gap-3">
                <Button variant="ghost" size="icon">
                  <MoreVertical className="w-5 h-5" />
                </Button>
                <Button variant="outline" className="bg-white dark:bg-[#2c2c2e] border-[#d2d2d7] dark:border-[#424245]">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View Live Site
                </Button>
                <Button className="bg-[#0071e3] hover:bg-[#0077ed] text-white">Edit Site</Button>
              </div>
            </div>

            {/* Website Info Card */}
            <Card className="bg-white dark:bg-[#2c2c2e] border-[#d2d2d7] dark:border-[#424245] p-6 mb-6">
              <div className="flex items-start gap-6">
                <div className="relative w-32 h-24 rounded-lg overflow-hidden flex-shrink-0">
                  <Image
                    src={website.thumbnail || "/placeholder.svg"}
                    alt={website.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <h2 className="text-2xl font-semibold text-[#1d1d1f] dark:text-white">{website.name}</h2>
                    <div className="bg-[#1d1d1f] dark:bg-[#3a3a3c] text-white text-xs px-3 py-1 rounded">
                      MADE ON WIX STUDIO
                    </div>
                  </div>
                  <div className="flex items-center gap-8 text-sm">
                    <div className="flex items-center gap-2">
                      <span className="text-[#6e6e73] dark:text-[#a1a1a6]">Free plan</span>
                      <Link href="#" className="text-[#0071e3] hover:underline">
                        Compare Plans
                      </Link>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[#6e6e73] dark:text-[#a1a1a6]">{website.domain}</span>
                      <ExternalLink className="w-3 h-3 text-[#6e6e73] dark:text-[#a1a1a6]" />
                      <Link href="#" className="text-[#0071e3] hover:underline">
                        Connect Domain
                      </Link>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[#6e6e73] dark:text-[#a1a1a6]">No business email</span>
                      <Link href="#" className="text-[#0071e3] hover:underline">
                        Connect
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-6">
                {/* Resources Section */}
                <Card className="bg-white dark:bg-[#2c2c2e] border-[#d2d2d7] dark:border-[#424245] p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-[#1d1d1f] dark:text-white mb-2">
                        Add a kit of resources to your client's Dashboard
                      </h3>
                      <p className="text-[#6e6e73] dark:text-[#a1a1a6] mb-4">
                        Upload video tutorials, helpful files and other resources for your client to easily access here.
                      </p>
                      <div className="flex gap-3">
                        <Button className="bg-[#0071e3] hover:bg-[#0077ed] text-white">Get Started</Button>
                        <Button variant="ghost" className="text-[#0071e3] hover:text-[#0077ed]">
                          Learn More
                        </Button>
                      </div>
                    </div>
                    <div className="ml-6">
                      <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900 dark:to-blue-800 rounded-lg flex items-center justify-center">
                        <svg
                          className="w-12 h-12 text-blue-600 dark:text-blue-300"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                </Card>

                {/* Analytics Section */}
                <Card className="bg-white dark:bg-[#2c2c2e] border-[#d2d2d7] dark:border-[#424245] p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <h3 className="text-xl font-semibold text-[#1d1d1f] dark:text-white">Analytics</h3>
                      <span className="text-xs bg-[#f5f5f7] dark:bg-[#3a3a3c] text-[#6e6e73] dark:text-[#a1a1a6] px-2 py-1 rounded">
                        No visitors at the moment
                      </span>
                    </div>
                    <Link href="#" className="text-[#0071e3] hover:underline text-sm">
                      View Your Site Analytics
                    </Link>
                  </div>

                  <div className="mb-4">
                    <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6] mb-4">
                      Your key stats for the <button className="text-[#0071e3] hover:underline">last 30 days</button>
                    </p>
                  </div>

                  <div className="grid grid-cols-4 gap-4 mb-4">
                    <div>
                      <p className="text-xs text-[#6e6e73] dark:text-[#a1a1a6] mb-1">Site sessions</p>
                      <p className="text-2xl font-semibold text-[#1d1d1f] dark:text-white">0</p>
                      <div className="h-1 bg-blue-500 rounded-full mt-2"></div>
                    </div>
                    <div>
                      <p className="text-xs text-[#6e6e73] dark:text-[#a1a1a6] mb-1">Total sales</p>
                      <p className="text-2xl font-semibold text-[#1d1d1f] dark:text-white">BGN 0.00</p>
                      <div className="h-1 bg-blue-500 rounded-full mt-2"></div>
                    </div>
                    <div>
                      <p className="text-xs text-[#6e6e73] dark:text-[#a1a1a6] mb-1">Total orders</p>
                      <p className="text-2xl font-semibold text-[#1d1d1f] dark:text-white">0</p>
                      <div className="h-1 bg-blue-500 rounded-full mt-2"></div>
                    </div>
                    <div>
                      <p className="text-xs text-[#6e6e73] dark:text-[#a1a1a6] mb-1">Form submissions</p>
                      <p className="text-2xl font-semibold text-[#1d1d1f] dark:text-white">0</p>
                      <div className="h-1 bg-blue-500 rounded-full mt-2"></div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-4 border-t border-[#d2d2d7] dark:border-[#424245]">
                    <TrendingUp className="w-4 h-4 text-[#0071e3]" />
                    <Link href="#" className="text-sm text-[#0071e3] hover:underline">
                      Help me grow my site traffic
                    </Link>
                  </div>

                  <div className="flex items-center justify-between mt-4 text-xs text-[#6e6e73] dark:text-[#a1a1a6]">
                    <span>Updated now</span>
                    <button className="text-[#0071e3] hover:underline">Refresh</button>
                    <button className="text-[#0071e3] hover:underline flex items-center gap-1">
                      Add Stats
                      <span className="text-lg">+</span>
                    </button>
                  </div>
                </Card>

                {/* Activity Feed */}
                <Card className="bg-white dark:bg-[#2c2c2e] border-[#d2d2d7] dark:border-[#424245] p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-xl font-semibold text-[#1d1d1f] dark:text-white">Activity feed</h3>
                      <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">Your most recent updates.</p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="bg-[#0071e3] text-white border-[#0071e3] hover:bg-[#0077ed]"
                      >
                        Priority
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-[#d2d2d7] dark:border-[#424245] bg-transparent"
                      >
                        Date
                      </Button>
                    </div>
                  </div>

                  <div className="text-center py-8">
                    <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6] mb-6">Action Required</p>
                    <div className="bg-[#f5f5f7] dark:bg-[#3a3a3c] rounded-lg p-4 flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-red-100 dark:bg-red-900 flex items-center justify-center flex-shrink-0">
                        <span className="text-red-600 dark:text-red-300 font-semibold">G</span>
                      </div>
                      <div className="flex-1 text-left">
                        <h4 className="font-semibold text-[#1d1d1f] dark:text-white mb-1">
                          Search Performance on Google
                        </h4>
                        <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6] mb-3">
                          Reconnect Google Search Console to see your site's performance in search results.
                        </p>
                        <Button size="sm" className="bg-[#0071e3] hover:bg-[#0077ed] text-white">
                          Reconnect Now
                        </Button>
                      </div>
                      <span className="text-xs text-[#6e6e73] dark:text-[#a1a1a6]">4 hours ago</span>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                <Card className="bg-white dark:bg-[#2c2c2e] border-[#d2d2d7] dark:border-[#424245] p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-[#1d1d1f] dark:text-white">Suggested for you</h3>
                    <Link href="#" className="text-sm text-[#0071e3] hover:underline">
                      View All
                    </Link>
                  </div>
                  <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6] mb-6">Personalized for what you need.</p>

                  <div className="space-y-4">
                    <div className="bg-[#f5f5f7] dark:bg-[#3a3a3c] rounded-lg p-4">
                      <div className="flex items-start gap-3 mb-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-green-200 dark:from-green-900 dark:to-green-800 rounded-lg flex items-center justify-center flex-shrink-0">
                          <svg
                            className="w-6 h-6 text-green-600 dark:text-green-300"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z"
                            />
                          </svg>
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-[#1d1d1f] dark:text-white mb-2">
                            Offer coupons to customers
                          </h4>
                          <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6] mb-3">
                            Treat your customers to special discounts, free shipping and more - so they have a great
                            reason to make a purchase.
                          </p>
                          <Button size="sm" className="bg-[#0071e3] hover:bg-[#0077ed] text-white w-full">
                            Create a Coupon
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
