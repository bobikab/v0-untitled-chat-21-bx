"use client"

import { useEffect, useMemo, useState } from "react"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

type Props = {
  navWrapperId?: string
}

/**
 * Renders:
 * - An in-flow subheader bar near the top of the page.
 * - A fixed "popup" subheader that appears as soon as you scroll and overlays the Navigation to "hide" it.
 *
 * We do not modify the Navigation. The fixed bar uses a higher z-index than the nav wrapper to sit above it.
 */
export default function SharingStickySubheader({ navWrapperId }: Props) {
  const [showFixed, setShowFixed] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      // Show the floating bar as soon as the user scrolls a pixel
      setShowFixed(window.scrollY > 1)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Position directly below the country selector (if present). This ensures it's "more up" and overlays the Navigation.
  const fixedTop = useMemo(() => "var(--country-selector-height, 44px)", [])

  return (
    <>
      {/* In-flow bar (non-sticky) */}
      <div
        className="w-full bg-gradient-to-b from-[#c8f1ff] to-[#dff7ff] border-b border-[#1ea4c6]/50"
        role="region"
        aria-label="Family Sharing subheader"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-2 flex items-center justify-between">
          <p className="font-medium text-black">Family Sharing</p>
          <Link
            href="#get-started"
            className="inline-flex items-center gap-1 rounded-full bg-black px-3 py-1 text-xs font-semibold text-white hover:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black"
          >
            Get started <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Fixed popup that overlays the Navigation when scrolling */}
      <div
        aria-hidden={!showFixed}
        className={[
          "fixed left-0 right-0 z-50 transition-transform duration-200 ease-out",
          showFixed ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0 pointer-events-none",
        ].join(" ")}
        style={{ top: fixedTop }}
      >
        <div className="w-full bg-gradient-to-b from-[#c8f1ff] to-[#dff7ff] border-b border-[#1ea4c6]/50 shadow-[0_1px_0_rgba(0,0,0,0.04)]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-2 flex items-center justify-between">
            <p className="font-medium text-black">Family Sharing</p>
            <Link
              href="#get-started"
              className="inline-flex items-center gap-1 rounded-full bg-black px-3 py-1 text-xs font-semibold text-white hover:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black"
            >
              Get started <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
