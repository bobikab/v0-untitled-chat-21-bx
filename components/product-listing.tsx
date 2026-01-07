"use client"

import { useState, useEffect, useMemo } from "react"
import FilterSortBar from "./filter-sort-bar"
import FilterSidebar from "./filter-sidebar"
import ProductGrid from "./product-grid"
import Pagination from "./pagination"
import type { Product, CategoryData } from "@/lib/types"

interface ProductListingProps {
  products: Product[]
  categoryData: CategoryData
}

interface FilterData {
  manufacturers: { id: number; name: string; productCount?: number }[]
  parameters: {
    id: number
    name: string
    display_name: string
    options: { id: number; value: string; productCount?: number }[]
  }[]
}

const PRODUCTS_PER_PAGE = 60

export default function ProductListing({ products, categoryData }: ProductListingProps) {
  const [showFilters, setShowFilters] = useState(true)
  const [sortBy, setSortBy] = useState("Featured")
  const [showSortDropdown, setShowSortDropdown] = useState(false)
  const [filterData, setFilterData] = useState<FilterData>({ manufacturers: [], parameters: [] })
  const [filterLoading, setFilterLoading] = useState(true)
  const [selectedFilters, setSelectedFilters] = useState<{ [key: string]: string[] }>({})
  const [currentPage, setCurrentPage] = useState(1)
  const [allProducts, setAllProducts] = useState<Product[]>([])

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        setFilterLoading(true)
        const categoryId = categoryData?.category?.id

        if (!categoryId) return

        // Fetch all products for this category (not just the first page)
        const productsResponse = await fetch(`/api/products?categoryId=${categoryId}&limit=1000`)
        if (productsResponse.ok) {
          const productsData = await productsResponse.json()
          setAllProducts(productsData.products || [])
        }

        // Fetch filter data
        const filtersResponse = await fetch(`/api/filters?categoryId=${categoryId}`)
        if (filtersResponse.ok) {
          const filtersData = await filtersResponse.json()
          setFilterData(filtersData)

          // Initialize selected filters
          const initialFilters: { [key: string]: string[] } = { manufacturers: [] }
          filtersData.parameters.forEach((param: any) => {
            initialFilters[`param_${param.id}`] = []
          })
          setSelectedFilters(initialFilters)
        }
      } catch (error) {
        console.error("Failed to fetch data:", error)
      } finally {
        setFilterLoading(false)
      }
    }

    if (categoryData?.category?.id) {
      fetchAllData()
    }
  }, [categoryData])

  // Filter ALL products first (not just current page)
  const filteredAndSortedProducts = useMemo(() => {
    console.log("=== FILTERING DEBUG ===")
    console.log("Total products:", allProducts.length)
    console.log("Selected filters:", selectedFilters)

    // Start with ALL products
    let filtered = [...allProducts]

    // Check if any filters are selected
    const hasActiveFilters = Object.values(selectedFilters).some((filterArray) => filterArray.length > 0)
    console.log("Has active filters:", hasActiveFilters)

    // Only apply filtering if there are active filters
    if (hasActiveFilters) {
      filtered = allProducts.filter((product) => {
        // Get all selected manufacturer filters
        const manufacturerFilters = selectedFilters.manufacturers || []

        // If manufacturer filters are selected, check if product matches
        if (manufacturerFilters.length > 0) {
          console.log("Checking manufacturer filters:", manufacturerFilters)
          console.log("Product manufacturer_id:", product.manufacturer_id)

          // Find the manufacturer ID from the filter data based on the selected manufacturer name
          const selectedManufacturerIds = manufacturerFilters
            .map((manufacturerName) => {
              const manufacturer = filterData.manufacturers.find((m) => m.name === manufacturerName)
              return manufacturer ? manufacturer.id : null
            })
            .filter(Boolean)

          console.log("Selected manufacturer IDs:", selectedManufacturerIds)

          // Check if the product's manufacturer_id matches any of the selected manufacturer IDs
          const matchesManufacturer = selectedManufacturerIds.includes(product.manufacturer_id)
          console.log("Matches manufacturer:", matchesManufacturer)

          if (!matchesManufacturer) {
            return false
          }
        }

        // Check parameter filters
        for (const [filterKey, filterValues] of Object.entries(selectedFilters)) {
          if (filterKey.startsWith("param_") && filterValues.length > 0) {
            const paramId = Number.parseInt(filterKey.replace("param_", ""))
            console.log(`Checking parameter filter: ${filterKey} = ${filterValues}`)

            // Get the parameter from filter data
            const parameter = filterData.parameters.find((p) => p.id === paramId)
            if (parameter) {
              // Get the selected option IDs for this parameter
              const selectedOptionIds = filterValues
                .map((optionValue) => {
                  const option = parameter.options.find((o) => o.value === optionValue)
                  return option ? option.id : null
                })
                .filter(Boolean)

              console.log("Selected option IDs:", selectedOptionIds)

              // Check if product has parameter values that match the selected options
              let matchesParameter = false

              // Check if product has parameters field and it contains the parameter
              if (product.parameters && Array.isArray(product.parameters)) {
                matchesParameter = product.parameters.some((productParam: any) => {
                  // Check if this parameter matches our filter parameter and option
                  const matches =
                    productParam.parameter_id === paramId && selectedOptionIds.includes(productParam.option_id)
                  if (matches) {
                    console.log("Found matching parameter:", productParam)
                  }
                  return matches
                })
              }

              console.log("Parameter matches:", matchesParameter)

              // If no direct parameter match found, the product doesn't match this filter
              if (!matchesParameter) {
                return false
              }
            }
          }
        }

        return true
      })
    }

    console.log("Final filtered products count:", filtered.length)
    console.log("=== END FILTERING DEBUG ===")

    // Apply sorting to ALL filtered results
    switch (sortBy) {
      case "Price: Low to High":
        return filtered.sort((a, b) => (a.price || 0) - (b.price || 0))
      case "Price: High to Low":
        return filtered.sort((a, b) => (b.price || 0) - (a.price || 0))
      case "Newest":
        return filtered.sort((a, b) => (b.id || 0) - (a.id || 0))
      case "Name: A to Z":
        return filtered.sort((a, b) => (a.name || a.product_code || "").localeCompare(b.name || b.product_code || ""))
      case "Name: Z to A":
        return filtered.sort((a, b) => (b.name || b.product_code || "").localeCompare(a.name || a.product_code || ""))
      default:
        return filtered
    }
  }, [allProducts, selectedFilters, sortBy, filterData])

  // Calculate total pages based on ALL filtered results
  const totalPages = Math.ceil(filteredAndSortedProducts.length / PRODUCTS_PER_PAGE)

  // Get only the products for the current page from ALL filtered results
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE
    const endIndex = startIndex + PRODUCTS_PER_PAGE
    return filteredAndSortedProducts.slice(startIndex, endIndex)
  }, [filteredAndSortedProducts, currentPage])

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1)
  }, [selectedFilters, sortBy])

  const toggleFilters = () => {
    setShowFilters(!showFilters)
  }

  const handleSortChange = (newSort: string) => {
    setSortBy(newSort)
    setShowSortDropdown(false)
  }

  const handleFilterChange = (category: string, value: string) => {
    console.log("Filter change:", category, value)
    setSelectedFilters((prev) => {
      const updated = { ...prev }
      if (!updated[category]) {
        updated[category] = []
      }

      if (updated[category].includes(value)) {
        updated[category] = updated[category].filter((item) => item !== value)
      } else {
        updated[category] = [...updated[category], value]
      }

      console.log("Updated filters:", updated)
      return updated
    })
  }

  const getSelectedFilterCount = () => {
    return Object.values(selectedFilters).reduce((total, filters) => total + filters.length, 0)
  }

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    // Scroll to top of product grid, accounting for sticky header
    window.scrollTo({ top: 100, behavior: "smooth" })
  }

  return (
    <div className="bg-[#f5f5f7]">
      {/* New Arrivals Section */}
      <div className="bg-[#f5f5f7] py-12">
        <div className="max-w-[1200px] mx-auto px-6">
          <h2 className="text-[48px] font-semibold text-[#1d1d1f] text-center">New Arrivals</h2>
        </div>
      </div>

      {/* Sticky Filter and Sort Bar */}
      <FilterSortBar
        showFilters={showFilters}
        onToggleFilters={toggleFilters}
        sortBy={sortBy}
        onSortChange={handleSortChange}
        showSortDropdown={showSortDropdown}
        onToggleSortDropdown={() => setShowSortDropdown(!showSortDropdown)}
        filterCount={getSelectedFilterCount()}
      />

      {/* Main Content - White Background */}
      <div className="bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex gap-8 pt-6">
            {/* Filter Sidebar */}
            {showFilters && (
              <FilterSidebar
                filterData={filterData}
                filterLoading={filterLoading}
                selectedFilters={selectedFilters}
                onFilterChange={handleFilterChange}
              />
            )}

            {/* Product Grid */}
            <div className="flex-1">
              <ProductGrid products={paginatedProducts} />

              {/* Pagination */}
              {totalPages > 1 && (
                <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
              )}

              {/* Show filtered results count */}
              <div className="mt-4 text-center text-[#86868b]">
                Showing {paginatedProducts.length} of {filteredAndSortedProducts.length} products
                {getSelectedFilterCount() > 0 && ` (${getSelectedFilterCount()} filters applied)`}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
