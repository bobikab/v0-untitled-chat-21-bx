import type React from "react"
import { Plus } from "lucide-react"

interface PrivacyProtectionCardProps {
  icon: React.ReactNode
  title: string
  description: string
}

export default function PrivacyProtectionCard({ icon, title, description }: PrivacyProtectionCardProps) {
  return (
    <div className="flex-shrink-0 w-[300px] md:w-[350px] lg:w-[400px] bg-[#1c1c1e] rounded-2xl p-6 flex flex-col justify-between h-[350px] relative">
      <div>
        <div className="text-blue-500 mb-4">{icon}</div>
        <h3 className="text-2xl font-bold mb-2 leading-tight">{title}</h3>
        <p className="text-gray-400 text-base">{description}</p>
      </div>
      <button className="absolute bottom-6 right-6 bg-gray-700/50 hover:bg-gray-600/70 rounded-full p-3 transition-colors">
        <Plus className="w-6 h-6" />
      </button>
    </div>
  )
}
