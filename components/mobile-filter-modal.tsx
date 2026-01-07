"use client"

import React from "react"

interface MobileFilterModalProps {
  showMobileFilter: boolean
  filterDataLoading: boolean
  filterData: {
    manufacturers: { id: number; name: string }[]
    parameters: { id: number; name: string; display_name: string; options: { id: number; value: string }[] }[]
  }
  activeFilters: string[]
  selectedFilterItems: { [key: string]: string[] }
  displayMode: string
  onCloseMobileFilter: () => void
  onResetAllFilters: () => void
  onToggleFilter: (filter: string) => void
  onToggleFilterItem: (category: string, item: string) => void
  onSetDisplayMode: (mode: string) => void
  isFilterActive: (filter: string) => boolean
  isFilterItemSelected: (category: string, item: string) => boolean
}

export default function MobileFilterModal({
  showMobileFilter,
  filterDataLoading,
  filterData,
  activeFilters,
  selectedFilterItems,
  displayMode,
  onCloseMobileFilter,
  onResetAllFilters,
  onToggleFilter,
  onToggleFilterItem,
  onSetDisplayMode,
  isFilterActive,
  isFilterItemSelected,
}: MobileFilterModalProps) {
  if (!showMobileFilter) return null

  return (
    <div className="mobile-filter-modal">
      {/* Header */}
      <div className="mobile-filter-header">
        <button onClick={onResetAllFilters} className="mobile-filter-reset">
          Reset
        </button>
        <button onClick={onCloseMobileFilter} className="mobile-filter-close">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Content */}
      <div className="mobile-filter-content">
        {filterDataLoading ? (
          <div className="flex items-center justify-center py-8">
            <div className="loading-spinner"></div>
            <span className="ml-2 text-sm text-[#86868b]">Loading filters...</span>
          </div>
        ) : (
          <>
            {/* Display Mode */}
            <div className="mobile-filter-item">
              <div className="mobile-filter-item-title">
                <span>Display Mode</span>
              </div>
            </div>
            <div className="mobile-filter-item-content">
              <div className="flex space-x-4 p-4">
                <button
                  onClick={() => onSetDisplayMode("grid")}
                  className={`p-3 rounded ${displayMode === "grid" ? "bg-[#0071e3] text-white" : "bg-gray-100"}`}
                >
                  Grid
                </button>
                <button
                  onClick={() => onSetDisplayMode("list")}
                  className={`p-3 rounded ${displayMode === "list" ? "bg-[#0071e3] text-white" : "bg-gray-100"}`}
                >
                  List
                </button>
              </div>
            </div>

            {/* Manufacturers */}
            {filterData.manufacturers.length > 0 && (
              <>
                <div
                  className={`mobile-filter-item ${isFilterActive("manufacturers") ? "mobile-filter-item-expanded" : ""}`}
                  onClick={() => onToggleFilter("manufacturers")}
                >
                  <div className="mobile-filter-item-title">
                    <span>Manufacturers</span>
                    <svg
                      className={`w-4 h-4 transition-transform ${isFilterActive("manufacturers") ? "rotate-180" : ""}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <polyline points="6 9 12 15 18 9"></polyline>
                    </svg>
                  </div>
                </div>

                {isFilterActive("manufacturers") && (
                  <div className="mobile-filter-item-content">
                    <ul>
                      {filterData.manufacturers.map((manufacturer) => (
                        <li
                          key={manufacturer.id}
                          onClick={(e) => {
                            e.stopPropagation()
                            onToggleFilterItem("manufacturers", manufacturer.name)
                          }}
                          className={
                            isFilterItemSelected("manufacturers", manufacturer.name) ? "filter-item-selected" : ""
                          }
                        >
                          {manufacturer.name}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            )}

            {/* Parameters */}
            {filterData.parameters.map((parameter) => {
              const filterKey = `param_${parameter.id}`
              const isActive = isFilterActive(filterKey)

              return (
                <React.Fragment key={parameter.id}>
                  <div
                    className={`mobile-filter-item ${isActive ? "mobile-filter-item-expanded" : ""}`}
                    onClick={() => onToggleFilter(filterKey)}
                  >
                    <div className="mobile-filter-item-title">
                      <span>{parameter.display_name || parameter.name}</span>
                      <svg
                        className={`w-4 h-4 transition-transform ${isActive ? "rotate-180" : ""}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <polyline points="6 9 12 15 18 9"></polyline>
                      </svg>
                    </div>
                  </div>

                  {isActive && (
                    <div className="mobile-filter-item-content">
                      <ul>
                        {parameter.options.map((option) => (
                          <li
                            key={option.id}
                            onClick={(e) => {
                              e.stopPropagation()
                              onToggleFilterItem(filterKey, option.value)
                            }}
                            className={isFilterItemSelected(filterKey, option.value) ? "filter-item-selected" : ""}
                          >
                            {option.value}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </React.Fragment>
              )
            })}
          </>
        )}
      </div>

      {/* Done Button */}
      <div className="mobile-filter-done-container">
        <button onClick={onCloseMobileFilter} className="mobile-filter-done-button">
          Done
        </button>
      </div>
    </div>
  )
}
