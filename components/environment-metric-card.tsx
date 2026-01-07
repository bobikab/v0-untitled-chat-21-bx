import type { LucideIcon } from "lucide-react"

interface EnvironmentMetricCardProps {
  icon: LucideIcon
  title: string
  description: string
}

export default function EnvironmentMetricCard({ icon: Icon, title, description }: EnvironmentMetricCardProps) {
  return (
    <div className="bg-white rounded-2xl p-6 md:p-8 flex flex-col items-start text-left shadow-sm">
      <div className="mb-4 text-green-600">
        <Icon className="w-10 h-10" />
      </div>
      <h3 className="text-xl font-semibold mb-2 text-gray-900">{title}</h3>
      <p className="text-gray-700">{description}</p>
    </div>
  )
}
