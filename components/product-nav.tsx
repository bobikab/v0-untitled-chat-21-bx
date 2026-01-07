"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { cn } from "@/lib/utils" // Ensure this is imported

interface ProductNavLink {
  name: string
  href: string
  active?: boolean
}

interface ProductNavProps {
  productName: string
  links: ProductNavLink[]
}

export default function ProductNav({ productName, links }: ProductNavProps) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [scrolled])

  return (
    <nav
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300 border-b border-gray-200", // Added border for subtle separation
        scrolled ? "bg-white/80 backdrop-blur-md" : "bg-white", // Changed to white background
      )}
    >
      <div className="mx-auto flex h-12 max-w-7xl items-center justify-between px-4">
        <div className="flex items-center">
          {/* Changed text color to black */}
          <Link
            href={`/product/${productName.toLowerCase().replace(/\s/g, "-")}`}
            className="text-lg font-medium text-black"
          >
            {productName}
          </Link>
        </div>

        <div className="hidden md:flex items-center space-x-8">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "text-sm",
                // Adjusted text colors for white background
                link.active
                  ? "text-black font-semibold"
                  : "text-gray-600 hover:text-black transition-colors duration-200",
              )}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <Link
          href={`/shop/buy-${productName.toLowerCase().replace(/\s/g, "-")}`}
          className="bg-[#0071e3] text-white rounded-full px-4 py-1 text-sm font-medium hover:bg-[#0077ed] transition-colors duration-200"
        >
          Buy
        </Link>
      </div>
    </nav>
  )
}
