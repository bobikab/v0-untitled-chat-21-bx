import Image from "next/image"

interface NextLogoProps {
  className?: string
}

export default function NextLogo({ className = "h-8 w-8" }: NextLogoProps) {
  return <Image src="https://static.wixstatic.com/media/c9c8e7_c15f854944ba45609c7542a639cfc722~mv2.png" alt="NeXT Logo" width={32} height={32} className={className} />
}
