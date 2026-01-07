"use client"

import Image from "next/image"
import Link from "next/link"
import { ChevronRight, Home } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Template {
  id: string
  name: string
  subtitle: string
  price: string
  author: string
  authorLogo: string
  category: string[]
  heroImage: string
}

export default function TemplateDetailHero({ template }: { template: Template }) {
  return (
    <div className="border-b border-[#d2d2d7]">
      <div className="max-w-[1400px] mx-auto px-6 py-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm mb-6">
          <Link href="/" className="text-[#0071e3] hover:underline flex items-center gap-1">
            <Home className="h-4 w-4" />
          </Link>
          <ChevronRight className="h-4 w-4 text-[#86868b]" />
          <Link href="/templates" className="text-[#0071e3] hover:underline">
            Templates
          </Link>
          <ChevronRight className="h-4 w-4 text-[#86868b]" />
          {template.category.map((cat, index) => (
            <span key={cat} className="flex items-center gap-2">
              <span className="text-[#0071e3] hover:underline cursor-pointer">{cat}</span>
              {index < template.category.length - 1 && <span className="text-[#86868b]">,</span>}
            </span>
          ))}
        </nav>

        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-2">
              {template.name} - {template.subtitle}
            </h1>
            <div className="flex items-center gap-2 text-[#6e6e73]">
              <Image
                src={template.authorLogo || "/placeholder.svg"}
                alt={template.author}
                width={20}
                height={20}
                className="rounded-full"
              />
              <span className="text-sm">{template.author}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              className="h-11 px-6 rounded-full border-[#d2d2d7] text-[#1d1d1f] hover:bg-[#f5f5f7] font-medium bg-transparent"
            >
              Preview in browser
            </Button>
            <Button
              variant="outline"
              className="h-11 px-6 rounded-full border-[#d2d2d7] text-[#1d1d1f] hover:bg-[#f5f5f7] font-medium bg-transparent"
            >
              Preview in Webflow
            </Button>
            <Button className="h-11 px-6 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white font-medium">
              Buy {template.price}
            </Button>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden bg-[#f5f5f7] shadow-lg">
          <Image
            src={template.heroImage || "/placeholder.svg"}
            alt={template.name}
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>
    </div>
  )
}
