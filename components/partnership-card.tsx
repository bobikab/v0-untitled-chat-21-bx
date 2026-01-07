import Image from "next/image"
import { PlusCircle } from "lucide-react"

interface PartnershipCardProps {
  imageSrc: string
  title: string
  description: string
}

export default function PartnershipCard({ imageSrc, title, description }: PartnershipCardProps) {
  return (
    <div className="relative w-full h-96 flex-shrink-0 rounded-2xl overflow-hidden shadow-lg group">
      <Image
        src={imageSrc || "/placeholder.svg"}
        alt={title}
        fill
        style={{ objectFit: "cover" }}
        className="transition-transform duration-300 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent p-6 flex flex-col justify-end text-white">
        <h3 className="text-2xl font-semibold mb-2">{title}</h3>
        <p className="text-base">{description}</p>
        <div className="absolute top-4 right-4 bg-gray-900/50 rounded-full p-2 group-hover:bg-green-600 transition-colors">
          <PlusCircle className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
  )
}
