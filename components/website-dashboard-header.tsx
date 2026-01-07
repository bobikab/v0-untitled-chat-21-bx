"use client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Bell, MessageSquare, Search, ChevronDown, User } from "lucide-react"
import Link from "next/link"

interface WebsiteDashboardHeaderProps {
  websiteName: string
}

export default function WebsiteDashboardHeader({ websiteName }: WebsiteDashboardHeaderProps) {
  return (
    <header className="bg-[#1d1d1f] text-white border-b border-[#424245] sticky top-0 z-50">
      <div className="flex items-center justify-between px-4 h-14">
        {/* Left Section */}
        <div className="flex items-center gap-4">
          {/* Logo */}
          <Link href="/manage-websites" className="flex items-center gap-2">
            <div className="bg-white text-[#1d1d1f] w-8 h-8 rounded flex items-center justify-center font-bold text-sm">
              WIX
            </div>
            <span className="font-semibold text-sm">STUDIO</span>
          </Link>

          {/* User Avatar */}
          <button className="w-8 h-8 rounded bg-[#0071e3] flex items-center justify-center text-white font-semibold text-sm">
            BK
          </button>

          {/* Website Selector */}
          <button className="flex items-center gap-2 px-3 py-1.5 hover:bg-[#2c2c2e] rounded transition-colors">
            <span className="font-medium text-sm">{websiteName}</span>
            <ChevronDown className="w-4 h-4" />
          </button>

          {/* Navigation Dropdowns */}
          <button className="flex items-center gap-1 px-3 py-1.5 hover:bg-[#2c2c2e] rounded transition-colors text-sm">
            <span>Resources</span>
            <ChevronDown className="w-3.5 h-3.5" />
          </button>

          <button className="flex items-center gap-1 px-3 py-1.5 hover:bg-[#2c2c2e] rounded transition-colors text-sm">
            <span>Community</span>
            <ChevronDown className="w-3.5 h-3.5" />
          </button>

          <button className="flex items-center gap-1 px-3 py-1.5 hover:bg-[#2c2c2e] rounded transition-colors text-sm">
            <span>Help</span>
            <ChevronDown className="w-3.5 h-3.5" />
          </button>

          <Button
            size="sm"
            className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white text-xs px-3 py-1 h-7"
          >
            Upgrade
          </Button>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-3">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#a1a1a6]" />
            <Input
              type="text"
              placeholder="Search for tools, apps, help & more..."
              className="w-[320px] bg-[#2c2c2e] border-[#424245] text-white placeholder:text-[#a1a1a6] pl-10 h-9 text-sm"
            />
          </div>

          {/* Icons */}
          <Button variant="ghost" size="icon" className="hover:bg-[#2c2c2e] h-9 w-9">
            <MessageSquare className="w-5 h-5" />
          </Button>

          <Button variant="ghost" size="icon" className="hover:bg-[#2c2c2e] h-9 w-9 relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </Button>

          <Button variant="ghost" size="icon" className="hover:bg-[#2c2c2e] h-9 w-9 relative">
            <div className="w-5 h-5 bg-[#ff9500] rounded flex items-center justify-center text-[10px] font-bold">
              20+
            </div>
          </Button>

          {/* User Profile */}
          <button className="w-8 h-8 rounded-full overflow-hidden hover:ring-2 hover:ring-[#0071e3] transition-all">
            <div className="w-full h-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
          </button>

          {/* AI Button */}
          <Button className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white text-sm px-4 h-9">
            AI
          </Button>
        </div>
      </div>
    </header>
  )
}
