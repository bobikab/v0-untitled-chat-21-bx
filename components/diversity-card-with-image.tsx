import Image from "next/image"
import Link from "next/link"
import { Plus } from "lucide-react"
import { cn } from "@/lib/utils"

interface DiversityCardWithImageProps {
  title: string
  description?: string
  imageUrl: string
  imageAlt: string
  linkHref?: string
  linkText?: string
  className?: string
  imagePosition?: "top" | "bottom"
  showPlusButton?: boolean
}

export function DiversityCardWithImage({
  title,
  description,
  imageUrl,
  imageAlt,
  linkHref,
  linkText,
  className,
  imagePosition = "bottom",
  showPlusButton = false,
}: DiversityCardWithImageProps) {
  return (
    <div className={cn("bg-white dark:bg-[#1c1c1e] rounded-xl overflow-hidden shadow-sm flex flex-col", className)}>
      {imagePosition === "top" && imageUrl && (
        <div className="relative w-full h-48 md:h-64 lg:h-80">
          <Image
            src={imageUrl || "/placeholder.svg"}
            alt={imageAlt}
            layout="fill"
            objectFit="cover"
            className="rounded-t-xl"
          />
          {showPlusButton && (
            <button className="absolute bottom-4 right-4 bg-white dark:bg-gray-800 rounded-full p-2 shadow-md text-black dark:text-white">
              <Plus className="w-5 h-5" />
            </button>
          )}
        </div>
      )}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-2xl md:text-3xl font-semibold text-black dark:text-white mb-2">{title}</h3>
          {description && <p className="text-gray-700 dark:text-gray-300 text-base md:text-lg">{description}</p>}
        </div>
        {linkHref && linkText && (
          <Link href={linkHref} className="text-[#0071e3] hover:underline mt-4 inline-block">
            {linkText}
          </Link>
        )}
      </div>
      {imagePosition === "bottom" && imageUrl && (
        <div className="relative w-full h-48 md:h-64 lg:h-80">
          <Image
            src={imageUrl || "/placeholder.svg"}
            alt={imageAlt}
            layout="fill"
            objectFit="cover"
            className="rounded-b-xl"
          />
          {showPlusButton && (
            <button className="absolute bottom-4 right-4 bg-white dark:bg-gray-800 rounded-full p-2 shadow-md text-black dark:text-white">
              <Plus className="w-5 h-5" />
            </button>
          )}
        </div>
      )}
    </div>
  )
}
