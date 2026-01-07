import Image from "next/image"
import { PlusCircle } from "lucide-react"

interface ProductInnovationCardProps {
  imageSrc: string
  title: string
  description: string
  hasPlusIcon?: boolean
}

export default function ProductInnovationCard({
  imageSrc,
  title,
  description,
  hasPlusIcon = true,
}: ProductInnovationCardProps) {
  return (
    <div className="relative bg-gray-100 rounded-2xl p-6 h-full flex flex-col justify-between overflow-hidden group">
      <div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-700 text-sm mb-4">{description}</p>
      </div>
      <div className="relative w-full h-48 mt-4 rounded-xl overflow-hidden">
        <Image
          src={imageSrc || "/placeholder.svg"}
          alt={title}
          fill
          style={{ objectFit: "cover" }}
          className="transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      {hasPlusIcon && (
        <div className="absolute top-4 right-4 bg-gray-900/50 rounded-full p-2 group-hover:bg-green-600 transition-colors">
          <PlusCircle className="w-6 h-6 text-white" />
        </div>
      )}
    </div>
  )
}
