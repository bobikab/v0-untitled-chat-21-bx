"use client"

import type React from "react"

import { useEffect, useState, useRef, useMemo } from "react"
import { useParams, useRouter, useSearchParams } from "next/navigation"
import Navigation from "@/components/navigation"
import CountrySelector from "@/components/country-selector"
import { ChevronDown, ChevronUp, X, Heart, Plus } from "lucide-react"
import Link from "next/link"
import { useTheme } from "@/components/theme-provider"
import type { Product } from "@/lib/types"
import BulgareFooter from "@/components/apple-footer"
import { Slider } from "@/components/ui/slider"
import { useCart } from "@/contexts/cart-context"

interface ProductsResponse {
  products: Product[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

interface Category {
  id: number
  name: string
  parent_id: number | null
}

interface CategoryResponse {
  category: Category
  breadcrumbs: Category[]
  subcategories: Category[]
  productCount: number
}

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

export default function CategoryPage({ params }: { params: { category: string[] } }) {
  const paramsCategorization = useParams<{ category: string[] }>()
  const searchParams = useSearchParams()
  const categorySlug = Array.isArray(paramsCategorization.category)
    ? paramsCategorization.category.join("/")
    : paramsCategorization.category || "accessories"

  const searchQuery = searchParams.get("search")
  const isFromSearch = !!searchQuery

  const isManufacturerPage = categorySlug.startsWith("manufacturer/")
  const manufacturerName = isManufacturerPage ? categorySlug.replace("manufacturer/", "") : null
  const isFromManufacturer = isManufacturerPage

  // Add state to track "Browse all" dropdown visibility
  const [showBrowseDropdown, setShowBrowseDropdown] = useState(false)
  // Change from single activeFilter to an array of active filters
  const [showSortDropdown, setShowSortDropdown] = useState(false)
  const [selectedSort, setSelectedSort] = useState("Препоръчани")

  // Add state for dynamic filter data
  const [filterData, setFilterData] = useState<FilterData>({
    manufacturers: [],
    parameters: [],
  })
  const [filterDataLoading, setFilterDataLoading] = useState(true)

  // Add state to track selected filter items
  const [selectedFilters, setSelectedFilters] = useState<{ [key: string]: string[] }>({
    manufacturers: [],
    subcategories: [],
  })

  // Add state to track display mode
  const [displayMode, setDisplayMode] = useState<string>("grid")

  // Add state to track active product image index
  const [activeProductImages, setActiveProductImages] = useState<{ [key: string]: number }>({})

  // Add state for showing product navigation arrows
  const [showProductArrows, setShowProductArrows] = useState<{ [key: string]: boolean }>({})
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null) // State to track hovered product for image arrows

  // Add pagination state
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(3)

  // Add a new state for tracking if the filter sidebar is visible
  const [showFilterSidebar, setShowFilterSidebar] = useState(true)

  // Add state for mobile filter modal
  const [showMobileFilter, setShowMobileFilter] = useState(false)

  // Add a new state variable for tracking scroll position
  const [scrolled, setScrolled] = useState(false)

  // Add state for products and category
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [categoryData, setCategoryData] = useState<CategoryResponse | null>(null)
  const [categoryLoading, setCategoryLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Add refs for the sidebar and pagination
  const sidebarRef = useRef<HTMLDivElement>(null)
  const paginationRef = useRef<HTMLDivElement>(null)
  const { theme } = useTheme()

  // Add this after the existing state declarations (around line 50)
  const [expandedSections, setExpandedSections] = useState<{ [key: string]: boolean }>({
    manufacturers: true,
    subcategories: true,
    priceRange: true, // Initialize priceRange expansion state
  })

  // Add this after the existing state declarations
  const [allProducts, setAllProducts] = useState<Product[]>([])

  // Add state for main categories
  const [mainCategories, setMainCategories] = useState<Category[]>([])
  const [mainCategoriesLoading, setMainCategoriesLoading] = useState(true)

  const router = useRouter()

  // Add state for mobile filter active sections
  const [mobileActiveFilters, setMobileActiveFilters] = useState<{ [key: string]: boolean }>({})

  const [priceRange, setPriceRange] = useState<[number, number]>([0, 100000])
  const [minPrice, setMinPrice] = useState(0)
  const [maxPrice, setMaxPrice] = useState(100000)

  const [expandedQuantity, setExpandedQuantity] = useState<Set<number>>(new Set())

  const { addItem, state, updateQuantity } = useCart()

  // Fetch category data
  const fetchCategoryData = async () => {
    try {
      setCategoryLoading(true)
      setError(null)

      if (isFromManufacturer && manufacturerName) {
        console.log("[v0] Setting up manufacturer page for:", manufacturerName)
        setCategoryData({
          category: { id: 0, name: manufacturerName, parent_id: null },
          breadcrumbs: [],
          subcategories: [],
          productCount: 0,
        })
        setCategoryLoading(false)
        return
      }

      console.log("Fetching category data for:", categorySlug)
      const response = await fetch(`/api/category/${categorySlug}`)
      const data: CategoryResponse = await response.json()
      if (response.ok) {
        console.log("Category data received:", data)
        setCategoryData(data)
      } else {
        console.error("Failed to fetch category:", data)
        setError("Category not found")
        setCategoryData(null)
      }
    } catch (error) {
      console.error("Error fetching category:", error)
      setError("Failed to load category")
      setCategoryData(null)
    } finally {
      setCategoryLoading(false)
    }
  }

  // Replace the existing fetchProducts function with this:
  const fetchProducts = async (page = 1) => {
    try {
      setLoading(true)
      setError(null)

      if (isFromManufacturer && manufacturerName) {
        console.log("[v0] Fetching products for manufacturer:", manufacturerName)
        const response = await fetch(`/api/products?allProducts=true&limit=10000`)
        const data: ProductsResponse = await response.json()
        if (response.ok) {
          console.log("[v0] All products received:", data.products.length)
          const filteredProducts = data.products.filter(
            (p) => p.manufacturer_name?.toLowerCase() === manufacturerName?.toLowerCase(),
          )
          console.log("[v0] Products from manufacturer:", filteredProducts.length)
          setAllProducts(filteredProducts || [])
        } else {
          console.error("Failed to fetch products:", data)
          setError("Failed to load products")
          setAllProducts([])
        }
        setLoading(false)
        return
      }

      const categoryId = categoryData?.category?.id

      // Fetch ALL products for filtering (not just current page)
      const url = categoryId ? `/api/products?categoryId=${categoryId}&limit=1000` : `/api/products?limit=1000`
      console.log("Fetching all products from:", url)
      const response = await fetch(url)
      const data: ProductsResponse = await response.json()
      if (response.ok) {
        console.log("All products received:", data.products.length)
        setAllProducts(data.products || [])
      } else {
        console.error("Failed to fetch products:", data)
        setError("Failed to load products")
        setAllProducts([])
      }
    } catch (error) {
      console.error("Error fetching products:", error)
      setError("Failed to load products")
      setAllProducts([])
    } finally {
      setLoading(false)
    }
  }

  // Fetch filter data from API
  const fetchFilterData = async () => {
    try {
      setFilterDataLoading(true)
      const categoryId = categoryData?.category?.id
      const url = categoryId ? `/api/filters?categoryId=${categoryId}` : `/api/filters`
      console.log("Fetching filter data from:", url)
      const response = await fetch(url)
      const data = await response.json()
      if (response.ok) {
        console.log("Filter data received:", data)
        setFilterData(data)
        // Initialize selectedFilterItems with dynamic parameters
        const initialFilters: { [key: string]: string[] } = {
          manufacturers: [],
          subcategories: [],
        }
        data.parameters.forEach((param: any) => {
          initialFilters[`param_${param.id}`] = []
        })
        setSelectedFilters(initialFilters)
      } else {
        console.error("Failed to fetch filter data:", data)
      }
    } catch (error) {
      console.error("Error fetching filter data:", error)
    } finally {
      setFilterDataLoading(false)
    }
  }

  // Fetch main categories for Browse All dropdown
  const fetchMainCategories = async () => {
    try {
      setMainCategoriesLoading(true)
      const response = await fetch("/api/categories")
      const data = await response.json()
      if (response.ok && data.categories) {
        // Get only root categories (parent_id is null)
        const rootCategories = data.categories.filter((cat: Category) => cat.parent_id === null)
        setMainCategories(rootCategories)
      } else {
        console.error("Failed to fetch main categories:", data)
      }
    } catch (error) {
      console.error("Error fetching main categories:", error)
    } finally {
      setMainCategoriesLoading(false)
    }
  }

  // Fetch category data when component mounts or slug changes
  useEffect(() => {
    fetchCategoryData()
  }, [categorySlug])

  // Fetch products and filter data when category data is available
  useEffect(() => {
    if (categoryData && !categoryLoading) {
      fetchProducts(1)
      if (!isFromManufacturer) {
        fetchFilterData()
      } else {
        setFilterDataLoading(false)
      }
    }
  }, [categoryData, categoryLoading, isFromManufacturer])

  // Fetch main categories when component mounts
  useEffect(() => {
    fetchMainCategories()
  }, [])

  // Close country selector when page loads and make navbar non-sticky
  useEffect(() => {
    // Set the CSS variable to hide the country selector
    document.documentElement.style.setProperty("--country-selector-height", "0px")
    // Find the country selector element and completely remove it
    const selectorElement = document.querySelector("[data-country-selector]")
    if (selectorElement) {
      selectorElement.style.display = "none"
      selectorElement.style.height = "0"
    }

    // Add custom style for navbar on this page only
    const navElement = document.querySelector("nav")
    if (navElement) {
      navElement.style.backgroundColor = "#fbfbfd"
      // Make navbar non-sticky by changing position from fixed to relative
      navElement.style.position = "relative"
      navElement.style.top = "0"
      navElement.style.marginTop = "0"
    }

    // Remove any potential top margin/padding from the body and html
    document.body.style.marginTop = "0"
    document.body.style.paddingTop = "0"
    document.documentElement.style.marginTop = "0"
    document.documentElement.style.paddingTop = "0"

    // Update the handleClickOutside function to include the browse dropdown
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement
      if (!target.closest(".sort-dropdown") && !target.closest(".browse-all-dropdown")) {
        setShowSortDropdown(false)
        setShowBrowseDropdown(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  useEffect(() => {
    if (showBrowseDropdown && window.innerWidth <= 767) {
      // Store the current scroll position
      const scrollY = window.scrollY
      document.body.style.position = "fixed"
      document.body.style.top = `-${scrollY}px`
      document.body.style.width = "100%"
      document.body.style.overflow = "hidden"
    } else {
      // Restore scroll position when closing
      const scrollY = document.body.style.top
      document.body.style.position = ""
      document.body.style.top = ""
      document.body.style.width = ""
      document.body.style.overflow = ""
      if (scrollY) {
        window.scrollTo(0, Number.parseInt(scrollY || "0") * -1)
      }
    }

    return () => {
      document.body.style.position = ""
      document.body.style.top = ""
      document.body.style.width = ""
      document.body.style.overflow = ""
    }
  }, [showBrowseDropdown])

  // Add scroll event listener to make the filter bar sticky
  const debounce = (func: Function, wait: number) => {
    let timeout: NodeJS.Timeout | null = null
    return function executedFunction(...args: any[]) {
      const later = () => {
        timeout = null
        func(...args)
      }
      if (timeout) {
        clearTimeout(timeout)
      }
      timeout = setTimeout(later, wait)
    }
  }

  // Replace the scroll event handler useEffect
  useEffect(() => {
    // Throttle scroll events for smoother performance
    let ticking = false
    let lastKnownScrollPosition = 0
    const handleScroll = () => {
      const scrollPosition = window.scrollY
      lastKnownScrollPosition = scrollPosition
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (scrollPosition > 160) {
            // Adjust this value based on when you want the header to become sticky
            setScrolled(true)
          } else {
            setScrolled(false)
          }
          // Update sidebar position when scrolling
          updateSidebarPosition(scrollPosition)
          ticking = false
        })
        ticking = true
      }
    }

    // Handle sidebar scroll to update fade effect
    const handleSidebarScroll = debounce(() => {
      // No need to add/remove scrollable class anymore
      // The scrollbar will always be visible
    }, 100)

    window.addEventListener("scroll", handleScroll, { passive: true })
    // Add event listener to the sidebar scroll
    if (sidebarRef.current) {
      sidebarRef.current.addEventListener("scroll", handleSidebarScroll, { passive: true })
    }

    // Initial check
    handleScroll()

    return () => {
      window.removeEventListener("scroll", handleScroll)
      if (sidebarRef.current) {
        sidebarRef.current.removeEventListener("scroll", handleSidebarScroll)
      }
    }
  }, [])

  // Replace the updateSidebarPosition function with this implementation:
  const updateSidebarPosition = (scrollPosition: number) => {
    if (!sidebarRef.current || !paginationRef.current) return

    const filterBarHeight = 49 // Height of the filter bar
    const headerOffset = 160 // When the header becomes sticky
    const footerElement = document.querySelector("footer")

    // Get the pagination element which marks the end of products
    const paginationElement = paginationRef.current

    if (scrollPosition > headerOffset) {
      // Get the distance from the top of the viewport to the pagination element
      const paginationTop = paginationElement.getBoundingClientRect().top
      const viewportHeight = window.innerHeight

      // Remove all transition styles
      sidebarRef.current.style.transition = "none"

      // If we're approaching the pagination (last row of products)
      if (paginationTop < viewportHeight) {
        // Stop the sidebar at the pagination element (last product row)
        sidebarRef.current.style.position = "absolute"
        sidebarRef.current.style.top = `${paginationElement.offsetTop - sidebarRef.current.offsetHeight}px`
        sidebarRef.current.style.height = `${sidebarRef.current.offsetHeight}px`
        sidebarRef.current.style.overflowY = "auto"
      } else {
        // Normal fixed position when scrolled but not near pagination
        sidebarRef.current.style.position = "fixed"
        sidebarRef.current.style.top = `${filterBarHeight}px`
        sidebarRef.current.style.height = `calc(100vh - ${filterBarHeight}px)`
        sidebarRef.current.style.overflowY = "auto"
      }
    } else {
      // Reset to normal position at the top
      sidebarRef.current.style.transition = "none"
      sidebarRef.current.style.position = "relative"
      sidebarRef.current.style.top = "0"
      sidebarRef.current.style.height = "auto"
    }
  }

  const toggleSection = (sectionKey: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [sectionKey]: !prev[sectionKey],
    }))
  }

