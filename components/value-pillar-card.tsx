import type React from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { ArrowRight } from "lucide-react"

interface ValuePillarCardProps {
  icon: React.ReactNode
  title: string
  description: string
  href: string
  className?: string
}

export function ValuePillarCard({ icon, title, description, href, className }: ValuePillarCardProps) {
  return (
    <div className={cn("bg-white dark:bg-[#1c1c1e] rounded-xl p-6 md:p-8 flex flex-col shadow-sm", className)}>
      <div className="mb-4 text-black dark:text-white">{icon}</div>
      <h3 className="text-2xl font-semibold mb-2 text-black dark:text-white">{title}</h3>
      <p className="text-gray-700 dark:text-gray-300 text-base flex-grow">{description}</p>
      <Link href={href} className="text-[#0071e3] hover:underline font-semibold flex items-center mt-4">
        Научете повече
        <ArrowRight className="w-4 h-4 ml-1" />
      </Link>
    </div>
  )
}
