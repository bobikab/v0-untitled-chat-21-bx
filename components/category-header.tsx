"use client"

import { useState, useEffect } from "react"
import { ChevronDown } from "lucide-react"
import type { CategoryData } from "@/lib/types"

interface CategoryHeaderProps {
  categoryData: CategoryData
}

export default function CategoryHeader({ categoryData }: CategoryHeaderProps) {
  const [showBrowseDropdown, setShowBrowseDropdown] = useState(false)

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement
      if (!target.closest(".browse-dropdown")) {
        setShowBrowseDropdown(false)
      }
    }

    if (showBrowseDropdown) {
      document.addEventListener("mousedown", handleClickOutside)
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [showBrowseDropdown])

  const toggleBrowseDropdown = () => {
    setShowBrowseDropdown(!showBrowseDropdown)
  }

  return (
    <>
      {/* Category Header */}
      <div className="bg-[#fbfbfd] py-8">
        <div className="max-w-[1200px] mx-auto px-6 flex justify-between items-center">
          <h1
            className={`text-[48px] font-semibold transition-colors ${
              showBrowseDropdown ? "text-[#0071e3] border-2 border-[#0071e3] px-4 py-2 rounded-lg" : "text-[#1d1d1f]"
            }`}
          >
            {categoryData?.category?.name || "Category"}
          </h1>

          <div className="browse-dropdown relative">
            <button
              onClick={toggleBrowseDropdown}
              className="flex items-center gap-2 text-[#0071e3] hover:text-[#0077ed] transition-colors"
            >
              <span>Разгледай всички</span>
              <ChevronDown size={16} className={`transition-transform ${showBrowseDropdown ? "rotate-180" : ""}`} />
            </button>

            {/* Full-screen Browse Dropdown */}
            {showBrowseDropdown && (
              <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
                <div className="max-w-[1200px] mx-auto px-6 py-12">
                  {/* Header */}
                  <div className="flex justify-between items-center mb-12">
                    <h2 className="text-[48px] font-semibold text-[#0071e3] border-2 border-[#0071e3] px-4 py-2 rounded-lg">
                      {categoryData?.category?.name || "Category"}
                    </h2>
                    <button
                      onClick={toggleBrowseDropdown}
                      className="text-[#0071e3] hover:text-[#0077ed] transition-colors"
                    >
                      <ChevronDown size={24} className="rotate-180" />
                    </button>
                  </div>

                  {/* Three-column layout */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {/* Shop by Product */}
                    <div>
                      <h3 className="text-[17px] font-medium text-[#86868b] mb-6">Shop by Product</h3>
                      <div className="space-y-4">
                        {["Mac", "iPad", "iPhone", "Watch", "Apple Vision Pro", "TV & Home", "All products"].map(
                          (item) => (
                            <a
                              key={item}
                              href={`/${item.toLowerCase().replace(/\s+/g, "-")}`}
                              className="block text-[17px] text-[#1d1d1f] hover:text-[#0071e3] transition-colors"
                            >
                              {item}
                            </a>
                          ),
                        )}
                      </div>
                    </div>

                    {/* Shop by Category */}
                    <div>
                      <h3 className="text-[17px] font-medium text-[#86868b] mb-6">Shop by Category</h3>
                      <div className="space-y-4">
                        {[
                          "AirTag and Accessories",
                          "Apple Vision Pro",
                          "Apple Watch Bands",
                          "Cases & Protection",
                          "Charging Essentials",
                          "Creative Tools",
                        ].map((item) => (
                          <a
                            key={item}
                            href={`/category/${item.toLowerCase().replace(/\s+/g, "-")}`}
                            className="block text-[17px] text-[#1d1d1f] hover:text-[#0071e3] transition-colors"
                          >
                            {item}
                          </a>
                        ))}
                      </div>
                    </div>

                    {/* More Categories */}
                    <div>
                      <h3 className="text-[17px] font-medium text-[#86868b] mb-6">More Categories</h3>
                      <div className="space-y-4">
                        {[
                          "Gaming",
                          "Headphones & Speakers",
                          "Health & Fitness",
                          "Home Office",
                          "MagSafe",
                          "Mice & Keyboards",
                        ].map((item) => (
                          <a
                            key={item}
                            href={`/category/${item.toLowerCase().replace(/\s+/g, "-")}`}
                            className="block text-[17px] text-[#1d1d1f] hover:text-[#0071e3] transition-colors"
                          >
                            {item}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
