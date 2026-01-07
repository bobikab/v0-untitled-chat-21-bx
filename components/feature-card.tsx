import type { ReactNode } from "react"

interface FeatureCardProps {
  icon: ReactNode
  title: string
  description?: string
  subtitle?: string
  icon2?: ReactNode
  className?: string
}

export default function FeatureCard({ icon, title, description, subtitle, icon2, className = "" }: FeatureCardProps) {
  return (
    <div className={className}>
      <div className="mb-4">{icon}</div>
      <h3 className="text-3xl font-semibold mb-2">{title}</h3>
      {subtitle && <p className="text-[#86868b] text-lg">{subtitle}</p>}
      {description && <p className="text-[#86868b] text-lg mt-2">{description}</p>}
      {icon2 && <div className="mt-4">{icon2}</div>}
    </div>
  )
}
