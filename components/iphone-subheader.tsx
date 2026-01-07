"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

type TabKey = "carrier-deals" | "why-buy" | "financing"

interface IphoneSubheaderProps {
  activeKey?: TabKey
  bg?: string
  popupOnScroll?: boolean
}

/**
 * iPhone secondary header.
 * - Renders an in-flow header that sits directly under Navigation (no gap)
 * - Also renders a fixed "popup" header that appears immediately when scrolling (scrollY > 1)
 *   and overlays Navigation to make it feel sticky.
 */
export default function IphoneSubheader({
  activeKey = "carrier-deals",
  bg = "#f5f5f7",
  popupOnScroll = true,
}: IphoneSubheaderProps) {
  const pathname = usePathname()
  const [showPopup, setShowPopup] = useState(false)
  const ticking = useRef(false)

  useEffect(() => {
    if (!popupOnScroll) return

    const onScroll = () => {
      if (!ticking.current) {
        window.requestAnimationFrame(() => {
          setShowPopup(window.scrollY > 1)
          ticking.current = false
        })
        ticking.current = true
      }
    }
    onScroll() // initialize
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [popupOnScroll])

  const tabs: { key: TabKey; label: string; href: string }[] = [
    { key: "carrier-deals", label: "iPhone Carrier Deals", href: "/getcash" },
    { key: "why-buy", label: "Why Buy from Apple", href: "/why-buy" },
    { key: "financing", label: "Financing", href: "/financing" },
  ]

  function isActive(key: TabKey, href: string) {
    return key === activeKey || (key === "carrier-deals" && pathname?.startsWith("/getcash"))
  }

  const HeaderInner = () => (
    <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6">
      <div className="flex h-12 items-center justify-between">
        <div className="text-[18px] font-semibold text-[#1d1d1f]">iPhone</div>
        <div className="flex items-center gap-6">
          {tabs.map((t) => {
            const active = isActive(t.key, t.href)
            return (
              <Link
                key={t.key}
                href={t.href}
                className={cn(
                  "relative text-[12px] text-[#1d1d1f] transition-colors hover:text-black",
                  active ? "font-medium" : "font-normal",
                )}
                aria-current={active ? "page" : undefined}
              >
                <span className="pb-3">{t.label}</span>
                <span
                  className={cn(
                    "absolute left-0 right-0 -bottom-[1px] h-[2px] bg-[#1d1d1f] transition-opacity",
                    active ? "opacity-100" : "opacity-0",
                  )}
                />
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )

  return (
    <>
      {/* In-flow header directly under Navigation (NO GAP) */}
      <div
        className="relative z-40 border-b"
        style={{ backgroundColor: bg, borderColor: "#e5e5ea" }}
        role="navigation"
        aria-label="Secondary product navigation"
      >
        <HeaderInner />
      </div>

      {/* Popup header: fixed and appears immediately on scroll. Overlays Navigation. */}
      {popupOnScroll && (
        <div
          aria-hidden={!showPopup}
          className={cn(
            "fixed left-0 right-0 top-0 z-50 border-b shadow-sm transition-transform duration-200",
            showPopup ? "translate-y-0" : "-translate-y-full",
          )}
          style={{ backgroundColor: bg, borderColor: "#e5e5ea" }}
        >
          <HeaderInner />
        </div>
      )}
    </>
  )
}
