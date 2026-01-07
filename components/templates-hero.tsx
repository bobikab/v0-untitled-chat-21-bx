"use client"

import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"

export default function TemplatesHero() {
  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-[#6e6e73]">
        <a href="#" className="hover:text-[#0071e3] transition-colors">
          Templates
        </a>
        <span>›</span>
        <a href="#" className="hover:text-[#0071e3] transition-colors">
          Categories
        </a>
        <span>›</span>
        <span className="text-[#1d1d1f]">Featured</span>
      </nav>

      {/* Title */}
      <h1 className="text-5xl font-semibold text-[#1d1d1f] tracking-tight">Featured Website Templates</h1>

      {/* Search Bar */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#86868b]" />
        <Input
          type="text"
          placeholder="Search for templates"
          className="pl-10 h-11 bg-[#f5f5f7] border-none rounded-lg text-[#1d1d1f] placeholder:text-[#86868b] focus-visible:ring-1 focus-visible:ring-[#0071e3]"
        />
      </div>
    </div>
  )
}
