import { cn } from "@/lib/utils"
import type { ReactNode } from "react"

interface AccessibilityResourceCardProps {
  icon: ReactNode
  title: string
  description: string
  className?: string
}

export default function AccessibilityResourceCard({
  icon,
  title,
  description,
  className = "",
}: AccessibilityResourceCardProps) {
  return (
    <div className={cn("bg-[#f5f5f7] dark:bg-[#1d1d1f] rounded-xl p-6 flex flex-col items-start text-left", className)}>
      <div className="mb-4 text-[#1d1d1f] dark:text-[#f5f5f7]">{icon}</div>
      <h3 className="text-2xl font-semibold mb-2 text-[#1d1d1f] dark:text-[#f5f5f7]">{title}</h3>
      <p className="text-lg text-[#86868b]">{description}</p>
    </div>
  )
}
