"use client"

import Image from "next/image"
import { useState } from "react"

interface PartnerDetailContentProps {
  partner: {
    name: string
    heroImage: string
    portfolioImages: string[]
    about: string
    badge?: string | null
  }
}

export default function PartnerDetailContent({ partner }: PartnerDetailContentProps) {
  const [showFullAbout, setShowFullAbout] = useState(false)

  const aboutParagraphs = partner.about.split("\n\n")
  const shouldTruncate = aboutParagraphs.length > 1

  return (
    <div className="flex-1">
      {/* Hero/Portfolio Images */}
      <div className="mb-12">
        <div className="grid grid-cols-4 gap-4">
          {partner.portfolioImages.map((image, index) => (
            <div key={index} className="relative aspect-[3/4] rounded-xl overflow-hidden bg-[#f5f5f7]">
              <Image
                src={image || "/placeholder.svg"}
                alt={`${partner.name} portfolio ${index + 1}`}
                fill
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      {/* About Section */}
      <div>
        <h2 className="text-2xl font-semibold text-[#1d1d1f] mb-6">About</h2>
        <div className="prose prose-lg max-w-none">
          {shouldTruncate && !showFullAbout ? (
            <>
              <p className="text-[#1d1d1f] leading-relaxed mb-4">{aboutParagraphs[0]}</p>
              <button onClick={() => setShowFullAbout(true)} className="text-[#0071e3] hover:underline font-medium">
                See more
              </button>
            </>
          ) : (
            aboutParagraphs.map((paragraph, index) => (
              <p key={index} className="text-[#1d1d1f] leading-relaxed mb-4">
                {paragraph}
              </p>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
