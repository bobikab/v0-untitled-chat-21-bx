"use client"

import { ChevronDown, Filter } from "lucide-react"

interface FilterSortBarProps {
  showFilters: boolean
  onToggleFilters: () => void
  sortBy: string
  onSortChange: (sort: string) => void
  showSortDropdown: boolean
  onToggleSortDropdown: () => void
  filterCount: number
}

export default function FilterSortBar({
  showFilters,
  onToggleFilters,
  sortBy,
  onSortChange,
  showSortDropdown,
  onToggleSortDropdown,
  filterCount,
}: FilterSortBarProps) {
  const sortOptions = ["Featured", "Price: Low to High", "Price: High to Low", "Newest", "Name: A to Z", "Name: Z to A"]

  return (
    <div className="sticky top-0 bg-white z-50 border-b border-[#d2d2d7]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex justify-between items-center py-4">
          {/* Filter Button */}
          <button
            onClick={onToggleFilters}
            className="flex items-center gap-2 px-4 py-2 text-[#1d1d1f] hover:bg-[#f5f5f7] rounded-lg transition-colors"
          >
            <Filter size={16} />
            <span className="text-[17px]">Filter</span>
            {filterCount > 0 && <span className="text-[#0071e3] text-[17px] ml-1">({filterCount})</span>}
          </button>

          {/* Sort Dropdown */}
          <div className="relative">
            <button
              onClick={onToggleSortDropdown}
              className="flex items-center gap-2 px-4 py-2 text-[#1d1d1f] hover:bg-[#f5f5f7] rounded-lg transition-colors"
            >
              <span className="text-[17px]">Sort By: {sortBy}</span>
              <ChevronDown size={16} className={`transition-transform ${showSortDropdown ? "rotate-180" : ""}`} />
            </button>

            {showSortDropdown && (
              <div className="absolute right-0 top-full mt-2 bg-white border border-[#d2d2d7] rounded-lg shadow-lg z-10 min-w-[200px]">
                {sortOptions.map((option) => (
                  <button
                    key={option}
                    onClick={() => onSortChange(option)}
                    className={`w-full text-left px-4 py-3 hover:bg-[#f5f5f7] transition-colors text-[17px] ${
                      sortBy === option ? "text-[#0071e3]" : "text-[#1d1d1f]"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
