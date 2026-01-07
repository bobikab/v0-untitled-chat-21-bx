import Image from "next/image"
import { PlusCircle } from "lucide-react"

interface ComplianceCardProps {
  title: string
  subtitle?: string
  imageUrl: string
  imageAlt: string
}

export default function ComplianceCard({ title, subtitle, imageUrl, imageAlt }: ComplianceCardProps) {
  return (
    <div className="bg-[#f5f5f7] rounded-2xl overflow-hidden shadow-sm flex flex-col md:flex-row items-center justify-between p-6 md:p-8 lg:p-10 gap-6 md:gap-8">
      <div className="flex flex-col items-start text-left md:w-1/2">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">{title}</h2>
        {subtitle && <p className="text-lg md:text-xl text-gray-700 mb-6">{subtitle}</p>}
        <button className="flex items-center text-blue-600 hover:underline text-lg font-semibold">
          <PlusCircle className="w-6 h-6 mr-2" />
          Повече
        </button>
      </div>
      <div className="relative w-full md:w-1/2 h-64 md:h-80 rounded-xl overflow-hidden">
        <Image
          src={imageUrl || "/placeholder.svg"}
          alt={imageAlt}
          layout="fill"
          objectFit="cover"
          className="rounded-xl"
        />
      </div>
    </div>
  )
}
