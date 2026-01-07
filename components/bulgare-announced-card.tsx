import Image from "next/image"
import Link from "next/link"

interface BulgareAnnouncedCardProps {
  title: string
  description: string
  learnMoreLink: string
  imageSrc: string
  imageAlt: string
}

export function BulgareAnnouncedCard({
  title,
  description,
  learnMoreLink,
  imageSrc,
  imageAlt,
}: BulgareAnnouncedCardProps) {
  return (
    <div className="bg-white dark:bg-[#1d1d1f] rounded-2xl shadow-lg p-6 lg:p-10 flex flex-col md:flex-row items-center gap-6 lg:gap-10 mx-auto max-w-4xl">
      <div className="w-full md:w-1/2 flex justify-center">
        <Image
          src={imageSrc || "/placeholder.svg"}
          width={300}
          height={300}
          alt={imageAlt}
          className="rounded-lg object-contain"
        />
      </div>
      <div className="w-full md:w-1/2 text-center md:text-left">
        <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-[#1d1d1f] dark:text-[#f5f5f7]">{title}</h2>
        <p className="text-base lg:text-lg mb-6 text-[#1d1d1f] dark:text-[#f5f5f7] leading-relaxed">{description}</p>
        <Link href={learnMoreLink} className="text-[#0071e3] hover:underline font-medium text-lg">
          Научете повече &gt;
        </Link>
      </div>
    </div>
  )
}
