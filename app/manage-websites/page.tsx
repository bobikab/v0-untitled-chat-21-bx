"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import ManageWebsitesSidebar from "@/components/manage-websites-sidebar"
import { Search, Filter, Download, Grid3x3, List, FolderPlus, Plus, MoreVertical } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

// Mock data for websites
const mockWebsites = [
  {
    id: 1,
    name: "BULGARSOFT",
    url: "https://bobikab04.wix...",
    status: "published",
    thumbnail: "/modern-tech-website-with-blue-theme.jpg",
  },
  {
    id: 2,
    name: "My Site 2",
    url: "https://bobikab04.wix...",
    status: "published",
    thumbnail: "/elegant-fashion-website-dark-theme.jpg",
  },
  {
    id: 3,
    name: "My Site 8",
    url: "https://bobikab04.wix...",
    status: "not published",
    thumbnail: "/minimalist-portfolio.png",
  },
  {
    id: 4,
    name: "Мив Глобал Маркет",
    url: "https://bobikab04.wix...",
    status: "published",
    thumbnail: "/ecommerce-marketplace-website.jpg",
  },
  {
    id: 5,
    name: "My Site",
    url: "https://bobikab04.wix...",
    status: "published",
    thumbnail: "/corporate-business-website.png",
  },
  {
    id: 6,
    name: "My Site 3",
    url: "https://bobikab04.wix...",
    status: "published",
    thumbnail: "/creative-agency-website.png",
  },
  {
    id: 7,
    name: "My Site 8",
    url: "https://bobikab04.wix...",
    status: "published",
    thumbnail: "/professional-services-website.png",
  },
  {
    id: 8,
    name: "My Site 4",
    url: "https://bobikab04.wix...",
    status: "published",
    thumbnail: "/modern-tech-startup-website-dark-blue.jpg",
  },
  {
    id: 9,
    name: "My Site 9",
    url: "https://bobikab04.wix...",
    status: "not published",
    thumbnail: "/digital-marketing-website-purple-gradient.jpg",
  },
  {
    id: 10,
    name: "My Site 5",
    url: "https://bobikab04.wix...",
    status: "not published",
    thumbnail: "/law-firm-website-professional.png",
  },
  {
    id: 11,
    name: "My Site 6",
    url: "https://bobikab04.wix...",
    status: "not published",
    thumbnail: "/restaurant-website-food.png",
  },
]

export default function ManageWebsitesPage() {
  return (
    <div className="flex min-h-screen bg-[#f5f5f7] dark:bg-[#1d1d1f]">
      <ManageWebsitesSidebar />

      <main className="flex-1 ml-[192px]">
        <div className="max-w-[1400px] mx-auto px-6 py-8">
          {/* Header Section */}
          <div className="mb-8">
            <h1 className="text-5xl font-semibold text-[#1d1d1f] dark:text-white mb-2">Sites</h1>
            <p className="text-xl text-[#6e6e73] dark:text-[#a1a1a6]">
              View and manage all your websites in one place.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 mb-6">
            <Button
              variant="outline"
              className="bg-white dark:bg-[#2c2c2e] border-[#d2d2d7] dark:border-[#424245] text-[#1d1d1f] dark:text-white hover:bg-[#f5f5f7] dark:hover:bg-[#3a3a3c]"
            >
              <FolderPlus className="w-4 h-4 mr-2" />
              Create New Folder
            </Button>
            <Button className="bg-[#0071e3] hover:bg-[#0077ed] text-white">
              <Plus className="w-4 h-4 mr-2" />
              Create New Site
            </Button>
          </div>

          {/* Filters and Search Bar */}
          <div className="bg-white dark:bg-[#2c2c2e] rounded-xl p-4 mb-6 shadow-sm">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-[#1d1d1f] dark:text-white font-medium">All sites</span>
                  <span className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">({mockWebsites.length})</span>
                </div>
                <Button variant="ghost" size="sm" className="text-[#0071e3] hover:text-[#0077ed] hover:bg-transparent">
                  Manage View
                </Button>
              </div>

              <div className="flex items-center gap-3">
                <Button variant="outline" size="sm" className="border-[#d2d2d7] dark:border-[#424245] bg-transparent">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
                <Button variant="outline" size="sm" className="border-[#d2d2d7] dark:border-[#424245] bg-transparent">
                  <Download className="w-4 h-4" />
                </Button>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#6e6e73] dark:text-[#a1a1a6]" />
                  <Input
                    placeholder="Search..."
                    className="pl-10 w-64 bg-[#f5f5f7] dark:bg-[#1d1d1f] border-[#d2d2d7] dark:border-[#424245]"
                  />
                </div>
                <div className="flex gap-1 border border-[#d2d2d7] dark:border-[#424245] rounded-md p-1">
                  <Button variant="ghost" size="icon" className="h-8 w-8 bg-[#0071e3] text-white hover:bg-[#0077ed]">
                    <Grid3x3 className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-[#f5f5f7] dark:hover:bg-[#3a3a3c]">
                    <List className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Websites Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockWebsites.map((website) => (
              <Link key={website.id} href={`/manage-websites/${website.id}`}>
                <Card className="bg-white dark:bg-[#2c2c2e] border-[#d2d2d7] dark:border-[#424245] overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group">
                  {/* Thumbnail */}
                  <div className="relative h-48 bg-[#f5f5f7] dark:bg-[#1d1d1f] overflow-hidden">
                    <Image
                      src={website.thumbnail || "/placeholder.svg"}
                      alt={website.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {/* Built on Badge */}
                    <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                      Built on <span className="font-semibold">NeXT STUDIO</span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <h3 className="text-base font-semibold text-[#1d1d1f] dark:text-white mb-1 truncate">
                          {website.name}
                        </h3>
                        <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6] truncate">{website.url}</p>
                        {website.status === "not published" && (
                          <p className="text-xs text-[#6e6e73] dark:text-[#a1a1a6] mt-1">Not published</p>
                        )}
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 -mr-2 hover:bg-[#f5f5f7] dark:hover:bg-[#3a3a3c]"
                        onClick={(e) => {
                          e.preventDefault()
                          e.stopPropagation()
                        }}
                      >
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
