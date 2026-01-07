"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"

interface QuickLinksDropdownProps {
  searchQuery: string
  searchProducts: any[]
  loadingProducts: boolean
  onClose: () => void
}

export function QuickLinksDropdown({ searchQuery, searchProducts, loadingProducts, onClose }: QuickLinksDropdownProps) {
  const containerVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3,
        ease: [0.33, 1, 0.68, 1],
        staggerChildren: 0.05,
      },
    },
    exit: {
      opacity: 0,
      y: -10,
      transition: {
        duration: 0.2,
        ease: [0.32, 0, 0.67, 0],
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.2,
        ease: "easeOut",
      },
    },
  }

  if (searchQuery.length === 0) {
    return null
  }

  return (
    <motion.div
      className="fixed left-0 right-0 z-40 hidden md:block"
      style={{
        top: "44px",
      }}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <div className="max-w-2xl mx-auto px-4">
        <div className="bg-white dark:bg-[#1d1d1f] rounded-b-2xl shadow-lg overflow-hidden">
          <div className="px-4 py-4">
            <h3
              className="mb-3 uppercase"
              style={{
                fontSize: "12px",
                lineHeight: "1.33337",
                letterSpacing: "-0.01em",
                fontFamily:
                  '"SF Pro Text", "Myriad Set Pro", "SF Pro Icons", "Helvetica Neue", "Helvetica", "Arial", sans-serif',
                color: "#6e6e73",
              }}
            >
              Резултати от търсенето
            </h3>
            {loadingProducts ? (
              <div className="flex items-center justify-center py-8">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-[#0071e3]"></div>
              </div>
            ) : searchProducts.length > 0 ? (
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {searchProducts.map((product) => {
                  const price = product.original_client_price * 1.2
                  const imageUrl =
                    product.image_urls && product.image_urls.length > 0
                      ? product.image_urls[0]
                      : "/placeholder.svg?height=60&width=60"

                  const categoryPath = product.category_name ? `/${encodeURIComponent(product.category_name)}` : "/all"

                  return (
                    <Link
                      key={product.id}
                      href={`${categoryPath}?search=${encodeURIComponent(searchQuery)}`}
                      className="flex items-center gap-3 p-2 rounded-lg hover:bg-[#f5f5f7] dark:hover:bg-[#424245] transition-colors"
                      onClick={() => onClose()}
                    >
                      <div className="flex-shrink-0 w-12 h-12 bg-[#f5f5f7] dark:bg-[#2c2c2e] rounded-lg overflow-hidden flex items-center justify-center">
                        <Image
                          src={imageUrl || "/placeholder.svg"}
                          alt={product.name}
                          width={48}
                          height={48}
                          className="object-contain"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-[13px] font-medium text-[#1d1d1f] dark:text-white line-clamp-2">
                          {product.name}
                        </h3>
                        <p className="text-[12px] text-[#86868b] mt-0.5">{price.toFixed(2)} лв.</p>
                      </div>
                      <svg
                        className="w-4 h-4 text-[#86868b] flex-shrink-0"
                        viewBox="0 0 16 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M6 3L11 8L6 13"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </Link>
                  )
                })}
              </div>
            ) : (
              <div className="text-[#86868b] text-sm py-4">Няма намерени продукти.</div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
