"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, Menu } from "lucide-react"

const slides = [
  {
    id: 1,
    title: "Oracle Inventory Management Cloud Overview",
    description:
      "Intelligent inventory management is crucial to the success of your company. Oracle Inventory Management is a complete, modern materials management solution that helps you effectively manage the flow of goods across your business organizations.",
    additionalInfo:
      "Oracle Inventory Management is a broad suite of products that includes Inventory, Cost Management, Financial Orchestration, and Supply Chain Orchestration.",
    diagram: "/oracle-inventory-management-diagram.jpg",
    diagramAlt: "Oracle Inventory Management process flow diagram",
  },
  {
    id: 2,
    title: "Supply Chain Planning Overview",
    description:
      "Get better planning results, faster. Plan demand, supply, order fulfillment, and production intelligently across your supply chain, collaborating end-to-end to increase service, reduce disruptions, and minimize costs.",
    diagram: "/oracle-supply-chain-planning-dashboard-interface.jpg",
    diagramAlt: "Supply Chain Planning dashboard interface",
  },
  // Add more slides as needed
]

export default function SystemOverviewPage() {
  const [showIntro, setShowIntro] = useState(true)
  const [currentSlide, setCurrentSlide] = useState(0)
  const [fadeIn, setFadeIn] = useState(false)

  useEffect(() => {
    // Show intro animation for 3 seconds
    const introTimer = setTimeout(() => {
      setShowIntro(false)
      // Trigger fade-in after intro
      setTimeout(() => setFadeIn(true), 100)
    }, 3000)

    return () => clearTimeout(introTimer)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  if (showIntro) {
    return (
      <div className="fixed inset-0 bg-black flex items-center justify-center z-50">
        <div className="animate-fade-in-scale">
          <Image
            src="/images/design-mode/next-logo.png"
            alt="NeXT Logo"
            width={400}
            height={400}
            className="w-64 h-64 md:w-96 md:h-96 object-contain animate-pulse-slow"
            priority
          />
        </div>
      </div>
    )
  }

  const slide = slides[currentSlide]

  return (
    <div
      className={`min-h-screen bg-[#f5f5f7] transition-opacity duration-1000 ${fadeIn ? "opacity-100" : "opacity-0"}`}
    >
      <header className="bg-[#2d2d2d] text-white px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Image
            src="/images/design-mode/next-logo.png"
            alt="NeXT Logo"
            width={40}
            height={40}
            className="w-10 h-10 object-contain"
          />
          <button className="p-1 hover:bg-white/10 rounded transition-colors" aria-label="Menu">
            <Menu size={24} />
          </button>
          <span className="text-sm font-medium">
            Supply Chain Management - Oracle Inventory Management Cloud Overview
          </span>
        </div>
        <button className="bg-[#F5C563] text-black px-6 py-2 rounded font-medium hover:bg-[#f0b84a] transition-colors">
          Request a Live Demo
        </button>
      </header>

      <div className="flex h-[calc(100vh-64px)]">
        {/* Left Sidebar */}
        <aside className="w-80 bg-gradient-to-b from-[#8B4513] to-[#654321] text-white p-8 flex flex-col justify-between overflow-y-auto">
          <div>
            <h1 className="text-3xl font-semibold mb-4 leading-tight">{slide.title}</h1>
            <div className="w-12 h-1 bg-[#F5A623] mb-6"></div>

            <p className="text-base leading-relaxed mb-6">{slide.description}</p>

            {slide.additionalInfo && (
              <p className="text-base leading-relaxed">
                <span className="font-semibold">Oracle Inventory Management</span>{" "}
                {slide.additionalInfo.replace("Oracle Inventory Management ", "")}
              </p>
            )}
          </div>

          {/* Slide Navigation Controls */}
          <div className="mt-8">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium">
                {currentSlide + 1} of {slides.length}
              </span>
              <div className="flex gap-2">
                <button
                  onClick={prevSlide}
                  disabled={currentSlide === 0}
                  className="w-10 h-10 border border-white/30 rounded flex items-center justify-center hover:bg-white/10 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                  aria-label="Previous slide"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={nextSlide}
                  disabled={currentSlide === slides.length - 1}
                  className="w-10 h-10 border border-white/30 rounded flex items-center justify-center hover:bg-white/10 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                  aria-label="Next slide"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-white transition-all duration-300"
                style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
              ></div>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 bg-[#f5f5f7] p-8 flex items-center justify-center overflow-hidden">
          <div className="w-full h-full max-w-6xl mx-auto flex items-center justify-center">
            <div className="relative w-full h-full">
              <Image
                src={slide.diagram || "/placeholder.svg"}
                alt={slide.diagramAlt}
                fill
                className="object-contain transition-opacity duration-500"
                priority
              />
            </div>
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className="bg-[#1d1d1f] text-white py-4 px-8 flex items-center justify-between text-sm">
        <div className="flex items-center gap-6">
          <span>© 2020 Oracle</span>
          <a href="#" className="hover:underline">
            Terms of Use and Privacy
          </a>
          <a href="#" className="hover:underline">
            Преводи на „Бисквитки"
          </a>
          <a href="#" className="hover:underline">
            Ad Choices
          </a>
        </div>
        <div className="flex gap-4">
          <a href="#" aria-label="Facebook" className="hover:opacity-70 transition-opacity">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
          </a>
          <a href="#" aria-label="Twitter" className="hover:opacity-70 transition-opacity">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
            </svg>
          </a>
          <a href="#" aria-label="LinkedIn" className="hover:opacity-70 transition-opacity">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
          </a>
          <a href="#" aria-label="YouTube" className="hover:opacity-70 transition-opacity">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
          </a>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fade-in-scale {
          0% {
            opacity: 0;
            transform: scale(0.8);
          }
          50% {
            opacity: 1;
            transform: scale(1.05);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes pulse-slow {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0.7;
          }
        }

        .animate-fade-in-scale {
          animation: fade-in-scale 2s ease-out;
        }

        .animate-pulse-slow {
          animation: pulse-slow 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}
