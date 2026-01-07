"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { useTheme } from "@/components/theme-provider"

export default function HeroSection() {
  const glowRef = useRef<HTMLDivElement>(null)
  const [isLoaded, setIsLoaded] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 })
  const [isInView, setIsInView] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const { theme } = useTheme()

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!glowRef.current || !isInView) return

      const rect = glowRef.current.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top

      // Calculate position as percentage of container width/height
      const xPercent = Math.max(0, Math.min(100, (x / rect.width) * 100))
      const yPercent = Math.max(0, Math.min(100, (y / rect.height) * 100))

      // Use smooth animation for glow movement
      setMousePosition({ x: xPercent, y: yPercent })
    }

    // Check if element is in viewport
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsInView(entry.isIntersecting)
        })
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    document.addEventListener("mousemove", handleMouseMove)

    // Add a small delay before showing the content for a smoother experience
    const timer = setTimeout(() => {
      setIsLoaded(true)
    }, 300)

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
      clearTimeout(timer)
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [isInView])

  // Apply the mouse position with a smooth transition
  useEffect(() => {
    if (!glowRef.current || !isInView) return

    glowRef.current.style.setProperty("--mouse-x", `${mousePosition.x}%`)
    glowRef.current.style.setProperty("--mouse-y", `${mousePosition.y}%`)
  }, [mousePosition, isInView])

  return (
    <section
      ref={sectionRef}
      className="w-full bg-macbook-air dark:bg-black text-[#1d1d1f] dark:text-white flex flex-col items-center justify-center pt-10 pb-20 overflow-hidden"
    >
      <div
        className={`text-center max-w-4xl mx-auto px-6 transition-all duration-1000 ${
          isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        <h1 className="text-5xl md:text-6xl font-semibold mb-2 tracking-tight">iPhone 16 Pro</h1>
        <p className="text-2xl md:text-3xl font-normal mb-6 tracking-tight">Hello, Apple Intelligence.</p>

        <div className="flex items-center justify-center gap-5 mb-12">
          <Link
            href="/product/iphone-16"
            className="bg-[#0071e3] text-white rounded-full px-5 py-2.5 text-[17px] font-normal hover:bg-[#0077ed] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3]"
          >
            Learn more
          </Link>
          <Link
            href="/"
            className="text-[#0071e3] rounded-full px-5 py-2.5 text-[17px] font-normal hover:underline transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3]"
          >
            Buy
          </Link>
        </div>
      </div>

      <div
        ref={glowRef}
        className={`relative w-full max-w-4xl mx-auto transition-all duration-1000 ease-out ${
          isLoaded ? "opacity-100 scale-100" : "opacity-0 scale-95"
        }`}
        style={
          {
            "--mouse-x": "50%",
            "--mouse-y": "50%",
            transition: "transform 0.05s ease-out, opacity 1s ease-out",
          } as React.CSSProperties
        }
      >
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="pro-glow-text">PRO</div>
        </div>

        <div className="relative z-10 flex justify-center items-center py-8">
          <div className="w-full max-w-3xl transform transition-transform duration-700 hover:scale-[1.02]">
            <Image
              src="/placeholder.svg?height=600&width=1200"
              alt="iPhone 16 Pro with glowing PRO text"
              width={1200}
              height={600}
              className="w-full h-auto object-contain"
              priority
              onLoad={() => setIsLoaded(true)}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
