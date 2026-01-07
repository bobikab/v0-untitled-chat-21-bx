import Link from "next/link"
import { ArrowRight } from "lucide-react"

interface ValueCardProps {
  title: string
  description: string
  href: string
}

export default function ValueCard({ title, description, href }: ValueCardProps) {
  return (
    <div className="bg-white rounded-2xl p-6 md:p-8 flex flex-col justify-between h-full shadow-sm">
      <div>
        <h3 className="text-2xl font-semibold mb-2 text-gray-900">{title}</h3>
        <p className="text-gray-700 mb-6">{description}</p>
      </div>
      <Link href={href} className="text-blue-600 hover:underline font-semibold flex items-center">
        Научете повече
        <ArrowRight className="w-4 h-4 ml-1" />
      </Link>
    </div>
  )
}
