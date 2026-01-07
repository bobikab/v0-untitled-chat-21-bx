/*
 * Client component that uses cached footer data
 * --------------------------------------------------
 * Uses the AppDataContext to get footer data that was
 * fetched once at the app level, avoiding refetching
 * on every page load.
 */
"use client"

import { useAppData } from "@/contexts/app-data-context"
import AppleFooterClient from "./apple-footer-client"
import type { BulgareFooterProps } from "@/lib/types"

export default function BulgareFooter({ forceLight = false }: BulgareFooterProps) {
  const { footerData, footerBottomContent, isLoading } = useAppData()

  if (isLoading) {
    return (
      <footer className="bg-[#f5f5f7] dark:bg-[#1d1d1f] py-8">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="animate-pulse">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[...Array(4)].map((_, index) => (
                <div key={index} className="space-y-4">
                  <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-24"></div>
                  <div className="space-y-2">
                    {[...Array(5)].map((_, linkIndex) => (
                      <div key={linkIndex} className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </footer>
    )
  }

  return <AppleFooterClient footerSections={footerData} bottomContent={footerBottomContent} forceLight={forceLight} />
}
