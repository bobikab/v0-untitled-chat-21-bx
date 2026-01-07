"use client"

import { useState } from "react"

interface Tab {
  id: string
  label: string
  isActive: boolean
}

interface FeatureTabsProps {
  tabs: Tab[]
}

export default function FeatureTabs({ tabs: initialTabs }: FeatureTabsProps) {
  const [tabs, setTabs] = useState(initialTabs)

  const handleTabClick = (id: string) => {
    setTabs(
      tabs.map((tab) => ({
        ...tab,
        isActive: tab.id === id,
      })),
    )
  }

  return (
    <div className="border-b border-[#333333]">
      <div className="flex flex-wrap justify-center">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => handleTabClick(tab.id)}
            className={`px-6 py-4 text-lg font-medium transition-colors duration-200 relative ${
              tab.isActive ? "text-white" : "text-[#86868b] hover:text-white"
            }`}
            aria-selected={tab.isActive}
          >
            {tab.label}
            {tab.isActive && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-white"></span>}
          </button>
        ))}
      </div>
    </div>
  )
}
