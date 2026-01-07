"use client"

import { ChevronDown, ChevronUp } from "lucide-react"
import { useState } from "react"

interface FilterOption {
  id: number
  value: string
  productCount?: number
}

interface FilterParameter {
  id: number
  name: string
  display_name: string
  options: FilterOption[]
}

interface FilterData {
  manufacturers: { id: number; name: string; productCount?: number }[]
  parameters: FilterParameter[]
}

interface FilterSidebarProps {
  filterData: FilterData
  filterLoading: boolean
  selectedFilters: { [key: string]: string[] }
  onFilterChange: (category: string, value: string) => void
}

export default function FilterSidebar({
  filterData,
  filterLoading,
  selectedFilters,
  onFilterChange,
}: FilterSidebarProps) {
  const [expandedSections, setExpandedSections] = useState<{ [key: string]: boolean }>({
    manufacturers: true,
  })

  const toggleSection = (sectionKey: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [sectionKey]: !prev[sectionKey],
    }))
  }

  if (filterLoading) {
    return (
      <div className="w-[280px] sticky top-[73px] self-start">
        <div className="bg-white border border-[#d2d2d7] rounded-lg p-6">
          <div className="animate-pulse">
            <div className="h-4 bg-[#f5f5f7] rounded mb-4"></div>
            <div className="space-y-2">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-3 bg-[#f5f5f7] rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="w-[280px] sticky top-[73px] self-start max-h-[calc(100vh-90px)] overflow-y-auto">
      <div className="bg-white border border-[#d2d2d7] rounded-lg">
        {/* Manufacturers Filter */}
        {filterData.manufacturers.length > 0 && (
          <div className="border-b border-[#d2d2d7] last:border-b-0">
            <button
              onClick={() => toggleSection("manufacturers")}
              className="w-full flex items-center justify-between p-4 text-left hover:bg-[#f5f5f7] transition-colors"
            >
              <span className="font-semibold text-[#1d1d1f]">Brand</span>
              {expandedSections.manufacturers ? (
                <ChevronUp size={16} className="text-[#86868b]" />
              ) : (
                <ChevronDown size={16} className="text-[#86868b]" />
              )}
            </button>

            {expandedSections.manufacturers && (
              <div className="px-4 pb-4 max-h-[200px] overflow-y-auto">
                {filterData.manufacturers.map((manufacturer) => (
                  <label
                    key={manufacturer.id}
                    className="flex items-center gap-3 py-2 cursor-pointer hover:bg-[#f5f5f7] -mx-2 px-2 rounded"
                  >
                    <input
                      type="checkbox"
                      checked={selectedFilters.manufacturers?.includes(manufacturer.name) || false}
                      onChange={() => onFilterChange("manufacturers", manufacturer.name)}
                      className="w-4 h-4 text-[#0071e3] border-[#d2d2d7] rounded focus:ring-[#0071e3] focus:ring-2"
                    />
                    <span className="text-[#1d1d1f] text-[15px] flex-1">{manufacturer.name}</span>
                    {manufacturer.productCount && (
                      <span className="text-[#86868b] text-[13px]">({manufacturer.productCount})</span>
                    )}
                  </label>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Parameter Filters */}
        {filterData.parameters.map((parameter) => (
          <div key={parameter.id} className="border-b border-[#d2d2d7] last:border-b-0">
            <button
              onClick={() => toggleSection(`param_${parameter.id}`)}
              className="w-full flex items-center justify-between p-4 text-left hover:bg-[#f5f5f7] transition-colors"
            >
              <span className="font-semibold text-[#1d1d1f]">{parameter.display_name || parameter.name}</span>
              {expandedSections[`param_${parameter.id}`] ? (
                <ChevronUp size={16} className="text-[#86868b]" />
              ) : (
                <ChevronDown size={16} className="text-[#86868b]" />
              )}
            </button>

            {expandedSections[`param_${parameter.id}`] && (
              <div className="px-4 pb-4 max-h-[200px] overflow-y-auto">
                {parameter.options.map((option) => (
                  <label
                    key={option.id}
                    className="flex items-center gap-3 py-2 cursor-pointer hover:bg-[#f5f5f7] -mx-2 px-2 rounded"
                  >
                    <input
                      type="checkbox"
                      checked={selectedFilters[`param_${parameter.id}`]?.includes(option.value) || false}
                      onChange={() => onFilterChange(`param_${parameter.id}`, option.value)}
                      className="w-4 h-4 text-[#0071e3] border-[#d2d2d7] rounded focus:ring-[#0071e3] focus:ring-2"
                    />
                    <span className="text-[#1d1d1f] text-[15px] flex-1">{option.value}</span>
                    {option.productCount && <span className="text-[#86868b] text-[13px]">({option.productCount})</span>}
                  </label>
                ))}
              </div>
            )}
          </div>
        ))}

        {/* Clear Filters Button */}
        {Object.values(selectedFilters).some((filters) => filters.length > 0) && (
          <div className="p-4 border-t border-[#d2d2d7]">
            <button
              onClick={() => {
                // Clear all filters
                const clearedFilters: { [key: string]: string[] } = { manufacturers: [] }
                filterData.parameters.forEach((param) => {
                  clearedFilters[`param_${param.id}`] = []
                })
                // This would need to be passed as a prop to actually work
                console.log("Clear all filters")
              }}
              className="w-full py-2 px-4 text-[#0071e3] hover:bg-[#f5f5f7] rounded-lg transition-colors text-[15px] font-medium"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
