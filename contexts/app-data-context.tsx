"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"
import type { FooterSectionData, FooterBottomContent } from "@/lib/types"

interface NavigationData {
  navItems: any[]
  dropdownData: { [key: string]: any }
}

interface AppDataContextType {
  footerData: FooterSectionData[]
  footerBottomContent: FooterBottomContent | undefined
  navigationData: NavigationData
  isLoading: boolean
  error: string | null
}

const AppDataContext = createContext<AppDataContextType | undefined>(undefined)

export function useAppData() {
  const context = useContext(AppDataContext)
  if (context === undefined) {
    throw new Error("useAppData must be used within an AppDataProvider")
  }
  return context
}

export function AppDataProvider({ children }: { children: React.ReactNode }) {
  const [footerData, setFooterData] = useState<FooterSectionData[]>([])
  const [footerBottomContent, setFooterBottomContent] = useState<FooterBottomContent | undefined>(undefined)
  const [navigationData, setNavigationData] = useState<NavigationData>({
    navItems: [],
    dropdownData: {},
  })
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchAppData = async () => {
      try {
        setIsLoading(true)

        // Fetch navigation and footer data in parallel
        const [navResponse, footerResponse] = await Promise.all([fetch("/api/navigation"), fetch("/api/footer")])

        if (!navResponse.ok || !footerResponse.ok) {
          throw new Error("Failed to fetch app data")
        }

        const [navData, footerDataResponse] = await Promise.all([navResponse.json(), footerResponse.json()])

        console.log("[v0] Footer data received:", footerDataResponse)

        setNavigationData(navData)
        setFooterData(footerDataResponse.sections || [])
        setFooterBottomContent(footerDataResponse.bottomContent)
      } catch (err) {
        console.error("Failed to fetch app data:", err)
        setError(err instanceof Error ? err.message : "Unknown error")

        // Set fallback data
        setNavigationData({
          navItems: [
            { name: "Store", href: "#", hasDropdown: true },
            { name: "Domains", href: "#", hasDropdown: true },
            { name: "Support", href: "#", hasDropdown: true },
          ],
          dropdownData: {
            Store: {
              main: { title: "Store", links: [{ name: "Shop", href: "/" }] },
            },
            Domains: {
              main: { title: "Domains", links: [{ name: "Get a Domain", href: "/" }] },
            },
            Support: {
              main: { title: "Support", links: [{ name: "Help Center", href: "/" }] },
            },
          },
        })
        setFooterData([])
        setFooterBottomContent(undefined)
      } finally {
        setIsLoading(false)
      }
    }

    fetchAppData()
  }, [])

  return (
    <AppDataContext.Provider value={{ footerData, footerBottomContent, navigationData, isLoading, error }}>
      {children}
    </AppDataContext.Provider>
  )
}
