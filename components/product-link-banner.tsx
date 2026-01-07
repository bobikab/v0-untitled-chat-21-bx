import Link from "next/link"
import { ChevronRight } from "lucide-react"

export default function ProductLinkBanner() {
  return (
    <div className="w-full bg-[#0071e3] text-white py-4 text-center">
      <div className="container mx-auto px-4">
        <Link href="/product/iphone-16" className="inline-flex items-center text-lg font-medium hover:underline">
          Check out the new iPhone 16
          <ChevronRight className="ml-1 h-5 w-5" />
        </Link>
      </div>
    </div>
  )
}
