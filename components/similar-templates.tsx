import Image from "next/image"
import Link from "next/link"
import { ChevronRight } from "lucide-react"

const similarTemplates = [
  {
    id: "msmith",
    name: "M.Smith",
    price: "$79 USD",
    author: "Maven Flow",
    authorLogo: "/placeholder.svg?height=32&width=32",
    image: "/portfolio-website-design.png",
  },
  {
    id: "xenoria",
    name: "Xenoria",
    price: "$99 USD",
    author: "Widflow",
    authorLogo: "/placeholder.svg?height=32&width=32",
    image: "/green-finance-website-template.jpg",
  },
  {
    id: "solvo",
    name: "Solvo",
    price: "$79 USD",
    author: "Masterthemes",
    authorLogo: "/placeholder.svg?height=32&width=32",
    image: "/clean-business-website.jpg",
  },
  {
    id: "okos",
    name: "Okos",
    price: "Free",
    author: "Flowmance",
    authorLogo: "/placeholder.svg?height=32&width=32",
    image: "/bold-typography-website.png",
  },
]

export default function SimilarTemplates({ currentTemplateId }: { currentTemplateId: string }) {
  return (
    <div className="bg-[#f5f5f7] py-16">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-semibold text-[#1d1d1f]">Similar templates</h2>
          <Link
            href="/templates"
            className="flex items-center gap-1 text-[#0071e3] hover:underline text-sm font-medium"
          >
            Browse all
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {similarTemplates.map((template) => (
            <Link key={template.id} href={`/templates/${template.id}`} className="group">
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-white mb-3 shadow-sm hover:shadow-lg transition-all duration-300">
                <Image
                  src={template.image || "/placeholder.svg"}
                  alt={template.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Image
                    src={template.authorLogo || "/placeholder.svg"}
                    alt={template.author}
                    width={20}
                    height={20}
                    className="rounded-full"
                  />
                  <h3 className="text-sm font-semibold text-[#1d1d1f]">{template.name}</h3>
                </div>
                <p className="text-xs text-[#6e6e73]">{template.author}</p>
                <p className="text-sm font-semibold text-[#1d1d1f]">{template.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
