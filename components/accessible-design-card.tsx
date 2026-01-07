import Image from "next/image"
import Link from "next/link"

interface AccessibleDesignCardProps {
  imageSrc: string
  imageAlt: string
  title: string
  linkHref: string
}

export default function AccessibleDesignCard({ imageSrc, imageAlt, title, linkHref }: AccessibleDesignCardProps) {
  return (
    <Link href={linkHref} className="block rounded-xl overflow-hidden group relative h-[400px] w-full">
      <Image
        src={imageSrc || "/placeholder.svg"}
        alt={imageAlt}
        layout="fill"
        objectFit="cover"
        className="transition-transform duration-300 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
      <div className="absolute bottom-0 left-0 p-6 z-20">
        <h3 className="text-2xl font-semibold text-white">{title}</h3>
      </div>
    </Link>
  )
}
