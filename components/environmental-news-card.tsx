import Image from "next/image"
import Link from "next/link"

interface EnvironmentalNewsCardProps {
  imageSrc: string
  type: string
  title: string
  date: string
  href: string
}

export default function EnvironmentalNewsCard({ imageSrc, type, title, date, href }: EnvironmentalNewsCardProps) {
  return (
    <Link href={href} className="group block">
      <div className="flex items-start space-x-4 p-4 hover:bg-gray-50 rounded-lg transition-colors">
        <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden">
          <Image
            src={imageSrc || "/placeholder.svg"}
            alt={title}
            fill
            style={{ objectFit: "cover" }}
            className="transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <div className="flex-grow">
          <p className="text-sm text-gray-500 uppercase font-semibold mb-1">{type}</p>
          <h3 className="text-lg font-semibold text-gray-900 leading-tight group-hover:underline">{title}</h3>
          <p className="text-sm text-gray-600 mt-1">{date}</p>
        </div>
      </div>
    </Link>
  )
}
