import Image from "next/image"
import Link from "next/link"
import { ArrowRightCircle } from "lucide-react"

interface LatestPrivacyCardProps {
  imageSrc: string
  imageAlt: string
  title: string
  description: string
  linkText: string
  linkHref: string
  isPdf?: boolean
  isBlueBg?: boolean
}

export default function LatestPrivacyCard({
  imageSrc,
  imageAlt,
  title,
  description,
  linkText,
  linkHref,
  isPdf = false,
  isBlueBg = false,
}: LatestPrivacyCardProps) {
  return (
    <div
      className={`flex-shrink-0 w-[300px] md:w-[350px] lg:w-[400px] rounded-2xl p-6 flex flex-col justify-between h-[450px] relative overflow-hidden ${
        isBlueBg ? "bg-blue-600" : "bg-[#1c1c1e]"
      }`}
    >
      <div className="relative h-48 w-full mb-4 rounded-lg overflow-hidden">
        <Image src={imageSrc || "/placeholder.svg"} alt={imageAlt} fill className="object-cover object-center" />
      </div>
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-2xl font-bold mb-2 leading-tight">{title}</h3>
          <p className="text-gray-400 text-base mb-4">{description}</p>
        </div>
        <Link href={linkHref} className="text-[#0071e3] hover:underline flex items-center font-medium">
          {linkText}
          {isPdf && <span className="ml-1 text-xs">(PDF)</span>}
          {!isPdf && <ArrowRightCircle className="w-4 h-4 ml-1" />}
        </Link>
      </div>
    </div>
  )
}
