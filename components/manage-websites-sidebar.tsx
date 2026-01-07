"use client"
import Link from "next/link"
import { ChevronRight, Star } from "lucide-react"
import { cn } from "@/lib/utils"

interface SidebarItem {
  label: string
  href: string
  hasSubmenu?: boolean
  badge?: string
  active?: boolean
}

const sidebarItems: SidebarItem[] = [
  { label: "Discover", href: "/discover" },
  { label: "Sites", href: "/manage-websites", active: true },
  { label: "Mobile Apps", href: "/mobile-apps" },
  { label: "Custom Templates", href: "/custom-templates" },
  { label: "Custom Apps", href: "/custom-apps" },
  { label: "Client Experience", href: "/client-experience", hasSubmenu: true },
  { label: "Billing & Subscriptions", href: "/billing", hasSubmenu: true },
  { label: "Customer Care Tickets", href: "/tickets" },
  { label: "Agency Profile", href: "/agency-profile", badge: "NEW" },
  { label: "Marketplace", href: "/marketplace" },
  { label: "Earnings", href: "/earnings", hasSubmenu: true },
  { label: "Team", href: "/team" },
  { label: "Settings", href: "/settings", hasSubmenu: true },
]

export default function ManageWebsitesSidebar() {
  return (
    <aside className="w-[192px] bg-[#2c2c2e] text-white h-screen fixed left-0 top-0 flex flex-col">
      {/* User Profile Section */}
      <div className="p-4 border-b border-[#424245]">
        <div className="mb-2">
          <h3 className="text-sm font-medium">bobi kab</h3>
          <p className="text-xs text-[#a1a1a6]">Role: Owner</p>
        </div>
        <div className="inline-flex items-center gap-1 bg-[#0071e3] text-white text-xs px-2 py-1 rounded">
          <Star className="w-3 h-3 fill-current" />
          <span className="font-medium">CREATOR</span>
          <Star className="w-3 h-3 fill-current" />
        </div>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 overflow-y-auto py-2">
        {sidebarItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className={cn(
              "flex items-center justify-between px-4 py-2 text-sm hover:bg-[#3a3a3c] transition-colors relative group",
              item.active && "bg-[#4a90e2] hover:bg-[#5a9ff2]",
            )}
          >
            <span className="flex-1">{item.label}</span>
            <div className="flex items-center gap-1">
              {item.badge && (
                <span className="bg-[#ff9500] text-white text-[10px] font-semibold px-1.5 py-0.5 rounded">
                  {item.badge}
                </span>
              )}
              {item.hasSubmenu && <ChevronRight className="w-3 h-3 text-[#a1a1a6]" />}
            </div>
          </Link>
        ))}
      </nav>
    </aside>
  )
}
