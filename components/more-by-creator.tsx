import Image from "next/image"
import Link from "next/link"
import { ChevronRight } from "lucide-react"

const creatorTemplates = [
  {
    id: "focus",
    name: "Focus",
    image: "/clean-business-website.jpg",
  },
  {
    id: "nextgen",
    name: "NextGen",
    image: "/modern-minimalist-website.png",
  },
  {
    id: "vision",
    name: "Vision",
    image: "/dark-tech-startup-website.jpg",
  },
  {
    id: "heritage",
    name: "Heritage",
    image: "/japanese-restaurant-website.jpg",
  },
]

export default function MoreByCreator({ author, currentTemplateId }: { author: string; currentTemplateId: string }) {
  return (
    <div className="bg-white py-16 border-t border-[#d2d2d7]">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-semibold text-[#1d1d1f]">More by {author}</h2>
          <Link
            href={`/templates?author=${author}`}
            className="flex items-center gap-1 text-[#0071e3] hover:underline text-sm font-medium"
          >
            All templates by {author}
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {creatorTemplates.map((template) => (
            <Link key={template.id} href={`/templates/${template.id}`} className="group">
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-[#f5f5f7] shadow-sm hover:shadow-lg transition-all duration-300">
                <Image
                  src={template.image || "/placeholder.svg"}
                  alt={template.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="text-sm font-semibold text-[#1d1d1f] mt-3">{template.name}</h3>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
