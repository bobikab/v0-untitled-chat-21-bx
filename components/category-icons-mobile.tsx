"use client"

import Link from "next/link"
import { Award, Tag, Book, Sparkles, CreditCard } from "lucide-react"
import { useState } from "react"

const mobileCategories = [
  {
    name: "Топ предложения",
    icon: Award,
    href: "/all",
    isHighlighted: true,
  },
  {
    name: "0% лихва",
    icon: Tag,
    href: "/all",
    isHighlighted: false,
  },
  {
    name: "Брошура",
    icon: Book,
    href: "/all",
    isHighlighted: false,
  },
  {
    name: "Сезонни",
    icon: Sparkles,
    href: "/all",
    isHighlighted: false,
  },
  {
    name: "Лоялни клиенти",
    icon: CreditCard,
    href: "/all",
    isHighlighted: false,
  },
]

export default function CategoryIconsMobile() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section className="w-full py-6 lg:hidden" style={{ backgroundColor: "#eaebee" }}>
      <div className="w-full">
        <div className="flex gap-3 justify-between items-start overflow-x-auto scrollbar-hide px-4">
          {mobileCategories.map((category, index) => {
            const IconComponent = category.icon
            return (
              <Link
                key={`${category.name}-${index}`}
                href={category.href}
                className="flex flex-col items-center gap-2 flex-shrink-0 relative"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {hoveredIndex === index && (
                  <div
                    className="absolute left-1/2 -translate-x-1/2 px-3 py-2 rounded-lg text-white text-xs font-medium whitespace-nowrap pointer-events-none z-50"
                    style={{
                      backgroundColor: "#e60200",
                      top: "-40px",
                    }}
                  >
                    {category.name}
                  </div>
                )}
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center transition-all duration-200"
                  style={{
                    background: category.isHighlighted
                      ? "#e60200"
                      : "linear-gradient(135deg, #dfe1e3 0%, #ffffff 100%)",
                    border: hoveredIndex === index ? "2px solid #e60200" : "2px solid transparent",
                    boxShadow: "0 2px 8px rgba(255, 255, 255, 0.8), 0 1px 3px rgba(0, 0, 0, 0.1)",
                  }}
                >
                  <IconComponent
                    className="w-6 h-6"
                    style={{
                      color: category.isHighlighted ? "#ffffff" : "#6b7280",
                      strokeWidth: 2,
                    }}
                  />
                </div>
                <span
                  className="text-xs text-center font-medium max-w-[80px]"
                  style={{
                    color: "#1f2937",
                    lineHeight: "1.2",
                  }}
                >
                  {category.name}
                </span>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
