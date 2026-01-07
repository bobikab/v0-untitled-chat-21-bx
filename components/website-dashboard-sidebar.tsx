"use client"
import Link from "next/link"
import { ChevronRight, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { useState } from "react"

interface SidebarItem {
  label: string
  href: string
  hasSubmenu?: boolean
  badge?: string | number
  active?: boolean
}

const sidebarItems: SidebarItem[] = [
  { label: "Home", href: "#", active: true },
  { label: "Getting Paid", href: "#", hasSubmenu: true },
  { label: "Sales", href: "#", hasSubmenu: true },
  { label: "Catalog", href: "#", hasSubmenu: true },
  { label: "Blog", href: "#", hasSubmenu: true },
  { label: "Apps", href: "#", hasSubmenu: true, badge: 1 },
  { label: "Site & Mobile App", href: "#", hasSubmenu: true },
  { label: "Inbox", href: "#" },
  { label: "Customers & Leads", href: "#", hasSubmenu: true },
  { label: "Marketing", href: "#", hasSubmenu: true },
  { label: "AI Agents", href: "#", hasSubmenu: true, badge: "NEW" },
  { label: "Analytics", href: "#", hasSubmenu: true },
  { label: "Automations", href: "#", hasSubmenu: true },
  { label: "Settings", href: "#" },
  { label: "Website Content", href: "#", hasSubmenu: true },
  { label: "Developer Tools", href: "#", hasSubmenu: true },
]

export default function WebsiteDashboardSidebar() {
  const [quickActionsOpen, setQuickActionsOpen] = useState(false)

  return (
    <aside className="w-[214px] bg-[#2c2c2e] text-white h-screen fixed left-0 top-0 flex flex-col">
      {/* Quick Actions Dropdown */}
      <div className="p-3 border-b border-[#424245]">
        <button
          onClick={() => setQuickActionsOpen(!quickActionsOpen)}
          className="w-full flex items-center justify-between bg-white text-[#1d1d1f] px-3 py-2 rounded text-sm hover:bg-[#f5f5f7] transition-colors"
        >
          <span className="font-medium">Quick Actions</span>
          <ChevronDown className={cn("w-4 h-4 transition-transform", quickActionsOpen && "rotate-180")} />
        </button>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 overflow-y-auto py-2">
        {sidebarItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className={cn(
              "flex items-center justify-between px-4 py-2.5 text-sm hover:bg-[#3a3a3c] transition-colors relative group",
              item.active && "bg-[#3a3a3c]",
            )}
          >
            <span className="flex-1">{item.label}</span>
            <div className="flex items-center gap-2">
              {item.badge && (
                <span
                  className={cn(
                    "text-[10px] font-semibold px-1.5 py-0.5 rounded",
                    typeof item.badge === "number"
                      ? "bg-[#0071e3] text-white"
                      : "bg-[#ff9500] text-[#1d1d1f] font-bold",
                  )}
                >
                  {item.badge}
                </span>
              )}
              {item.hasSubmenu && <ChevronRight className="w-3.5 h-3.5 text-[#a1a1a6]" />}
            </div>
          </Link>
        ))}
      </nav>

      {/* Bottom Section */}
      <div className="border-t border-[#424245] p-3">
        <div className="text-[10px] text-[#a1a1a6] mb-2 flex items-center gap-1">
          <span>Built on</span>
          <span className="font-semibold text-white">WIX STUDIO</span>
        </div>
        <Button className="w-full bg-transparent border border-white text-white hover:bg-white hover:text-[#1d1d1f] text-sm py-2">
          <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
            />
          </svg>
          Edit Site
        </Button>
      </div>
    </aside>
  )
}
