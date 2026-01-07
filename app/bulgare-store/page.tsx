"use client"

import { useEffect, useRef, useState } from "react"
import Navigation from "@/components/navigation"
import BulgareFooter from "@/components/apple-footer"
import CountrySelector from "@/components/country-selector"
import { Button } from "@/components/ui/button"
import { Store } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

const appPlaceholders = [
  // Row 1 (less items, more centered)
  { size: "w-16 h-16", color: "bg-sky-500", margin: "mx-1 mb-2" },
  { size: "w-20 h-20", color: "bg-red-500", margin: "mx-1 mb-2" },
  { size: "w-16 h-16", color: "bg-green-500", margin: "mx-1 mb-2" },
  { size: "w-14 h-14", color: "bg-yellow-500", margin: "mx-1 mb-2" },
  { size: "w-16 h-16", color: "bg-purple-500", margin: "mx-1 mb-2" },
  { size: "w-12 h-12", color: "bg-pink-500", margin: "mx-1 mb-2" },
  { size: "w-20 h-20", color: "bg-indigo-500", margin: "mx-1 mb-2" },
  { size: "w-16 h-16", color: "bg-teal-500", margin: "mx-1 mb-2" },

  // Row 2
  { size: "w-12 h-12", color: "bg-orange-400", margin: "mx-1 mb-2" },
  { size: "w-14 h-14", color: "bg-lime-400", margin: "mx-1 mb-2" },
  { size: "w-16 h-16", color: "bg-emerald-400", margin: "mx-1 mb-2" },
  { size: "w-12 h-12", color: "bg-cyan-400", margin: "mx-1 mb-2" },
  { size: "w-20 h-20", color: "bg-violet-400", margin: "mx-1 mb-2" },
  { size: "w-14 h-14", color: "bg-fuchsia-400", margin: "mx-1 mb-2" },
  { size: "w-16 h-16", color: "bg-rose-400", margin: "mx-1 mb-2" },
  { size: "w-12 h-12", color: "bg-amber-400", margin: "mx-1 mb-2" },
  { size: "w-14 h-14", color: "bg-blue-400", margin: "mx-1 mb-2" },
  { size: "w-16 h-16", color: "bg-red-400", margin: "mx-1 mb-2" },

  // Row 3
  { size: "w-16 h-16", color: "bg-green-600", margin: "mx-1 mb-2" },
  { size: "w-12 h-12", color: "bg-yellow-600", margin: "mx-1 mb-2" },
  { size: "w-14 h-14", color: "bg-purple-600", margin: "mx-1 mb-2" },
  { size: "w-20 h-20", color: "bg-pink-600", margin: "mx-1 mb-2" },
  { size: "w-16 h-16", color: "bg-indigo-600", margin: "mx-1 mb-2" },
  { size: "w-12 h-12", color: "bg-teal-600", margin: "mx-1 mb-2" },
  { size: "w-14 h-14", color: "bg-sky-600", margin: "mx-1 mb-2" },
  { size: "w-16 h-16", color: "bg-red-600", margin: "mx-1 mb-2" },
  { size: "w-12 h-12", color: "bg-green-600", margin: "mx-1 mb-2" },
  { size: "w-14 h-14", color: "bg-yellow-600", margin: "mx-1 mb-2" },
  { size: "w-16 h-16", color: "bg-purple-600", margin: "mx-1 mb-2" },
  { size: "w-12 h-12", color: "bg-pink-600", margin: "mx-1 mb-2" },
]

const getTransform = (index: number, totalItems: number) => {
  const midpoint = totalItems / 2
  const distanceFromMidpoint = Math.abs(index - midpoint)
  const translateY = Math.pow(distanceFromMidpoint, 1.8) * -1.5
  const translateX = (Math.random() - 0.5) * 10
  return `translateY(${translateY}px) translateX(${translateX}px)`
}

