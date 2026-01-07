import Image from "next/image"
import Link from "next/link"

interface DiversityNewsCardProps {
  imageSrc: string
  type: string
  title: string
  date: string
  href: string
}

export function DiversityNewsCard({ imageSrc, type, title, date, href }: DiversityNewsCardProps) {
  return (
    <Link href={href} className="group block">
      <div className="flex items-start space-x-4 p-4 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors">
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
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white leading-tight group-hover:underline">
            {title}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{date}</p>
        </div>
      </div>
    </Link>
  )
}
