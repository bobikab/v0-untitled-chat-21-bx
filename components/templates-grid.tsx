"use client"

import type React from "react"
import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const categoryTabs = [
  "All Categories",
  "Architecture & Design",
  "Arts & Entertainment",
  "Blog & Editorial",
  "Community & Nonprofit",
  "Documentation",
  "Education",
]

const templates = [
  {
    id: 1,
    name: "Jaeger",
    price: "$29 USD",
    author: "Kitpro Studio",
    authorLogo: "/placeholder.svg?height=32&width=32",
    image: "/modern-minimalist-website.png",
  },
  {
    id: 2,
    name: "Finture",
    price: "$129 USD",
    author: "Joyflo",
    authorLogo: "/placeholder.svg?height=32&width=32",
    image: "/green-finance-website-template.jpg",
  },
  {
    id: 3,
    name: "Michael",
    price: "$99 USD",
    author: "Quix Studio",
    authorLogo: "/placeholder.svg?height=32&width=32",
    image: "/portfolio-website-design.png",
  },
  {
    id: 4,
    name: "Voxyn",
    price: "$129 USD",
    author: "Aartic",
    authorLogo: "/placeholder.svg?height=32&width=32",
    image: "/bold-typography-website.png",
  },
  {
    id: 5,
    name: "Startup Pro",
    price: "$79 USD",
    author: "Tech Studio",
    authorLogo: "/placeholder.svg?height=32&width=32",
    image: "/dark-tech-startup-website.jpg",
  },
  {
    id: 6,
    name: "Clarity",
    price: "$149 USD",
    author: "Design Co",
    authorLogo: "/placeholder.svg?height=32&width=32",
    image: "/clean-business-website.jpg",
  },
  {
    id: 7,
    name: "Zenith",
    price: "$89 USD",
    author: "Modern Labs",
    authorLogo: "/placeholder.svg?height=32&width=32",
    image: "/japanese-restaurant-website.jpg",
  },
  {
    id: 8,
    name: "Lumoz",
    price: "$119 USD",
    author: "Creative Hub",
    authorLogo: "/placeholder.svg?height=32&width=32",
    image: "/colorful-creative-website.jpg",
  },
]

export default function TemplatesGrid() {
  const [activeTab, setActiveTab] = useState("All Categories")
  const [scrollPosition, setScrollPosition] = useState(0)

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    setScrollPosition(e.currentTarget.scrollLeft)
  }

  const canScrollLeft = scrollPosition > 0
  const canScrollRight = true // Simplified for demo

  return (
    <div className="space-y-6">
      {/* Category Tabs */}
      <div className="relative">
        <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-4" onScroll={handleScroll}>
          {categoryTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors flex-shrink-0",
                activeTab === tab ? "bg-[#0071e3] text-white" : "bg-[#f5f5f7] text-[#1d1d1f] hover:bg-[#e8e8ed]",
              )}
            >
              {tab}
            </button>
          ))}
          {canScrollRight && (
            <button className="flex-shrink-0 w-10 h-10 rounded-full bg-[#f5f5f7] flex items-center justify-center hover:bg-[#e8e8ed] transition-colors">
              <ChevronRight className="h-5 w-5 text-[#1d1d1f]" />
            </button>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-4 items-center">
        <Select defaultValue="style">
          <SelectTrigger className="w-[180px] bg-white border-[#d2d2d7] text-[#1d1d1f] h-11 rounded-lg">
            <SelectValue placeholder="Style" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="style">Style</SelectItem>
            <SelectItem value="modern">Modern</SelectItem>
            <SelectItem value="minimal">Minimal</SelectItem>
            <SelectItem value="bold">Bold</SelectItem>
          </SelectContent>
        </Select>

        <Select defaultValue="type">
          <SelectTrigger className="w-[180px] bg-white border-[#d2d2d7] text-[#1d1d1f] h-11 rounded-lg">
            <SelectValue placeholder="Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="type">Type</SelectItem>
            <SelectItem value="landing">Landing Page</SelectItem>
            <SelectItem value="portfolio">Portfolio</SelectItem>
            <SelectItem value="ecommerce">E-commerce</SelectItem>
          </SelectContent>
        </Select>

        <div className="flex-1" />

        <Select defaultValue="newest">
          <SelectTrigger className="w-[180px] bg-white border-[#d2d2d7] text-[#1d1d1f] h-11 rounded-lg">
            <SelectValue placeholder="Newest" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">Newest</SelectItem>
            <SelectItem value="popular">Most Popular</SelectItem>
            <SelectItem value="price-low">Price: Low to High</SelectItem>
            <SelectItem value="price-high">Price: High to Low</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
        {templates.map((template) => (
          <Link
            key={template.id}
            href={`/templates/${template.id === 1 ? "jaeger" : template.name.toLowerCase()}`}
            className="group cursor-pointer"
          >
            <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-[#f5f5f7] mb-3 shadow-sm hover:shadow-lg transition-all duration-300">
              <Image
                src={template.image || "/placeholder.svg"}
                alt={template.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-semibold text-[#1d1d1f] line-clamp-1">{template.name}</h3>
              <p className="text-xs text-[#6e6e73] line-clamp-1">{template.author}</p>
              <p className="text-sm font-semibold text-[#1d1d1f]">{template.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ")
}
