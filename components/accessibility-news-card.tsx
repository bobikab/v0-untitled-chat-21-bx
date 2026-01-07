import Image from "next/image"
import Link from "next/link"

interface AccessibilityNewsCardProps {
  imageSrc: string
  imageAlt: string
  category: string
  title: string
  date: string
  linkHref: string
}

export default function AccessibilityNewsCard({
  imageSrc,
  imageAlt,
  category,
  title,
  date,
  linkHref,
}: AccessibilityNewsCardProps) {
  return (
    <Link href={linkHref} className="flex items-center gap-4 group">
      <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden">
        <Image
          src={imageSrc || "/placeholder.svg"}
          alt={imageAlt}
          layout="fill"
          objectFit="cover"
          className="transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex-grow">
        <p className="text-sm text-gray-400 mb-1">{category}</p>
        <h3 className="text-lg font-medium text-white group-hover:underline">{title}</h3>
        <p className="text-sm text-gray-400 mt-1">{date}</p>
      </div>
    </Link>
  )
}