export default function BulgareStorePage() {
  const pageRef = useRef<HTMLDivElement>(null)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const elementsToModify: { el: HTMLElement; originalOverflowX: string }[] = []
    const body = document.body
    const html = document.documentElement

    const fixStickyPositioning = () => {
      const checkAndFix = (el: HTMLElement) => {
        if (getComputedStyle(el).overflowX === "hidden") {
          elementsToModify.push({ el, originalOverflowX: el.style.overflowX })
          el.style.overflowX = "clip"
        }
      }

      checkAndFix(html)
      checkAndFix(body)

      let parent = pageRef.current?.parentElement
      while (parent && parent !== body) {
        checkAndFix(parent)
        parent = parent.parentElement
      }
    }

    const originalPaddingTop = body.style.paddingTop
    body.style.paddingTop = "0"

    const timer = setTimeout(fixStickyPositioning, 0)

    return () => {
      clearTimeout(timer)
      body.style.paddingTop = originalPaddingTop
      elementsToModify.forEach(({ el, originalOverflowX }) => {
        el.style.overflowX = originalOverflowX
      })
    }
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  return (
    <div ref={pageRef} className="min-h-screen flex flex-col">
      <div className="bg-[#454545]">
        <CountrySelector darkMode={true} sticky={false} />
        <Navigation forceBlack={true} customBgColor="#454545" sticky={false} />
      </div>

      <header
        className={cn(
          "text-neutral-300 py-2.5 sticky top-0 z-40 w-full transition-all duration-300",
          isScrolled ? "bg-[#454545]/95 backdrop-blur-[2px]" : "bg-[#454545]",
        )}
      >
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between h-9">
          <h2 className="text-xl font-semibold text-white">Bulgare Store</h2>
          <nav className="flex items-center space-x-6 text-xs">
            <Link href="#" className="hover:text-white">
              About the Bulgare Store
            </Link>
            <Link href="#" className="hover:text-white">
              Developing for the Bulgare Store
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-grow bg-white">
        <section className="py-12 md:py-20 text-center bg-neutral-50 overflow-hidden">
          <div className="container mx-auto px-4 md:px-6">
            <div className="relative mb-12 h-64 md:h-80 flex flex-wrap justify-center items-start gap-1">
              {appPlaceholders.map((app, index) => (
                <div
                  key={index}
                  className={`${app.size} ${app.color} ${app.margin} rounded-2xl md:rounded-3xl shadow-md transition-transform duration-300 ease-out hover:scale-110`}
                  style={{ transform: getTransform(index, appPlaceholders.length) }}
                />
              ))}
            </div>

            <div
              className="flex flex-col items-center justify-center mb-8 relative z-10"
              style={{ marginTop: "-50px" }}
            >
              <div className="bg-blue-500 p-5 rounded-3xl shadow-lg mb-3 inline-block">
                <Store className="h-12 w-12 md:h-16 md:w-16 text-white" />
              </div>
              <h1 className="text-xl md:text-2xl font-semibold text-neutral-800 mb-6">Bulgare Store</h1>
            </div>

            <h2 className="text-4xl md:text-6xl font-bold text-neutral-900 mb-4 leading-tight">
              The apps you love.
              <br />
              From a place you can trust.
            </h2>
            <p className="text-lg md:text-xl text-neutral-600 max-w-2xl mx-auto mb-8">
              For over a decade, the Bulgare Store has proved to be a safe and trusted place to discover and download
              apps. But the Bulgare Store is more than just a storefront — it’s an innovative destination focused on
              bringing you amazing experiences.
            </p>
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white text-base px-6 py-3">
              Learn more about the Bulgare Store
            </Button>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              {/* Left side - Blue gradient with stats */}
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-3xl p-12 md:p-16 flex items-center justify-center min-h-[400px]">
                <h3 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
                  Over 40K
                  <br />
                  stories and
                  <br />
                  counting.
                </h3>
              </div>

              {/* Right side - Curated content */}
              <div className="flex flex-col items-start">
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-900 mb-8 leading-tight">
                  Curated by
                  <br />
                  experts.
                  <br />
                  Handpicked
                  <br />
                  for you.
                </h3>
                <div className="w-full max-w-md">
                  <div className="relative">
                    {/* iPhone mockup */}
                    <div className="bg-neutral-900 rounded-[3rem] p-3 shadow-2xl">
                      <div className="bg-white rounded-[2.5rem] overflow-hidden">
                        {/* Status bar */}
                        <div className="bg-white px-6 pt-2 pb-1 flex justify-between items-center text-xs">
                          <span className="font-semibold">9:41</span>
                          <div className="flex gap-1">
                            <div className="w-4 h-3 bg-neutral-900 rounded-sm" />
                            <div className="w-4 h-3 bg-neutral-900 rounded-sm" />
                            <div className="w-6 h-3 bg-neutral-900 rounded-sm" />
                          </div>
                        </div>

                        {/* Content */}
                        <div className="p-4">
                          <h4 className="text-xl font-bold mb-4">More Stories For You</h4>
                          <div className="bg-gradient-to-br from-blue-900 to-blue-950 rounded-2xl p-6 relative overflow-hidden">
                            <div className="absolute top-3 left-3 bg-white/20 backdrop-blur-sm px-2 py-1 rounded text-xs text-white font-semibold">
                              EDITORS&apos; CHOICE
                            </div>
                            <div className="mt-8 mb-4">
                              <div className="w-20 h-20 bg-yellow-400 rounded-full mx-auto flex items-center justify-center">
                                <div className="w-12 h-12 bg-blue-600 rounded" />
                              </div>
                            </div>
                            <h5 className="text-white font-bold text-lg text-center">
                              A More Elegant
                              <br />
                              Text Editor
                            </h5>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-neutral-50">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-neutral-900 text-center mb-16">
              Designed for discovery.
            </h2>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Left side - Description */}
              <div className="flex items-center justify-center md:justify-end">
                <div className="max-w-md">
                  <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-900 leading-tight">
                    Stories and
                    <br />
                    collections that
                    <br />
                    inform, help,
                    <br />
                    and inspire.
                    <br />
                    <span className="text-neutral-600">Updated daily.</span>
                  </h3>
                </div>
              </div>

              {/* Right side - Tablet mockup */}
              <div className="flex justify-center md:justify-start">
                <div className="relative max-w-2xl">
                  {/* iPad mockup */}
                  <div className="bg-neutral-900 rounded-[2.5rem] p-4 shadow-2xl">
                    <div className="bg-white rounded-[2rem] overflow-hidden">
                      {/* Status bar */}
                      <div className="bg-white px-8 pt-3 pb-2 flex justify-between items-center text-xs border-b">
                        <span className="font-semibold">9:41 AM Tue Sep 15</span>
                      </div>

                      {/* Content */}
                      <div className="p-6">
                        <div className="mb-4">
                          <p className="text-xs text-neutral-500 uppercase tracking-wide mb-1">TUESDAY, SEPTEMBER 15</p>
                          <h4 className="text-3xl font-bold">Today</h4>
                        </div>

                        {/* Story cards grid */}
                        <div className="grid grid-cols-3 gap-4 mb-4">
                          <div className="bg-gradient-to-br from-amber-100 to-amber-200 rounded-xl aspect-square p-4 flex flex-col justify-between">
                            <div className="text-xs font-semibold">FROM DEVELOPER</div>
                            <div>
                              <h5 className="font-bold text-sm mb-1">Sister Act</h5>
                              <p className="text-xs text-neutral-700 line-clamp-2">
                                How the Kang family made coffee...
                              </p>
                            </div>
                          </div>
                          <div className="bg-gradient-to-br from-blue-900 to-purple-900 rounded-xl aspect-square p-4 flex flex-col justify-between">
                            <div className="text-xs font-semibold text-white">GAME</div>
                            <div>
                              <h5 className="font-bold text-sm text-white mb-1">
                                GAME
                                <br />
                                OF THE
                                <br />
                                DAY
                              </h5>
                            </div>
                          </div>
                          <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl aspect-square p-4 flex flex-col justify-between">
                            <div className="text-xs font-semibold text-white">APP</div>
                            <div>
                              <h5 className="font-bold text-sm text-white">
                                APP
                                <br />
                                OF THE
                                <br />
                                DAY
                              </h5>
                            </div>
                          </div>
                        </div>

                        {/* Bottom section */}
                        <div className="space-y-3">
                          <div className="bg-gradient-to-r from-pink-100 to-pink-200 rounded-xl p-4">
                            <p className="text-xs text-neutral-600 uppercase tracking-wide mb-1">GET STARTED</p>
                            <h5 className="font-bold">5 Tips for Flow by MolesKine</h5>
                          </div>
                          <div className="grid grid-cols-2 gap-3">
                            <div className="bg-gradient-to-br from-blue-400 to-red-400 rounded-xl aspect-video" />
                            <div className="bg-neutral-900 rounded-xl aspect-video p-3 flex items-end">
                              <p className="text-white text-xs font-semibold">A Light in the Dark</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <h3 className="text-3xl font-semibold mb-4">More to Explore</h3>
            <p className="text-neutral-600">Discover curated collections, original stories, and more.</p>
          </div>
        </section>
      </main>
      <BulgareFooter />
    </div>
  )
}
