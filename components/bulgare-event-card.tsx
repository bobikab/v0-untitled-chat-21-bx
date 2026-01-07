import Image from "next/image"
import Link from "next/link"
import { PlayCircle, Accessibility } from "lucide-react" // Changed AArrowUp to Accessibility

interface BulgareEventCardProps {
  date: string
  title: string
  description: string
  imageSrc: string
  imageAlt: string
  watchLink: string
  aslLink: string
}

export function BulgareEventCard({
  date,
  title,
  description,
  imageSrc,
  imageAlt,
  watchLink,
  aslLink,
}: BulgareEventCardProps) {
  return (
    <div className="bg-white dark:bg-[#1d1d1f] rounded-xl shadow-lg p-6 flex flex-col items-center text-center h-full">
      <div className="mb-4">
        <Image
          src={imageSrc || "/placeholder.svg"}
          width={150}
          height={150}
          alt={imageAlt}
          className="rounded-lg object-contain"
        />
      </div>
      <p className="text-sm text-[#86868b] mb-2">{date}</p>
      <h3 className="text-xl font-semibold mb-3 text-[#1d1d1f] dark:text-[#f5f5f7]">{title}</h3>
      <p className="text-sm text-[#1d1d1f] dark:text-[#f5f5f7] mb-4 flex-grow">{description}</p>
      <div className="space-y-2 mt-auto">
        <Link href={watchLink} className="flex items-center justify-center text-[#0071e3] hover:underline">
          <PlayCircle size={16} className="mr-1" />
          Гледайте
        </Link>
        <Link href={aslLink} className="flex items-center justify-center text-[#0071e3] hover:underline">
          <Accessibility size={16} className="mr-1" /> {/* Changed AArrowUp to Accessibility */}
          Гледайте на БЖЕ
        </Link>
      </div>
    </div>
  )
}