  const onFilterChange = (category: string, value: string) => {
    setSelectedFilters((prev) => {
      const updatedFilters = { ...prev }
      if (!updatedFilters[category]) {
        updatedFilters[category] = []
      }

      if (updatedFilters[category].includes(value)) {
        updatedFilters[category] = updatedFilters[category].filter((item) => item !== value)
      } else {
        updatedFilters[category] = [...updatedFilters[category], value]
      }

      return updatedFilters
    })
  }

  // Replace the getTotalSelectedFilters function:
  const getTotalSelectedFilters = () => {
    return Object.values(selectedFilters).reduce((total, items) => total + items.length, 0)
  }

  const handleSortSelect = (option: string) => {
    setSelectedSort(option)
    setShowSortDropdown(false)
  }

  // Add function to handle page changes
  const goToPage = (page: number) => {
    if (page >= 1 && page <= calculatedTotalPages) {
      setCurrentPage(page)
    }
  }

  // Add a toggle function for the filter sidebar
  const toggleFilterSidebar = () => {
    setShowFilterSidebar(!showFilterSidebar)
  }

  // Add function to toggle mobile filter modal
  const toggleMobileFilter = () => {
    setShowMobileFilter(!showMobileFilter)
    // When opening the filter modal, prevent body scrolling
    if (!showMobileFilter) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
  }

  // Function to change the active product image
  const changeProductImage = (productId: string, direction: "next" | "prev") => {
    const product = products.find((p) => `product${p.id}` === productId)
    if (!product || !product.image_urls || product.image_urls.length === 0) return

    const maxImages = product.image_urls.length
    setActiveProductImages((prev) => {
      const currentIndex = prev[productId] || 0
      let newIndex
      if (direction === "next") {
        newIndex = (currentIndex + 1) % maxImages
      } else {
        newIndex = (currentIndex - 1 + maxImages) % maxImages
      }
      return {
        ...prev,
        [productId]: newIndex,
      }
    })
  }

  // Helper functions for image navigation
  const handleNextImage = (productId: string) => {
    const product = allProducts.find((p) => `product${p.id}` === productId)
    if (!product || !product.image_urls || product.image_urls.length === 0) return

    const maxImages = product.image_urls.length
    setActiveProductImages((prev) => {
      const currentIndex = prev[productId] || 0
      const newIndex = (currentIndex + 1) % maxImages
      return { ...prev, [productId]: newIndex }
    })
  }

  const handlePrevImage = (productId: string) => {
    const product = allProducts.find((p) => `product${p.id}` === productId)
    if (!product || !product.image_urls || product.image_urls.length === 0) return

    const maxImages = product.image_urls.length
    setActiveProductImages((prev) => {
      const currentIndex = prev[productId] || 0
      const newIndex = (currentIndex - 1 + maxImages) % maxImages
      return { ...prev, [productId]: newIndex }
    })
  }

  // Function to handle product hover
  const handleProductMouseEnter = (productId: string) => {
    setHoveredProduct(productId)
    setShowProductArrows((prev) => ({
      ...prev,
      [productId]: true,
    }))
  }

  // Function to handle product mouse leave
  const handleProductMouseLeave = (productId: string) => {
    setHoveredProduct(null)
    setShowProductArrows((prev) => ({
      ...prev,
      [productId]: false,
    }))
  }

  // Add this after the other useEffect hooks
  useEffect(() => {
    // Handle window resize to recalculate sidebar position
    const handleResize = debounce(() => {
      updateSidebarPosition(window.scrollY)
    }, 100)

    window.addEventListener("resize", handleResize)
    return () => {
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  // Add this after the other useEffect hooks
  useEffect(() => {
    // Create an intersection observer to detect when the footer is visible
    const footerElement = document.querySelector("footer")
    if (footerElement) {
      // Update the IntersectionObserver options
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              // Footer is visible, update sidebar position
              updateSidebarPosition(window.scrollY)
            }
          })
        },
        {
          threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5], // Multiple thresholds for smoother transitions
          rootMargin: "100px 0px", // Start detecting earlier
        },
      )

