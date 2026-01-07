"use client"

import Link from "next/link"

export function NextIntelligenceNav() {
  return (
    <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <h1 className="text-xl font-semibold text-gray-900">NeXT Intelligence</h1>
          <nav className="flex gap-8">
            <Link href="#overview" className="text-sm font-medium text-gray-900 border-b-2 border-gray-900 pb-1">
              Overview
            </Link>
            <Link href="#os" className="text-sm font-medium text-gray-600 hover:text-gray-900 pb-1">
              OS
            </Link>
          </nav>
        </div>
      </div>
    </div>
  )
}
