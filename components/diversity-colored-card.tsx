import type React from "react"
import Link from "next/link"
import { Plus } from "lucide-react"
import { cn } from "@/lib/utils"

interface DiversityColoredCardProps {
  title: string
  description?: string
  bgColor: string
  textColor?: string
  icon?: React.ReactNode
  linkHref?: string
  linkText?: string
  className?: string
  showPlusButton?: boolean
}

export function DiversityColoredCard({
  title,
  description,
  bgColor,
  textColor = "text-white",
  icon,
  linkHref,
  linkText,
  className,
  showPlusButton = false,
}: DiversityColoredCardProps) {
  return (
    <div className={cn("rounded-xl p-6 md:p-8 flex flex-col justify-between relative", bgColor, className)}>
      <div>
        {icon && <div className="mb-4">{icon}</div>}
        <h3 className={cn("text-2xl md:text-3xl font-semibold mb-2", textColor)}>{title}</h3>
        {description && <p className={cn("text-base md:text-lg", textColor)}>{description}</p>}
      </div>
      {linkHref && linkText && (
        <Link href={linkHref} className={cn("hover:underline mt-4 inline-block", textColor)}>
          {linkText}
        </Link>
      )}
      {showPlusButton && (
        <button className="absolute bottom-4 right-4 bg-white dark:bg-gray-800 rounded-full p-2 shadow-md text-black dark:text-white">
          <Plus className="w-5 h-5" />
        </button>
      )}
    </div>
  )
}