      observer.observe(footerElement)
      return () => {
        observer.disconnect()
      }
    }
  }, [])

  // Add this after the other useEffect hooks
  useEffect(() => {
    let rafId: number | null = null
    let lastScrollY = window.scrollY

    const smoothScrollHandler = () => {
      const currentScrollY = window.scrollY
      if (lastScrollY !== currentScrollY) {
        lastScrollY = currentScrollY
        updateSidebarPosition(currentScrollY)
      }
      rafId = requestAnimationFrame(smoothScrollHandler)
    }

    // Start the animation frame loop
    rafId = requestAnimationFrame(smoothScrollHandler)

    // Clean up
    return () => {
      if (rafId) {
        cancelAnimationFrame(rafId)
      }
    }
  }, [])

  // Clean up body overflow when component unmounts
  useEffect(() => {
    return () => {
      document.body.style.overflow = ""
    }
  }, [])

  // Add this after the other useEffect hooks:
  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1)
  }, [selectedFilters, selectedSort])

  useEffect(() => {
    if (allProducts.length > 0) {
      const prices = allProducts
        .filter((p) => p.original_client_price && p.original_client_price > 0)
        .map((p) => p.original_client_price * 1.2) // Apply same pricing logic

      if (prices.length > 0) {
        const min = Math.floor(Math.min(...prices))
        const max = Math.ceil(Math.max(...prices))
        setMinPrice(min)
        setMaxPrice(max)
        setPriceRange([min, max])
      }
    }
  }, [allProducts])

  // Helper function to format price
  const formatPrice = (price: number, currency = "BGN") => {
    return `${price.toFixed(2)} ${currency}`
  }

  // Helper function to get current product image
  const getCurrentProductImage = (product: Product) => {
    const productKey = `product${product.id}`
    const currentIndex = activeProductImages[productKey] || 0
    if (product.image_urls && product.image_urls.length > 0) {
      return product.image_urls[currentIndex] || product.image_urls[0]
    }
    return `/placeholder.svg?height=460&width=460`
  }

  // Helper function to check if product has multiple images
  const hasMultipleImages = (product: Product) => {
    return product.image_urls && product.image_urls.length > 1
  }

  // Helper function to generate breadcrumbs
  const generateBreadcrumbs = () => {
    if (!categoryData || !categoryData.breadcrumbs) return []
    return categoryData.breadcrumbs.map((cat, index) => ({
      name: cat.name,
      href:
        index === 0
          ? `/${cat.name.toLowerCase()}`
          : `/${categoryData.breadcrumbs
              .slice(0, index + 1)
              .map((c) => c.name.toLowerCase())
              .join("/")}`,
      current: index === categoryData.breadcrumbs.length - 1,
    }))
  }

  // Add this after the generateBreadcrumbs function:
  // Filter and sort all products based on selected filters

  // Add function to handle product click
  const handleProductClick = (productId: number) => {
    router.push(`/product/${productId}`)
  }

  // Mobile filter helper functions
  const isFilterActive = (filterKey: string) => {
    return mobileActiveFilters[filterKey] || false
  }

  const toggleFilter = (filterKey: string) => {
    setMobileActiveFilters((prev) => ({
      ...prev,
      [filterKey]: !prev[filterKey],
    }))
  }

  const isFilterItemSelected = (category: string, value: string) => {
    return selectedFilters[category]?.includes(value) || false
  }

  const toggleFilterItem = (category: string, value: string) => {
    onFilterChange(category, value)
  }

  const resetAllFilters = () => {
    setSelectedFilters({
      manufacturers: [],
      subcategories: [],
      ...Object.fromEntries(filterData.parameters.map((p) => [`param_${p.id}`, []])),
    })
    setPriceRange([minPrice, maxPrice])
  }

  // Helper function to check if this is a main category
  const isMainCategory = () => {
    return categoryData?.subcategories && categoryData.subcategories.length > 0
  }

  const handleAddToCart = (product: any, e: React.MouseEvent) => {
    e.stopPropagation()
    addItem({
      id: product.id,
      name: product.name,
      price: product.original_client_price * 1.2,
      currency: product.currency,
      image_url: product.image_url || product.image,
    })
  }

  const handleIncrement = (product: any, currentQuantity: number, e: React.MouseEvent) => {
    e.stopPropagation()
    updateQuantity(product.id, currentQuantity + 1)
  }

  const handleDecrement = (product: any, currentQuantity: number, e: React.MouseEvent) => {
    e.stopPropagation()
    if (currentQuantity > 1) {
      updateQuantity(product.id, currentQuantity - 1)
    } else {
      updateQuantity(product.id, 0)
      setExpandedQuantity((prev) => {
        const newSet = new Set(prev)
        newSet.delete(product.id)
        return newSet
      })
    }
  }

  const handleQuantityClick = (productId: number, e: React.MouseEvent) => {
    e.stopPropagation()
    setExpandedQuantity((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(productId)) {
        newSet.delete(productId)
      } else {
        newSet.add(productId)
      }
      return newSet
    })
  }

  const getRandomParameters = (parameters?: Array<{ parameter_name: string; option_value: string }>) => {
    if (!parameters || parameters.length === 0) return []
    const shuffled = [...parameters].sort(() => Math.random() - 0.5)
    return shuffled.slice(0, 3)
  }

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = [...allProducts]

    // Filter out products without images or valid data
    filtered = filtered.filter((product) => {
      if (!product.name && !product.product_code) {
        return false
      }

      const hasValidImage = product.image_urls.some((url) => url && url.trim().length > 0)
      if (!hasValidImage) {
        return false
      }

      if (product.original_client_price <= 0) {
        return false
      }

      if (
        !product.image_urls ||
        product.image_urls.length === 0 ||
        !product.image_urls.some((url) => url && url.trim() !== "")
      ) {
        return false
      }

      return true
    })

    filtered = filtered.filter((product) => {
      const productPrice = (product.original_client_price || 0) * 1.2
      return productPrice >= priceRange[0] && productPrice <= priceRange[1]
    })

    // The manufacturer filtering is now handled when fetching products for manufacturer pages

    // Check if any filters are selected
    const hasActiveFilters = Object.values(selectedFilters).some((filterArray) => filterArray.length > 0)

    // Only apply filtering if there are active filters
    if (hasActiveFilters) {
      filtered = filtered.filter((product) => {
        // For main categories, filter by subcategories
        if (isMainCategory()) {
          const subcategoryFilters = selectedFilters.subcategories || []

          if (subcategoryFilters.length > 0) {
            // Check if product belongs to any of the selected subcategories
            const productCategories = product.categories || []
            const matchesSubcategory = subcategoryFilters.some((subcatName) =>
              productCategories.some((cat: any) => cat.name === subcatName),
            )

            if (!matchesSubcategory) {
              return false
            }
          }
        } else {
          // Normal category filtering logic

          // Get all selected manufacturer filters
          const manufacturerFilters = selectedFilters.manufacturers || []

          // If manufacturer filters are selected, check if product matches
          if (manufacturerFilters.length > 0) {
            // Find the manufacturer ID from the filter data based on the selected manufacturer name
            const selectedManufacturerIds = manufacturerFilters
              .map((manufacturerName) => {
                const manufacturer = filterData.manufacturers.find((m) => m.name === manufacturerName)
                return manufacturer ? manufacturer.id : null
              })
              .filter(Boolean)

            // Check if the product's manufacturer_id matches any of the selected manufacturer IDs
            const matchesManufacturer = selectedManufacturerIds.includes(product.manufacturer_id)

            if (!matchesManufacturer) {
              return false
            }
          }

          // Check parameter filters
          for (const [filterKey, filterValues] of Object.entries(selectedFilters)) {
            if (filterKey.startsWith("param_") && filterValues.length > 0) {
              const paramId = Number.parseInt(filterKey.replace("param_", ""))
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

                // Check if product has parameter values that match the selected options
                let matchesParameter = false

                // Check if product has parameters field and it contains the parameter
                if (product.parameters && Array.isArray(product.parameters)) {
                  matchesParameter = product.parameters.some((productParam: any) => {
                    // Check if this parameter matches our filter parameter and option
                    const matches =
                      productParam.parameter_id === paramId && selectedOptionIds.includes(productParam.option_id)
                    return matches
                  })
                }

                // If no direct parameter match found, the product doesn't match this filter
                if (!matchesParameter) {
                  return false
                }
              }
            }
          }
        }

        return true
      })
    }

    // Apply sorting to ALL filtered results
    switch (selectedSort) {
      case "Цена: Ниска към висока": // Price: Low to High
        return filtered.sort((a, b) => (a.price || 0) - (b.price || 0))
      case "Цена: Висока към ниска": // Price: High to Low
        return filtered.sort((a, b) => (b.price || 0) - (a.price || 0))
      case "Най-нови": // Newest
        return filtered.sort((a, b) => (b.id || 0) - (a.id || 0))
      case "Name: A to Z":
        return filtered.sort((a, b) => (a.name || a.product_code || "").localeCompare(b.name || b.product_code || ""))
      case "Name: Z to A":
        return filtered.sort((a, b) => (b.name || b.product_code || "").localeCompare(a.name || a.product_code || ""))
      default: // "Препоръчани" (Featured)
        return filtered
    }
  }, [
    allProducts,
    selectedFilters,
    selectedSort,
    filterData,
    categoryData,
    priceRange,
    isFromManufacturer,
    manufacturerName, // Added dependency
  ])

  // Calculate total pages based on ALL filtered results
  const PRODUCTS_PER_PAGE = 60
  const calculatedTotalPages = Math.ceil(filteredAndSortedProducts.length / PRODUCTS_PER_PAGE)

  // Get only the products for the current page from ALL filtered results
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE
    const endIndex = startIndex + PRODUCTS_PER_PAGE
    return filteredAndSortedProducts.slice(startIndex, endIndex)
  }, [filteredAndSortedProducts, currentPage])

  if (categoryLoading) {
    return (
      <div className="min-h-screen bg-white dark:bg-black flex items-center justify-center">
        <div className="blue-circle-spinner"></div>
      </div>
    )
  }

  if (error && !categoryData) {
    return (
      <div className="min-h-screen bg-white dark:bg-black flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-[#1d1d1f] dark:text-white mb-4">Category Not Found</h1>
          <p className="text-[#86868b] mb-4">{error}</p>
          <Link href="/categories-links" className="text-[#0071e3] hover:underline">
            Browse all categories
          </Link>
        </div>
      </div>
    )
  }

  return (
    <>
      {/* Custom style for navbar on category page */}
      <style jsx global>{`
        body, html {
          margin-top: 0 !important;
          padding-top: 0 !important;
        }
        .category-page nav {
          background-color: #fbfbfd !important;
          position: relative !important;
          top: 0 !important;
          margin-top: 0 !important;
        }
        .category-page nav:before {
          background-color: #fbfbfd !important;
        }
        [data-country-selector] {
          display: none !important;
          height: 0 !important;
        }
        
        /* Apple-style dropdown styling */
        .sort-dropdown {
          position: relative;
        }
        .sort-dropdown-button {
          display: flex;
          align-items: center;
          cursor: pointer;
        }
        .sort-dropdown-menu {
          position: absolute;
          top: 100%;
          right: 0;
          width: 200px;
          background: white;
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          z-index: 10;
          overflow: hidden;
        }
        .sort-dropdown-item {
          padding: 12px 16px;
          cursor: pointer;
          border-bottom: 1px solid #d2d27;
          transition: color 0.2s;
          color: #1d1d1f;
        }
        .sort-dropdown-item:last-child {
          border-bottom: none;
        }
        .sort-dropdown-item:hover {
          color: #86868b;
        }
        .sort-dropdown-item.active {
          color: #86868b;
          background-color: white;
        }
        
        /* Filter button styling */
        .filter-button {
          display: flex;
          align-items: center;
          padding: 8px 12px;
          border-radius: 8px;
          transition: background-color 0.2s;
        }
        .filter-button:hover {
          background-color: #f5f5f7;
        }
        
        /* Display modes styling */
        .product-card.list-view {
          display: flex;
          padding: 24px;
          border-right: none !important;
        }
        .product-card.list-view .product-image {
          width: 240px;
          flex-shrink: 0;
          margin-right: 24px;
        }
        .product-card.list-view .product-info {
          flex: 1;
          text-align: left;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .product-card.list-view .color-options {
          justify-content: flex-start;
          margin-top: 12px;
        }
        /* Compact view adjustments */
        .compact-view .product-card {
          padding: 16px;
        }
        /* Set fixed height for compact view images */
        .compact-view .product-image img {
          height: 180px !important;
          object-fit: contain;
        }
        /* Set fixed height for regular grid view images */
        .product-image img {
          height: 280px !important;
          object-fit: contain;
        }
        .compact-view .product-info h3 {
          font-size: 12px;
          line-height: 1.4;
        }
        .compact-view .product-info p {
          font-size: 12px;
        }
        @media (max-width: 767px) {
          .grid-cols-4 {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          
          .product-card.list-view {
            flex-direction: column;
          }
          
          .product-card.list-view .product-image {
            width: 100%;
            margin-right: 0;
            margin-bottom: 16px;
          }

          .search-result-card {
            padding: 12px !important;
          }
          
          .search-result-card > div:first-child {
            width: 120px !important;
            height: 120px !important;
            padding: 8px !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            padding-top: 110px; /* Increased spacing to push image down more */
          }
          
          .search-result-card img {
            max-height: 100px !important;
            width: auto;
            object-fit: contain;
            margin-top: 60px; /* Increased spacing to push image down more */
          }
          
          .search-result-card .flex-1 {
            padding: 12px !important;
          }

          /* Significantly increased padding and margin to push image down more on mobile */
          .search-result-card .relative.bg-white {
            padding-top: 100px !important;
          }

          .search-result-card img {
            margin-top: 50px;
          }

          .search-result-card .absolute.top-3 {
            top: 12px !important;
          }
        }
        
        /* Filter sidebar styling */
        .filter-sidebar-container {
          width: 220px; /* Increased from 200px to accommodate scrollbar */
          border-right: 1px solid #d2d2d7;
          background-color: #ffffff;
          z-index: 15;
          position: relative;
          overflow: hidden; /* Ensure no horizontal scrollbar appears */
          box-sizing: border-box; /* Add this to ensure padding is included in width */
        }
        .filter-sidebar {
          padding-top: 20px;
          padding-bottom: 40px;
          padding-right: 20px; /* Reduced from 30px */
          padding-left: 10px; /* Proper left padding */
          width: 200px; /* Reduced from 240px to match container width minus scrollbar width */
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          overflow-y: scroll;
          overflow-x: hidden;
          -webkit-overflow-scrolling: touch;
          scroll-behavior: smooth;
          will-change: scroll-position, transform, height;
          scrollbar-width: thin;
          scrollbar-color: rgba(134, 134, 139, 0.5) transparent;
          box-sizing: border-box; /* Add this to ensure padding is included in width */
        }
        
        .filter-item {
          border-bottom: 1px solid #d2d2d7;
          transition: color 0.2s;
        }
        .filter-item:last-child {
          border-bottom: none;
        }
        .filter-item-button {
          width: 100%;
          text-align: left;
          padding: 12px 0;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-right: 0; /* Removed extra padding that was pushing content away */
          font-size: 17px; /* Increased from 14px to 17px */
        }
        .filter-item-button:hover {
          color: #86868b;
        }
        .filter-item.active {
          background-color: white;
        }
        .filter-item.active .filter-item-button {
          color: #86868b;
        }
        
        /* Filter content styling */
        .filter-content {
          padding: 0 0 12px 0;
        }
        .filter-content ul {
          margin: 0;
          padding: 0;
          list-style: none;
        }
        .filter-content li {
          padding: 8px 0;
          color: #1d1d1f;
          cursor: pointer;
          font-size: 17px; /* Increased from 14px to 17px */
          margin: 4px 0;
          position: relative;
        }
        
        /* Selected filter item styling - blue border instead of checkbox */
        .filter-item-selected {
          border: 2px solid #0071e3 !important;
          border-radius: 6px;
          padding: 8px 12px !important;
          margin: 2px 0 !important;
        }
        
        .filter-content li:hover {
          color: #86868b;
        }
        .more-button {
          color: #0066cc;
          cursor: pointer;
          padding: 8px 0;
          display: block;
          font-size: 17px; /* Increased from 14px to 17px */
        }
        .more-button:hover {
          text-decoration: underline;
        }
        /* Pagination styling */
        .pagination-button {
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #1d1d1f;
          transition: opacity 0.2s;
        }
        .pagination-button:disabled {
          opacity: 0.3;
          cursor: default;
        }
        .pagination-button:not(:disabled):hover {
          opacity: 0.7;
        }
        @media (prefers-color-scheme: dark) {
          .pagination-button,
          .pagination-text {
            color: #f5f5f7;
          }
        }
        /* Filter sidebar animation */
        .filter-sidebar {
          transition: opacity 0.3s ease-in-out;
        }
        .sort-dropdown-button, .filter-button {
          transition: all 0.2s ease-in-out;
        }
        .sort-dropdown-button:hover, .filter-button:hover {
          opacity: 0.7;
        }
        .product-card {
          transition: all 0.3s ease-in-out;
        }
        /* Sticky header styling */
        .filter-sort-bar {
          transition: position 0.3s ease-in-out;
          background-color: #ffffff;
          z-index: 20;
          border-bottom: 1px solid #d2d2d7; /* Fixed border color */
        }
        .filter-sort-bar.sticky {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          /* Remove box-shadow */
          /* Remove padding changes */
        }
        .filter-sort-bar.sticky .max-w-\[1400px\] {
          /* Keep the same padding as non-sticky */
        }
        .content-wrapper {
          transition: padding-top 0.3s ease-in-out;
        }
        .content-wrapper.sticky-active {
          padding-top: 49px; /* Adjust this value to exactly match the height of your filter bar */
        }
        /* Removed @media (prefers-color-scheme: dark) section that was making the filter bar black */
        
        .mobile-filter-modal {
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          background-color: #ffffff;
          border-top-left-radius: 12px;
          border-top-right-radius: 12px;
          box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.1);
          z-index: 1000;
          max-height: 80vh;
          overflow-y: auto;
        }
        /* Apple-style scrollbar that appears inside the content but before the border */
        .filter-sidebar::-webkit-scrollbar {
          width: 8px;
          background-color: transparent;
          display: block;
          position: absolute; /* Position the scrollbar absolutely */
          right: 0; /* Place it at the right edge */
        }
        .filter-sidebar::-webkit-scrollbar-track {
          background: transparent;
          margin: 4px 0;
        }
        .filter-sidebar::-webkit-scrollbar-thumb {
          background-color: #d1d1d6;
          border-radius: 10px;
          min-height: 40px;
          border: 2px solid #ffffff; /* Border color matches background for inset effect */
        }
        .filter-sidebar::-webkit-scrollbar-thumb:hover {
          background-color: #c7c7cc;
        }
        /* Dark mode scrollbar */
        @media (prefers-color-scheme: dark) {
          .filter-sidebar::-webkit-scrollbar-thumb {
            background-color: #424245;
            border: 2px solid #000000; /* Border color matches dark background */
          }
          
          .filter-sidebar::-webkit-scrollbar-thumb:hover {
            background-color: #56565a;
          }
        }
        /* Filter counter styling */
        .filter-counter {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          margin-left: 4px;
          font-size: 14px;
          color: #0066CC;
        }
        /* Mobile view styling */
        @media (max-width: 767px) {
          .filter-sidebar-container {
            display: none; /* Hide sidebar on mobile */
          }
          
          /* Mobile grid layout - two columns */
          .grid-cols-3 {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          
          /* Fix mobile product borders */
          .product-card {
            border-right: 1px solid #d2d27 !important;
            border-bottom: 1px solid #d2d27 !important;
          }
          
          /* Remove right border from every second item */
          .product-card:nth-child(2n) {
            border-right: none !important;
          }
          
          /* Mobile header styling */
          .category-header h1 {
            font-size: 20px;
          }
          
          .new-arrivals-section h2 {
            font-size: 28px;
          }
          
          /* Mobile filter and sort bar */
          .filter-sort-bar .max-w-\[1400px\] {
            padding: 12px 16px;
          }
          
          /* Mobile product styling */
          .product-image img {
            height: 180px !important;
            object-fit: contain;
          }
          
          /* Mobile filter button styling */
          .filter-button {
            font-size: 14px;
          }
          
          .sort-dropdown-button {
            font-size: 14px;
          }
          
          /* Adjust product info for mobile */
          .product-info h3 {
            font-size: 12px;
          }
          
          .product-info p {
            font-size: 12px;
          }
          
          .color-options {
            gap: 0.5rem;
          }
          
          .color-options span {
            width: 8px;
            height: 8px;
          }
        }
        @media (prefers-color-scheme: dark) and (max-width: 767px) {
          .product-card {
            border-right-color: #424245 !important;
            border-bottom-color: #424245 !important;
          }
        }
        /* Mobile Filter Modal */
        .mobile-filter-modal {
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          height: 98vh;
          background-color: #ffffff;
          z-index: 100;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          border-radius: 10px 10px 0 0;
          box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.15);
          transform: translateY(0);
          transition: transform 0.3s ease-in-out;
        }

        .mobile-filter-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px;
          border-bottom: 1px solid #d2d27;
        }

        .mobile-filter-done-container {
          padding: 16px;
          border-bottom: 1px solid #d2d27;
        }

        .mobile-filter-done-button {
          width: 100%;
          background-color: #0071e3;
          color: white;
          border: none;
          border-radius: 8px;
          padding: 12px;
          font-size: 17px;
          font-weight: 500;
          cursor: pointer;
        }

        .mobile-filter-content {
          flex: 1;
          overflow-y: auto;
          -webkit-overflow-scrolling: touch;
          padding-top: 0;
        }
        .mobile-filter-modal.hidden {
          transform: translateY(100%);
        }
        .mobile-filter-header {
          display: flex;
          justify-content: flex-end;
          align-items: center;
          padding: 16px;
        }
        .mobile-filter-content {
          flex: 1;
          overflow-y: auto;
          -webkit-overflow-scrolling: touch;
          padding-top: 0;
        }
        .mobile-filter-done-container {
          padding: 0 16px 16px 16px;
        }
        .mobile-filter-done-button {
          width: 100%;
          background-color: #0071e3;
          color: white;
          border: none;
          border-radius: 8px;
          padding: 12px;
          font-size: 17px;
          font-weight: 500;
          cursor: pointer;
        }
        .mobile-filter-reset {
          color: #0071e3;
          background: none;
          border: none;
          font-size: 15px;
          cursor: pointer;
          margin-right: 16px;
        }
        .mobile-filter-close {
          background: none;
          border: none;
          padding: 8px;
          cursor: pointer;
          color: #86868b;
        }
        .mobile-filter-item {
          padding: 14px 16px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid rgba(210, 210, 215, 0.8);
          margin: 0 16px;
        }
        .mobile-filter-item-expanded {
          background-color: #f5f5f7;
        }
        .mobile-filter-item-title {
          font-size: 15px;
          color: #1d1d1f;
        }
        .mobile-filter-item-content {
          padding: 0 16px 16px 16px;
          background-color: #ffffff; /* Changed from #f5f5f7 to white */
        }
        .mobile-filter-item-content ul {
          margin: 0;
          padding: 0;
          list-style: none;
        }
        .mobile-filter-item-content li {
          padding: 12px 0;
          color: #1d1d1f;
          font-size: 15px;
          border-bottom: 1px solid #e5e5ea;
        }
        .mobile-filter-item-content li:last-child {
          border-bottom: none;
        }
        .mobile-filter-item-selected {
          background-color: #f5f5f7 !important; /* Grey background */
          color: #0071e3 !important; /* Blue text */
        }
        @media (prefers-color-scheme: dark) {
          .mobile-filter-modal {
            background-color: #000000;
          }
          
          .mobile-filter-item {
            border-color: rgba(66, 66, 69, 0.8);
          }
          
          .mobile-filter-item-expanded,
          .mobile-filter-item-content {
            background-color: #ffffff; /* White background for dark mode too */
          }
          
          .mobile-filter-item-selected {
            background-color: #f5f5f7 !important; /* Grey background in dark mode */
            color: #0071e3 !important; /* Blue text in dark mode */
          }
          
          /* Removed .mobile-filter-item-title color rule to keep text dark on white background */
        }
        /* Add this to the existing styles */
        .category-page {
          position: relative;
          z-index: 10; /* Lower z-index than navigation */
        }
        
        /* Navigation typically has z-index of 50 or higher, so we need to ensure our page content stays below */
        nav, .navigation-dropdown {
          z-index: 50 !important;
        }
        
        /* Ensure the blur overlay doesn't interfere with navigation */
        .blur-overlay {
          z-index: 20 !important; /* Higher than page content but lower than navigation */
        }
        /* Product image arrow navigation styling */
        .product-card {
          position: relative;
        }
        .product-image {
          position: relative;
        }
        .product-image button {
          opacity: 0;
          transition: opacity 0.3s ease-in-out;
        }
        .product-card:hover .product-image button {
          opacity: 1;
        }
        @media (hover: none) {
          .product-image button {
            display: none !important;
          }
        }
        @media (prefers-color-scheme: dark) {
          .product-image button {
            background-color: #424245;
          }
          
          .product-image button svg {
            stroke: #f5f5f7;
          }
        }
        /* Loading spinner */
        .loading-spinner {
          display: inline-block;
          width: 20px;
          height: 20px;
          border: 3px solid #f3f3f3;
          border-top: 3px solid #3498db;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }
        
        /* Added larger blue circle spinner for category loading */
        .blue-circle-spinner {
          display: inline-block;
          width: 40px;
          height: 40px;
          border: 4px solid #e3f2fd;
          border-top: 4px solid #2196f3;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }
        
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        /* Add search result card styling */
        .search-result-card {
          padding: 0 !important;
          font-family: "Amazon Ember", Arial, sans-serif; /* Added font family for search cards */
        }
        .search-result-card:hover {
          background-color: transparent;
        }
        .dark .search-result-card:hover {
          background-color: transparent;
        }
        
        /* Display modes styling */
        .product-card.list-view {
          display: flex;
          padding: 24px;
          border-right: none !important;
        }
        .product-card.list-view .product-image {
          width: 240px;
          flex-shrink: 0;
          margin-right: 24px;
        }
        .product-card.list-view .product-info {
          flex: 1;
          text-align: left;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .product-card.list-view .color-options {
          justify-content: flex-start;
          margin-top: 12px;
        }
        /* Compact view adjustments */
        .compact-view .product-card {
          padding: 16px;
        }
        /* Set fixed height for compact view images */
        .compact-view .product-image img {
          height: 180px !important;
          object-fit: contain;
        }
        /* Set fixed height for regular grid view images */
        .product-image img {
          height: 280px !important;
          object-fit: contain;
        }
        .compact-view .product-info h3 {
          font-size: 12px;
          line-height: 1.4;
        }
        .compact-view .product-info p {
          font-size: 12px;
        }
        @media (max-width: 767px) {
          .grid-cols-4 {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          
          .product-card.list-view {
            flex-direction: column;
          }
          
          .product-card.list-view .product-image {
            width: 100%;
            margin-right: 0;
            margin-bottom: 16px;
          }
        }
      `}</style>
      <main className="category-page min-h-screen bg-white dark:bg-black mt-0 pt-0">
        {/* Country Selector (will be completely removed) */}
        <div data-country-selector className="hidden h-0">
          <CountrySelector />
        </div>
        {/* Navigation */}
        <Navigation />
        {/* Main content with NO spacing */}
        {/* Category Header - updated with #fbfbfd background and Browse all dropdown */}
        <div className="border-b border-[#d2d2d7] dark:border-[#424245] bg-[#fbfbfd] dark:bg-[#fbfbfd] category-header relative z-10">
          <div className="max-w-[980px] mx-auto px-4 sm:px-6 py-2 flex justify-between items-center">
            <div
              className={`${showBrowseDropdown ? "border border-[#0066CC]" : ""} rounded-md px-3 py-1 flex justify-between items-center w-full transition-all duration-300`}
            >
              <div>
                <h1 className="text-[24px] font-semibold text-[#1d1d1f] dark:text-white">
                  {isFromManufacturer ? manufacturerName : categoryData?.category?.name || "Category"}
                </h1>
                {searchQuery ? (
                  <nav className="text-sm text-[#86868b] mt-1">
                    <span>{searchQuery}</span>
                  </nav>
                ) : isFromManufacturer ? (
                  <nav className="text-sm text-[#86868b] mt-1">
                    <span>Всички продукти от {manufacturerName}</span>
                  </nav>
                ) : (
                  categoryData &&
                  categoryData.breadcrumbs &&
                  categoryData.breadcrumbs.length > 1 && (
                    <nav className="text-sm text-[#86868b] mt-1">
                      {generateBreadcrumbs().map((crumb, index) => (
                        <span key={index}>
                          {index > 0 && " > "}
                          <Link href={crumb.href} className={crumb.current ? "font-medium" : "hover:underline"}>
                            {crumb.name}
                          </Link>
                        </span>
                      ))}
                    </nav>
                  )
                )}
              </div>
              <div className="relative browse-all-dropdown">
                <button
                  className="text-[12px] text-[#49494c] dark:text-[#49494c] hover:underline flex items-center"
                  onClick={() => setShowBrowseDropdown(!showBrowseDropdown)}
                >
                  <span className="sr-only">Разгледаи всички</span>{" "}
                  <ChevronDown
                    className={`sr-only ml-1 w-3 h-3 transition-transform duration-300 ${showBrowseDropdown ? "rotate-180" : ""}`}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
        {/* Browse All Dropdown Menu */}
        <div
          className={`absolute left-0 right-0 w-full z-40 transition-all duration-500 ease-in-out max-h-[70vh] overflow-y-auto ${
            showBrowseDropdown ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-1 hidden"
          }`}
          style={{
            backgroundColor: theme === "dark" ? "#1d1d1f" : "#fbfbfd",
            transformOrigin: "top center",
            boxShadow: theme === "dark" ? "none" : "0 4px 10px rgba(0, 0, 0, 0.05)",
          }}
        >
          <div className="max-w-[980px] mx-auto px-4 sm:px-6 py-6">
            <div className="grid md:grid-cols-2 grid-cols-1 gap-x-12 gap-y-6">
              {/* Current Category Subcategories */}
              <div>
                <h3 className="text-[11px] text-[#86868b] font-normal mb-3">
                  {categoryData?.category?.name || "Current Category"}
                </h3>
                <ul className="space-y-[8px]">
                  {categoryData?.subcategories?.slice(0, 8).map((subcat) => {
                    const subcatUrl = `/${categoryData.category.name.toLowerCase()}/${subcat.name.toLowerCase()}`
                    return (
                      <li key={subcat.id} className="transform transition-transform duration-300 hover:translate-x-0.5">
                        <button
                          type="button"
                          onMouseDown={(e) => {
                            e.preventDefault()
                            console.log("[v0] Navigating to subcategory:", subcat.name, "URL:", subcatUrl)
                            router.push(subcatUrl)
                            setShowBrowseDropdown(false)
                          }}
                          className="text-[14px] font-normal text-[#1d1d1f] dark:text-[#f5f5f7] hover:text-[#0071e3] dark:hover:text-white transition-colors duration-300 text-left w-full cursor-pointer"
                        >
                          {subcat.name}
                        </button>
                      </li>
                    )
                  })}
                  {categoryData?.subcategories && categoryData.subcategories.length > 8 && (
                    <li className="transform transition-transform duration-300 hover:translate-x-0.5">
                      <button
                        type="button"
                        onMouseDown={(e) => {
                          e.preventDefault()
                          const viewAllUrl = `/${categoryData.category.name.toLowerCase()}`
                          console.log("[v0] Navigating to view all:", viewAllUrl)
                          router.push(viewAllUrl)
                          setShowBrowseDropdown(false)
                        }}
                        className="text-[14px] font-normal text-[#0071e3] hover:underline text-left cursor-pointer"
                      >
                        View all ({categoryData.subcategories.length})
                      </button>
                    </li>
                  )}
                </ul>
              </div>
              {/* All Categories */}
              <div>
                <h3 className="text-[11px] text-[#86868b] font-normal mb-3">All Categories</h3>
                {mainCategoriesLoading ? (
                  <div className="flex items-center justify-center py-4">
                    <div className="loading-spinner"></div>
                    <span className="ml-2 text-sm text-[#86868b]">Loading...</span>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-x-6 md:grid-cols-2 grid-cols-1">
                    <ul className="space-y-[8px] md:block hidden">
                      {mainCategories.slice(0, Math.ceil(mainCategories.length / 2)).map((category) => {
                        const categoryUrl = `/${category.name.toLowerCase().replace(/\s+/g, "-")}`
                        return (
                          <li
                            key={category.id}
                            className="transform transition-transform duration-300 hover:translate-x-0.5"
                          >
                            <button
                              type="button"
                              onMouseDown={(e) => {
                                e.preventDefault()
                                console.log("[v0] Navigating to category:", category.name, "URL:", categoryUrl)
                                router.push(categoryUrl)
                                setShowBrowseDropdown(false)
                              }}
                              className="text-[14px] font-normal text-[#1d1d1f] dark:text-[#f5f5f7] hover:text-[#0071e3] dark:hover:text-white transition-colors duration-300 text-left w-full cursor-pointer"
                            >
                              {category.name}
                            </button>
                          </li>
                        )
                      })}
                    </ul>
                    <ul className="space-y-[8px] md:block hidden">
                      {mainCategories.slice(Math.ceil(mainCategories.length / 2)).map((category) => {
                        const categoryUrl = `/${category.name.toLowerCase().replace(/\s+/g, "-")}`
                        return (
                          <li
                            key={category.id}
                            className="transform transition-transform duration-300 hover:translate-x-0.5"
                          >
                            <button
                              type="button"
                              onMouseDown={(e) => {
                                e.preventDefault()
                                console.log("[v0] Navigating to category:", category.name, "URL:", categoryUrl)
                                router.push(categoryUrl)
                                setShowBrowseDropdown(false)
                              }}
                              className="text-[14px] font-normal text-[#1d1d1f] dark:text-[#f5f5f7] hover:text-[#0071e3] dark:hover:text-white transition-colors duration-300 text-left w-full cursor-pointer"
                            >
                              {category.name}
                            </button>
                          </li>
                        )
                      })}
                    </ul>
                    {/* Single column for mobile */}
                    <ul className="space-y-[8px] md:hidden block col-span-1">
                      {mainCategories.map((category) => {
                        const categoryUrl = `/${category.name.toLowerCase().replace(/\s+/g, "-")}`
                        return (
                          <li
                            key={category.id}
                            className="transform transition-transform duration-300 hover:translate-x-0.5"
                          >
                            <button
                              type="button"
                              onMouseDown={(e) => {
                                e.preventDefault()
                                console.log("[v0] Navigating to category:", category.name, "URL:", categoryUrl)
                                router.push(categoryUrl)
                                setShowBrowseDropdown(false)
                              }}
                              className="text-[14px] font-normal text-[#1d1d1f] dark:text-[#f5f5f7] hover:text-[#0071e3] dark:hover:text-white transition-colors duration-300 text-left w-full cursor-pointer"
                            >
                              {category.name}
                            </button>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        {/* Blur overlay for Browse All dropdown */}
        {showBrowseDropdown && (
          <div
            className="fixed inset-0 blur-overlay transition-all duration-500 ease-in-out"
            style={{
              top: "120px", // Position below the header
              backdropFilter: "blur(10px)",
              WebkitBackdropFilter: "blur(10px)",
              backgroundColor: theme === "dark" ? "rgba(0, 0, 0, 0.3)" : "rgba(255, 255, 255, 0.5)",
              pointerEvents: "auto",
            }}
            onClick={() => setShowBrowseDropdown(false)}
            aria-hidden="true"
          />
        )}
        {/* Category Info Section */}
        {/* Product Listing Section - Made even bigger with #ffffff background */}
        <div className="bg-[#ffffff] py-0 border-t border-[#d2d2d7]">
          {" "}
          {/* Fixed border color */}
          {/* Filter and Sort Bar - Extended to full width */}
          <div className={`filter-sort-bar ${scrolled ? "sticky" : ""}`}>
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 flex justify-between items-center py-4">
              <button
                className="filter-button flex items-center text-sm text-[#1d1d1f]"
                onClick={() => {
                  // For desktop, toggle sidebar; for mobile, show filter modal
                  if (window.innerWidth > 767) {
                    toggleFilterSidebar()
                  } else {
                    toggleMobileFilter()
                  }
                }}
              >
                <span className="mr-1">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="hidden sm:block"
                  >
                    <path
                      d="M6.22222 13.3333H9.77778V11.5556H6.22222V13.3333ZM0 2.66667V4.44444H16V2.66667H0ZM2.66667 8.88889H13.3333V7.11111H2.66667V8.88889Z"
                      fill="currentColor"
                    />
                  </svg>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="sm:hidden"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 8v8" />
                    <path d="M8 12h8" />
                  </svg>
                </span>
                <span className="ml-1">Филтър</span>
                {getTotalSelectedFilters() > 0 && (
                  <span className="filter-counter ml-1">({getTotalSelectedFilters()})</span>
                )}
              </button>
              {/* Apple-style Sort Dropdown */}
              <div className="sort-dropdown">
                <div
                  className="sort-dropdown-button text-sm text-[#1d1d1f] dark:text-white"
                  onClick={() => setShowSortDropdown(!showSortDropdown)}
                >
                  <span className="mr-2">Сортирай по: {selectedSort}</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${showSortDropdown ? "rotate-180" : ""}`} />
                </div>
                {showSortDropdown && (
                  <div className="sort-dropdown-menu">
                    <div
                      className={`sort-dropdown-item ${selectedSort === "Препоръчани" ? "active" : ""}`}
                      onClick={() => handleSortSelect("Препоръчани")}
                    >
                      Препоръчани
                    </div>
                    <div
                      className={`sort-dropdown-item ${selectedSort === "Най-нови" ? "active" : ""}`}
                      onClick={() => handleSortSelect("Най-нови")}
                    >
                      Най-нови
                    </div>
                    <div
                      className={`sort-dropdown-item ${selectedSort === "Цена: Ниска към висока" ? "active" : ""}`}
                      onClick={() => handleSortSelect("Цена: Ниска към висока")}
                    >
                      Цена: Ниска към висока
                    </div>
                    <div
                      className={`sort-dropdown-item ${selectedSort === "Цена: Висока към ниска" ? "active" : ""}`}
                      onClick={() => handleSortSelect("Цена: Висока към ниска")}
                    >
                      Цена: Висока към ниска
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
          {/* Product Grid with Sidebar - Made even bigger with connected lines */}
          <div className={`content-wrapper ${scrolled ? "sticky-active" : ""}`}>
            <div className="max-w-[1400px] mx-auto px-0">
              <div className="flex">
                {/* Sidebar Filters */}
                <div
                  className={`filter-sidebar-container transition-all duration-300 ease-in-out ${
                    showFilterSidebar ? "opacity-100 max-w-[200px]" : "opacity-0 max-w-0 overflow-hidden border-r-0"
                  }`}
                  style={{
                    position: "relative", // Add this for the fade overlay
                  }}
                >
                  <div ref={sidebarRef} className="filter-sidebar pl-4">
                    <div className="border-b border-[#d2d2d7] last:border-b-0">
                      {" "}
                      {/* Fixed border color */}
                      <button
                        onClick={() => toggleSection("priceRange")}
                        className="w-full flex items-center justify-between p-4 text-left transition-colors"
                      >
                        <span className="font-semibold text-[#1d1d1f]">Цена</span>
                        {expandedSections.priceRange ? (
                          <ChevronUp size={16} className="text-[#86868b]" />
                        ) : (
                          <ChevronDown size={16} className="text-[#86868b]" />
                        )}
                      </button>
                      {expandedSections.priceRange && (
                        <div className="px-4 pb-6">
                          <Slider
                            value={priceRange}
                            onValueChange={(value) => setPriceRange(value as [number, number])}
                            min={minPrice}
                            max={maxPrice}
                            step={10}
                            className="mb-6"
                            minStepsBetweenThumbs={1}
                          />
                          <div className="flex justify-between items-center text-[15px]">
                            <span className="text-[#1d1d1f] font-medium">{priceRange[0].toFixed(2)} лв.</span>
                            <span className="text-[#1d1d1f] font-medium">{priceRange[1].toFixed(2)} лв.</span>
                          </div>
                        </div>
                      )}
                    </div>

                    {isMainCategory() ? (
                      <div className="border-b border-[#d2d2d7] last:border-b-0">
                        {" "}
                        {/* Fixed border color */}
                        <button
                          onClick={() => toggleSection("subcategories")}
                          className="w-full flex items-center justify-between p-4 text-left transition-colors"
                        >
                          <span className="font-semibold text-[#1d1d1f]">Categories</span>
                          {expandedSections.subcategories ? (
                            <ChevronUp size={16} className="text-[#86868b]" />
                          ) : (
                            <ChevronDown size={16} className="text-[#86868b]" />
                          )}
                        </button>
                        {expandedSections.subcategories && (
                          <div className="px-4 pb-4">
                            {categoryData.subcategories.map((subcategory) => (
                              <div
                                key={subcategory.id}
                                className={`py-2 cursor-pointer -mx-2 px-2 rounded text-[#1d1d1f] dark:text-white text-[15px] ${
                                  selectedFilters.subcategories?.includes(subcategory.name) || false
                                    ? "filter-item-selected"
                                    : ""
                                }`}
                                onClick={() =>
                                  router.push(
                                    `/${categoryData.category.name.toLowerCase()}/${subcategory.name.toLowerCase()}`,
                                  )
                                }
                              >
                                <div className="flex items-center justify-between">
                                  <span className="flex-1">{subcategory.name}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ) : (
                      <>
                        {/* Normal category filters - Manufacturers */}
                        {filterData.manufacturers.length > 0 && (
                          <div className="border-b border-[#d2d2d7] last:border-b-0">
                            {" "}
                            {/* Fixed border color */}
                            <button
                              onClick={() => toggleSection("manufacturers")}
                              className="w-full flex items-center justify-between p-4 text-left transition-colors"
                            >
                              <span className="font-semibold text-[#1d1d1f]">Brand</span>
                              {expandedSections.manufacturers ? (
                                <ChevronUp size={16} className="text-[#86868b]" />
                              ) : (
                                <ChevronDown size={16} className="text-[#86868b]" />
                              )}
                            </button>
                            {expandedSections.manufacturers && (
                              <div className="px-4 pb-4">
                                {filterData.manufacturers.map((manufacturer) => (
                                  <div
                                    key={manufacturer.id}
                                    className={`py-2 cursor-pointer -mx-2 px-2 rounded text-[#1d1d1f] dark:text-white text-[15px] ${
                                      selectedFilters.manufacturers?.includes(manufacturer.name) || false
                                        ? "filter-item-selected"
                                        : ""
                                    }`}
                                    onClick={() => onFilterChange("manufacturers", manufacturer.name)}
                                  >
                                    <div className="flex items-center justify-between">
                                      <span className="flex-1">{manufacturer.name}</span>
                                      {manufacturer.productCount && (
                                        <span className="text-[#86868b] text-[13px]">
                                          ({manufacturer.productCount})
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        )}

                        {/* Parameter Filters */}
                        {filterData.parameters.map((parameter) => (
                          <div key={parameter.id} className="border-b border-[#d2d2d7] last:border-b-0">
                            {" "}
                            {/* Fixed border color */}
                            <button
                              onClick={() => toggleSection(`param_${parameter.id}`)}
                              className="w-full flex items-center justify-between p-4 text-left transition-colors"
                            >
                              <span className="font-semibold text-[#1d1d1f]">
                                {parameter.display_name || parameter.name}
                              </span>
                              {expandedSections[`param_${parameter.id}`] ? (
                                <ChevronUp size={16} className="text-[#86868b]" />
                              ) : (
                                <ChevronDown size={16} className="text-[#86868b]" />
                              )}
                            </button>
                            {expandedSections[`param_${parameter.id}`] && (
                              <div className="px-4 pb-4">
                                {parameter.options.map((option) => (
                                  <div
                                    key={option.id}
                                    className={`py-2 cursor-pointer -mx-2 px-2 rounded text-[#1d1d1f] dark:text-white text-[15px] ${
                                      selectedFilters[`param_${parameter.id}`]?.includes(option.value) || false
                                        ? "filter-item-selected"
                                        : ""
                                    }`}
                                    onClick={() => onFilterChange(`param_${parameter.id}`, option.value)}
                                  >
                                    <div className="flex items-center justify-between">
                                      <span className="flex-1">{option.value}</span>
                                      {option.productCount && (
                                        <span className="text-[#86868b] text-[13px]">({option.productCount})</span>
                                      )}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </>
                    )}

                    {/* Clear Filters Button */}
                    {Object.values(selectedFilters).some((filters) => filters.length > 0) && (
                      <div className="p-4 border-t border-[#d2d2d7]">
                        {" "}
                        {/* Fixed border color */}
                        <button
                          onClick={() => {
                            if (isMainCategory()) {
                              setSelectedFilters({ subcategories: [] })
                            } else {
                              const clearedFilters: { [key: string]: string[] } = { manufacturers: [] }
                              filterData.parameters.forEach((param) => {
                                clearedFilters[`param_${param.id}`] = []
                              })
                              setSelectedFilters(clearedFilters)
                            }
                          }}
                          className="w-full py-2 px-4 text-[#0071e3] rounded-lg transition-colors text-[15px] font-medium"
                        >
                          Clear All Filters
                        </button>
                      </div>
                    )}
                  </div>
                </div>
                {/* Product Grid */}
                <div
                  className={`flex-1 relative transition-all duration-300 ease-in-out ${
                    showFilterSidebar ? "" : "pl-0"
                  }`}
                >
                  {/* Loading State */}
                  {loading && (
                    <div className="flex justify-center items-center py-20">
                      <div className="loading-spinner"></div>
                      <span className="ml-3 text-[#1d1d1f] dark:text-white">Зареждане на продукти...</span>
                    </div>
                  )}

                  {/* Error State */}
                  {error && !loading && (
                    <div className="flex flex-col justify-center items-center py-20">
                      <div className="text-center">
                        <h3 className="text-xl font-medium text-[#1d1d1f] dark:text-white mb-2">Error</h3>
                        <p className="text-[#86868b] mb-4">{error}</p>
                        <button onClick={() => fetchProducts(1)} className="text-[#0071e3] hover:underline">
                          Try again
                        </button>
                      </div>
                    </div>
                  )}

                  {/* No Products State */}
                  {!loading && !error && allProducts.length === 0 && (
                    <div className="flex flex-col justify-center items-center py-20">
                      <div className="text-center">
                        <h3 className="text-xl font-medium text-[#1d1d1f] dark:text-white mb-2">
                          Не са намерени продукти
                        </h3>
                        <p className="text-[#86868b] mb-4">Все още няма продукти в тази категория.</p>
                        <Link href="/categories-links" className="text-[#0071e3] hover:underline">
                          Разгледайте всички категории
                        </Link>
                      </div>
                    </div>
                  )}

                  {/* Products */}
                  {!loading && !error && allProducts.length > 0 && (
                    <div
                      className={`${
                        isFromSearch
                          ? "flex flex-col gap-0"
                          : displayMode === "grid"
                            ? "grid grid-cols-3 gap-0"
                            : displayMode === "list"
                              ? "flex flex-col gap-0"
                              : "grid grid-cols-4 gap-0 compact-view"
                      }`}
                    >
                      {paginatedProducts.map((product) => (
                        <div
                          className={`product-card cursor-pointer ${
                            isFromSearch
                              ? "border-b search-result-card"
                              : displayMode === "grid"
                                ? "border-r border-b"
                                : displayMode === "list"
                                  ? "border-b w-full list-view"
                                  : "border-r border-b"
                          } border-[#d2d2d7] dark:border-[#424245] bg-white dark:bg-[#1d1d1f] overflow-hidden ${
                            isFromSearch ? "flex flex-row" : "flex-col"
                          } group ${isFromSearch ? "" : "rounded-lg"}`}
                          onClick={() => handleProductClick(product.id)}
                          key={product.id} /* Added key prop */
                        >
                          {isFromSearch ? (
                            <>
                              {/* Left side - Product image */}
                              <div
                                className="relative flex items-center justify-center bg-white dark:bg-[#1d1d1f] p-4 search-result-image-container"
                                style={{ width: "300px", height: "300px" }}
                              >
                                <div className="absolute top-3 left-3 bg-[#003d82] text-white px-3 py-1 text-[9px] font-semibold z-10">
                                  ТОП ПРОДУКТ
                                </div>

                                <img
                                  src={getCurrentProductImage(product) || "/placeholder.svg"}
                                  alt={product.name}
                                  className="max-w-full max-h-full object-contain search-result-image"
                                  style={{ maxHeight: "250px", width: "auto" }}
                                  onError={(e) => {
                                    const target = e.target as HTMLImageElement
                                    target.src = `/placeholder.svg?height=400&width=400`
                                  }}
                                />

                                <div className="absolute bottom-3 left-3 bg-gray-200 dark:bg-gray-700 rounded-full p-2 flex items-center justify-center">
                                  <img
                                    src="https://m.media-amazon.com/images/I/01rrzVoKd5L.svg"
                                    alt="Prime"
                                    className="h-6 w-auto"
                                  />
                                </div>
                              </div>

                              {/* Right side - Product details */}
                              <div className="flex-1 p-6 flex flex-col">
                                {/* Product title */}
                                <h3 className="text-[15px] font-normal text-[#1d1d1f] dark:text-white mb-2 line-clamp-2">
                                  {product.name}
                                </h3>

                                {/* Rating and reviews */}
                                <div className="flex items-center gap-2 mb-1">
                                  <div className="flex items-center">
                                    <span className="text-[14px] font-medium text-[#1d1d1f] dark:text-white mr-1">
                                      4.8
                                    </span>
                                    <div className="flex">
                                      {[...Array(5)].map((_, i) => (
                                        <svg
                                          key={i}
                                          className={`w-[14px] h-[14px] ${i < Math.floor(4.5 + Math.random() * 0.5) ? "text-[#FFA500]" : "text-gray-300"}`}
                                          fill="currentColor"
                                          viewBox="0 0 20 20"
                                        >
                                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </svg>
                                      ))}
                                    </div>
                                  </div>
                                  <span className="text-[13px] text-[#0066c0]">(124)</span>
                                </div>

                                {/* Social proof */}
                                <p className="text-[13px] text-[#565959] dark:text-[#86868b] mb-3">
                                  купени в последния месец
                                </p>

                                {/* Price section */}
                                <div className="mb-3">
                                  <div className="flex items-baseline gap-2">
                                    <span className="text-[11px] text-[#565959] dark:text-[#86868b]">BGN</span>
                                    <span className="text-[28px] font-normal text-[#1d1d1f] dark:text-white">
                                      {product.price.toFixed(2).split(".")[0]}
                                    </span>
                                    <span className="text-[13px] text-[#1d1d1f] dark:text-white align-super">
                                      {product.price.toFixed(2).split(".")[1]}
                                    </span>
                                    {product.original_client_price > product.price && (
                                      <span className="text-[13px] text-[#565959] dark:text-[#86868b] line-through ml-1">
                                        Was: BGN{product.original_client_price.toFixed(2)}
                                      </span>
                                    )}
                                  </div>
                                </div>

                                {/* Audible offer */}
                                <p className="text-[13px] text-[#1d1d1f] dark:text-white mb-2">
                                  Вземи отстъпка за Уебсайт
                                </p>

                                {/* Delivery info */}
                                <p className="text-[14px] font-bold text-[#1d1d1f] dark:text-white mb-1">
                                  FREE delivery 21 - 25 Feb
                                </p>
                                <p className="text-[13px] text-[#565959] dark:text-[#86868b] mb-4">Доставка до Вас</p>

                                {/* Add to basket button */}
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    handleAddToCart(product, e)
                                  }}
                                  className="bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111] text-[13px] rounded-full py-2 px-6 font-normal transition-colors w-fit"
                                >
                                  Добави в количка
                                </button>

                                {/* More buying choices */}
                                {product.original_client_price > product.price && (
                                  <div className="mt-4">
                                    <p className="text-[13px] text-[#565959] dark:text-[#86868b]">
                                      More buying choices
                                    </p>
                                    <p className="text-[13px] text-[#1d1d1f] dark:text-white">
                                      BGN {(product.price - 7.21).toFixed(2)}{" "}
                                      <span className="text-[#0066c0]">(1 new offer)</span>
                                    </p>
                                  </div>
                                )}
                              </div>
                            </>
                          ) : (
                            <>
                              {/* Original grid/list layout */}
                              <div
                                className="relative bg-white dark:bg-[#1d1d1f] p-3 group-hover:opacity-90 transition-opacity flex items-center justify-center"
                                style={{ height: "280px" }}
                                onMouseEnter={() => handleProductMouseEnter(`product${product.id}`)}
                                onMouseLeave={() => handleProductMouseLeave(`product${product.id}`)}
                              >
                                <div className="absolute top-2 left-2 bg-[#003d82] text-white px-3 py-1 text-[9px] font-semibold z-10">
                                  ТОП ПРОДУКТ
                                </div>

                                <button
                                  className="absolute top-2 right-2 p-2 hover:bg-gray-100 dark:hover:bg-[#424245] rounded-full z-10 transition-colors"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                  }}
                                >
                                  <Heart size={16} className="text-gray-600 dark:text-gray-400" />
                                </button>

                                <div
                                  className="relative w-full flex items-center justify-center"
                                  style={{ height: "240px" }}
                                >
                                  <img
                                    src={getCurrentProductImage(product) || "/placeholder.svg"}
                                    alt={product.name}
                                    className="max-w-full max-h-full object-contain"
                                    style={{ height: "240px", width: "auto" }}
                                    onError={(e) => {
                                      const target = e.target as HTMLImageElement
                                      target.src = `/placeholder.svg?height=400&width=400`
                                    }}
                                  />
                                </div>

                                {/* Image Navigation Arrows */}
                                {product.images &&
                                  product.images.length > 1 &&
                                  hoveredProduct === `product${product.id}` && (
                                    <>
                                      <button
                                        onClick={(e) => {
                                          e.stopPropagation()
                                          handlePrevImage(product.id)
                                        }}
                                        className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-[#1d1d1f] rounded-full p-2 shadow-lg transition-all z-20"
                                        aria-label="Previous image"
                                      >
                                        <svg
                                          width="16"
                                          height="16"
                                          viewBox="0 0 24 24"
                                          fill="none"
                                          stroke="currentColor"
                                          strokeWidth="2"
                                        >
                                          <polyline points="15 18 9 12 15 6"></polyline>
                                        </svg>
                                      </button>
                                      <button
                                        onClick={(e) => {
                                          e.stopPropagation()
                                          handleNextImage(product.id)
                                        }}
                                        className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-[#1d1d1f] rounded-full p-2 shadow-lg transition-all z-20"
                                        aria-label="Next image"
                                      >
                                        <svg
                                          width="16"
                                          height="16"
                                          viewBox="0 0 24 24"
                                          fill="none"
                                          stroke="currentColor"
                                          strokeWidth="2"
                                        >
                                          <polyline points="9 18 15 12 9 6"></polyline>
                                        </svg>
                                      </button>
                                    </>
                                  )}
                              </div>

                              <div className="p-3 flex flex-col flex-grow space-y-0.5">
                                {/* Add to Cart Button / Quantity Selector */}
                                {(() => {
                                  const cartItem = state.items.find((item) => item.id === product.id)
                                  const quantity = cartItem?.quantity || 0
                                  const isExpanded = expandedQuantity.has(product.id)

                                  if (quantity === 0) {
                                    return (
                                      <button
                                        onClick={(e) => handleAddToCart(product, e)}
                                        className="bg-[#0053e2] hover:bg-[#0066c0] text-white rounded-full py-2 px-4 flex items-center justify-center gap-1.5 transition-colors mb-3 w-fit"
                                      >
                                        <Plus
                                          size={24}
                                          strokeWidth={2.5}
                                          className="text-white"
                                          style={{
                                            verticalAlign: "-0.25em",
                                          }}
                                        />
                                        <span className="text-sm font-semibold">Купи</span>
                                      </button>
                                    )
                                  } else if (isExpanded) {
                                    return (
                                      <div className="flex items-center bg-[#0053e2] rounded-full mb-3 w-fit overflow-hidden">
                                        <button
                                          onClick={(e) => handleDecrement(product, quantity, e)}
                                          className="hover:bg-[#0066c0] text-white p-2 transition-colors"
                                        >
                                          <svg
                                            width="20"
                                            height="20"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="white"
                                            strokeWidth="2.5"
                                          >
                                            <line x1="5" y1="12" x2="19" y2="12"></line>
                                          </svg>
                                        </button>
                                        <div className="px-4 text-white font-semibold min-w-[40px] text-center">
                                          {quantity}
                                        </div>
                                        <button
                                          onClick={(e) => handleIncrement(product, quantity, e)}
                                          className="hover:bg-[#0066c0] text-white p-2 rounded-full border-2 border-white transition-colors"
                                        >
                                          <Plus size={20} strokeWidth={2.5} className="text-white" />
                                        </button>
                                      </div>
                                    )
                                  } else {
                                    return (
                                      <button
                                        onClick={(e) => handleQuantityClick(product.id, e)}
                                        className="bg-[#0053e2] hover:bg-[#0066c0] text-white rounded-full w-12 h-12 flex items-center justify-center transition-colors mb-3"
                                      >
                                        <span className="text-lg font-semibold">{quantity}</span>
                                      </button>
                                    )
                                  }
                                })()}

                                <div className="flex items-baseline gap-2">
                                  <span className="text-base font-semibold text-green-700">
                                    Now {formatPrice(product.original_client_price * 1.2, product.currency)}
                                  </span>
                                </div>

                                <h3 className="text-xs text-[#1d1d1f] dark:text-white line-clamp-2 mt-1.5">
                                  {product.name}
                                </h3>

                                <div className="flex items-center gap-2 mt-1.5">
                                  <div className="flex items-center">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                      <span
                                        key={i}
                                        className={`text-xs ${i < Math.floor(4.5 + Math.random() * 0.5) ? "text-orange-400" : "text-gray-300"}`}
                                      >
                                        ★
                                      </span>
                                    ))}
                                  </div>
                                  <span className="text-[10px] text-[#007185]">
                                    ({Math.floor(1000 + Math.random() * 50000).toLocaleString()})
                                  </span>
                                </div>

                                <div className="flex items-center gap-2 mt-2">
                                  <div className="flex items-center gap-1">
                                    <div className="w-7 h-7 rounded-full bg-[#ffc107] flex items-center justify-center flex-shrink-0">
                                      <span className="text-[9px] font-bold">0%</span>
                                    </div>
                                    <span className="text-[8px] text-[#1d1d1f] dark:text-white leading-tight">
                                      лихва,
                                      <br />
                                      такси и
                                      <br />
                                      ГПР
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <div className="w-7 h-7 rounded-full bg-[#2196f3] flex items-center justify-center flex-shrink-0">
                                      <svg
                                        width="14"
                                        height="14"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="white"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                      >
                                        <rect x="1" y="3" width="15" height="13"></rect>
                                        <polygon points="16 8 20 8 23 11 23 16 16 16 8"></polygon>
                                        <circle cx="5.5" cy="18.5" r="2.5"></circle>
                                        <circle cx="18.5" cy="18.5" r="2.5"></circle>
                                      </svg>
                                    </div>
                                    <span className="text-[8px] text-[#1d1d1f] dark:text-white leading-tight">
                                      Безплатна
                                      <br />
                                      доставка
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Pagination */}
                  {!loading && !error && allProducts.length > 0 && (
                    <div
                      ref={paginationRef}
                      className="w-full flex justify-center items-center py-8 border-t border-[#d2d2d7] dark:border-[#424245]"
                    >
                      <div className="flex items-center gap-4">
                        <button
                          onClick={() => goToPage(currentPage - 1)}
                          disabled={currentPage === 1}
                          className="pagination-button"
                          aria-label="Previous page"
                        >
                          ‹
                        </button>
                        <div className="flex items-center">
                          <span className="text-[18px] font-medium px-3 py-1 rounded-md border border-[#d2d27] dark:border-[#424245] bg-white dark:bg-[#1d1d1f] text-[#1d1d1f] dark:text-white">
                            {currentPage}
                          </span>
                          <span className="text-[18px] mx-2 text-[#1d1d1f] dark:text-white">
                            of {calculatedTotalPages}
                          </span>
                        </div>
                        <button
                          onClick={() => goToPage(currentPage + 1)}
                          disabled={currentPage === calculatedTotalPages}
                          className="pagination-button"
                          aria-label="Next page"
                        >
                          ›
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Mobile Filter Modal */}
        <div
          className={`mobile-filter-modal ${showMobileFilter ? "" : "hidden"}`}
          style={{
            backgroundColor: "#ffffff",
          }}
        >
          <div className="mobile-filter-header">
            <button className="mobile-filter-reset" onClick={resetAllFilters}>
              Reset
            </button>
            <button className="mobile-filter-close" onClick={toggleMobileFilter}>
              <X size={24} />
            </button>
          </div>

          <div className="mobile-filter-done-container">
            <button className="mobile-filter-done-button" onClick={toggleMobileFilter}>
              Done
            </button>
          </div>

          <div className="mobile-filter-content">
            {isMainCategory() ? (
              <div className="mobile-filter-item-container">
                <div
                  className="mobile-filter-item"
                  onClick={() => toggleFilter("subcategories")}
                  style={{
                    backgroundColor: isFilterActive("subcategories") ? "#f5f5f7" : "#ffffff",
                  }}
                >
                  <span className="mobile-filter-item-title">Categories</span>
                  {isFilterActive("subcategories") ? (
                    <ChevronUp size={16} className="text-[#86868b]" />
                  ) : (
                    <ChevronDown size={16} className="text-[#86868b]" />
                  )}
                </div>
                {isFilterActive("subcategories") && (
                  <div className="mobile-filter-item-content">
                    <ul>
                      {categoryData.subcategories.map((subcategory) => (
                        <li
                          key={subcategory.id}
                          onClick={() => {
                            toggleMobileFilter()
                            router.push(
                              `/${categoryData.category.name.toLowerCase()}/${subcategory.name.toLowerCase()}`,
                            )
                          }}
                          style={{
                            backgroundColor: isFilterItemSelected("subcategories", subcategory.name)
                              ? "#f5f5f7"
                              : "#ffffff",
                            color: isFilterItemSelected("subcategories", subcategory.name) ? "#0071e3" : "#1d1d1f",
                          }}
                        >
                          {subcategory.name}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : (
              <>
                {/* Normal category filters - Manufacturers */}
                {filterData.manufacturers.length > 0 && (
                  <div className="mobile-filter-item-container">
                    <div
                      className="mobile-filter-item"
                      onClick={() => toggleFilter("manufacturers")}
                      style={{
                        backgroundColor: isFilterActive("manufacturers") ? "#f5f5f7" : "#ffffff",
                      }}
                    >
                      <span className="mobile-filter-item-title">Brand</span>
                      {isFilterActive("manufacturers") ? (
                        <ChevronUp size={16} className="text-[#86868b]" />
                      ) : (
                        <ChevronDown size={16} className="text-[#86868b]" />
                      )}
                    </div>
                    {isFilterActive("manufacturers") && (
                      <div className="mobile-filter-item-content">
                        <ul>
                          {filterData.manufacturers.map((manufacturer) => (
                            <li
                              key={manufacturer.id}
                              onClick={() => toggleFilterItem("manufacturers", manufacturer.name)}
                              style={{
                                backgroundColor: isFilterItemSelected("manufacturers", manufacturer.name)
                                  ? "#f5f5f7"
                                  : "#ffffff",
                                color: isFilterItemSelected("manufacturers", manufacturer.name) ? "#0071e3" : "#1d1d1f",
                              }}
                            >
                              {manufacturer.name}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}

                {/* Price filter for mobile */}
                <div className="mobile-filter-item-container">
                  <div
                    className="mobile-filter-item"
                    onClick={() => toggleFilter("priceRange")}
                    style={{
                      backgroundColor: isFilterActive("priceRange") ? "#f5f5f7" : "#ffffff",
                    }}
                  >
                    <span className="mobile-filter-item-title">Цена</span>
                    {isFilterActive("priceRange") ? (
                      <ChevronUp size={16} className="text-[#86868b]" />
                    ) : (
                      <ChevronDown size={16} className="text-[#86868b]" />
                    )}
                  </div>
                  {isFilterActive("priceRange") && (
                    <div className="mobile-filter-item-content px-4 py-6">
                      <Slider
                        value={priceRange}
                        onValueChange={(value) => setPriceRange(value as [number, number])}
                        min={minPrice}
                        max={maxPrice}
                        step={10}
                        className="mb-6"
                        minStepsBetweenThumbs={1}
                      />
                      <div className="flex justify-between items-center text-[15px]">
                        <span className="text-[#1d1d1f] font-medium">{priceRange[0].toFixed(2)} лв.</span>
                        <span className="text-[#1d1d1f] font-medium">{priceRange[1].toFixed(2)} лв.</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Parameter Filters */}
                {filterData.parameters.map((parameter) => (
                  <div key={parameter.id} className="mobile-filter-item-container">
                    <div
                      className="mobile-filter-item"
                      onClick={() => toggleFilter(`param_${parameter.id}`)}
                      style={{
                        backgroundColor: isFilterActive(`param_${parameter.id}`) ? "#f5f5f7" : "#ffffff",
                      }}
                    >
                      <span className="mobile-filter-item-title">{parameter.display_name || parameter.name}</span>
                      {isFilterActive(`param_${parameter.id}`) ? (
                        <ChevronUp size={16} className="text-[#86868b]" />
                      ) : (
                        <ChevronDown size={16} className="text-[#86868b]" />
                      )}
                    </div>
                    {isFilterActive(`param_${parameter.id}`) && (
                      <div className="mobile-filter-item-content">
                        <ul>
                          {parameter.options.map((option) => (
                            <li
                              key={option.id}
                              onClick={() => toggleFilterItem(`param_${parameter.id}`, option.value)}
                              style={{
                                backgroundColor: isFilterItemSelected(`param_${parameter.id}`, option.value)
                                  ? "#f5f5f7"
                                  : "#ffffff",
                                color: isFilterItemSelected(`param_${parameter.id}`, option.value)
                                  ? "#0071e3"
                                  : "#1d1d1f",
                              }}
                            >
                              {option.value}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </>
            )}
          </div>
        </div>
        {/* Footer */}
        <BulgareFooter />
      </main>
    </>
  )
}
