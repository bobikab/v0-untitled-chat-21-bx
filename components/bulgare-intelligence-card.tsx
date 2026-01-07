import Image from "next/image"
import { Plus } from "lucide-react"

interface BulgareIntelligenceCardProps {
  title: string
  description: string
  imageSrc: string
  imageAlt: string
  gradient: string
}

export default function BulgareIntelligenceCard({
  title,
  description,
  imageSrc,
  imageAlt,
  gradient,
}: BulgareIntelligenceCardProps) {
  return (
    <div
      className="relative flex flex-col justify-end p-8 rounded-2xl overflow-hidden h-[450px] text-white"
      style={{ background: gradient }}
    >
      <Image
        src={imageSrc || "/placeholder.svg"}
        alt={imageAlt}
        fill
        className="object-cover object-center opacity-50"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />
      <div className="relative z-10">
        <h3 className="text-3xl font-bold mb-4 leading-tight">{title}</h3>
        <p className="text-lg mb-6">{description}</p>
        <button className="absolute bottom-8 right-8 bg-gray-700/50 hover:bg-gray-600/70 rounded-full p-3 transition-colors">
          <Plus className="w-6 h-6" />
        </button>
      </div>
    </div>
  )
}
