"use client"

import { useState } from "react"
import { ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

const categories = [
  { id: "all", label: "All", icon: "☰" },
  { id: "featured", label: "Featured", icon: "📊", active: true },
  { id: "landing", label: "Landing Pages", icon: "📄" },
  { id: "free", label: "Free", icon: "🎁" },
  { id: "architecture", label: "Architecture & Design", icon: "🏛️" },
  { id: "arts", label: "Arts & Entertainment", icon: "🎨" },
  { id: "blog", label: "Blog & Editorial", icon: "📝" },
  { id: "community", label: "Community & Nonprofit", icon: "👥" },
  { id: "documentation", label: "Documentation", icon: "📚" },
  { id: "education", label: "Education", icon: "🎓" },
  { id: "environment", label: "Environment", icon: "🌍" },
  { id: "food", label: "Food & Drink", icon: "🍽️" },
  { id: "government", label: "Government", icon: "🏛️" },
  { id: "hr", label: "HR & Hiring", icon: "💼" },
  { id: "beauty", label: "Hair & Beauty", icon: "💇" },
  { id: "home", label: "Home Services", icon: "🏠" },
  { id: "launch", label: "Launch & Coming Soon", icon: "🚀" },
  { id: "medical", label: "Medical", icon: "⚕️" },
  { id: "music", label: "Music & Audio", icon: "🎵" },
  { id: "personal", label: "Personal", icon: "👤" },
  { id: "portfolio", label: "Portfolio & Agency", icon: "💼" },
]

export default function TemplatesSidebar() {
  const [activeCategory, setActiveCategory] = useState("featured")

  return (
    <div className="space-y-0.5">
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => setActiveCategory(category.id)}
          className={cn(
            "w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-sm transition-colors text-left",
            activeCategory === category.id
              ? "bg-[#f5f5f7] text-[#1d1d1f] font-medium"
              : "text-[#6e6e73] hover:bg-[#f5f5f7]/50 hover:text-[#1d1d1f]",
          )}
        >
          <span className="text-sm">{category.icon}</span>
          <span className="flex-1 text-sm">{category.label}</span>
          {activeCategory === category.id && <ChevronRight className="h-3.5 w-3.5 text-[#86868b]" />}
        </button>
      ))}
    </div>
  )
}
