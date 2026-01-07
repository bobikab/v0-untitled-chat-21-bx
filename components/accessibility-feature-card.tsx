import { cn } from "@/lib/utils"

interface AccessibilityFeatureCardProps {
  title: string
  description: string
  bgColor?: string
  textColor?: string
  className?: string
}

export default function AccessibilityFeatureCard({
  title,
  description,
  bgColor = "bg-white",
  textColor = "text-[#1d1d1f]",
  className = "",
}: AccessibilityFeatureCardProps) {
  return (
    <div className={cn("rounded-xl p-6 h-full flex flex-col justify-between", bgColor, textColor, className)}>
      <div>
        <h3 className="text-2xl font-semibold mb-2">{title}</h3>
        <p className="text-lg">{description}</p>
      </div>
    </div>
  )
}
