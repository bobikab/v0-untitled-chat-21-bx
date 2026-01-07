"use client"

import type { CategoryData } from "@/lib/types"

interface ProductFiltersProps {
  categoryData: CategoryData
  filters: Record<string, string[]>
  onFiltersChange: (filters: Record<string, string[]>) => void
}

export default function ProductFilters({ categoryData, filters, onFiltersChange }: ProductFiltersProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h3 className="font-medium text-gray-900 mb-4">Filters</h3>

      {/* Manufacturers */}
      <div className="mb-6">
        <h4 className="font-medium text-gray-700 mb-2">Brand</h4>
        <div className="space-y-2">
          {["Apple", "Belkin", "Logitech", "OtterBox"].map((brand) => (
            <label key={brand} className="flex items-center">
              <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
              <span className="ml-2 text-sm text-gray-600">{brand}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="mb-6">
        <h4 className="font-medium text-gray-700 mb-2">Price Range</h4>
        <div className="space-y-2">
          {["Under $25", "$25 - $50", "$50 - $100", "Over $100"].map((range) => (
            <label key={range} className="flex items-center">
              <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
              <span className="ml-2 text-sm text-gray-600">{range}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Compatibility */}
      <div>
        <h4 className="font-medium text-gray-700 mb-2">Compatibility</h4>
        <div className="space-y-2">
          {["iPhone 16 Pro", "iPhone 16", "iPad Pro", "MacBook"].map((device) => (
            <label key={device} className="flex items-center">
              <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
              <span className="ml-2 text-sm text-gray-600">{device}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  )
}
