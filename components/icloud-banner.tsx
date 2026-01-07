"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useEffect, useState } from "react"

interface ICloudBannerProps {
  text: Record<string, string>
}

export function ICloudBanner({ text }: ICloudBannerProps) {
  const [isSticky, setIsSticky] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      setIsSticky(scrollTop > 100)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
      {isSticky && <div className="h-[44px]" />}

      <div
        className={`w-full transition-all duration-200 ${
          isSticky ? "fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md" : "relative bg-white"
        }`}
      >
        <div className={`py-1 px-4 border-b ${isSticky ? "border-gray-200/30" : "border-gray-200"}`}>
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="flex items-center justify-between h-10">
              <div className="mr-4 md:mr-0 md:ml-32">
                <span className="text-black text-lg sm:text-xl font-semibold">
                  {text.sticky_title || "Уеб Дизайн+"}
                </span>
              </div>

              <div className="flex items-center">
                <Link href="/tell-us-business">
                  <Button className="bg-[#0a84ff] text-white hover:bg-[#0a84ff]/90 font-semibold px-2 py-0 sm:px-4 sm:py-1 rounded-full text-xs sm:text-sm h-6 sm:h-auto sm:-translate-x-32">
                    {text.sticky_button || "Започнете"}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-100 py-3 px-4 text-center">
        <div className="max-w-7xl mx-auto text-sm text-gray-700">
          {text.message || "Създайте уникални уеб решения за най-важните моменти на вашия бизнес с нашите услуги."}{" "}
          <Link href={text.link_href || "#"} className="text-[#0a84ff] hover:underline">
            {text.link_text || "Научете повече"} &gt;
          </Link>
        </div>
      </div>
    </>
  )
}
