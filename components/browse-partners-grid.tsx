import Image from "next/image"
import Link from "next/link"
import { CheckCircle2, Zap } from "lucide-react"

const partners = [
  {
    id: 1,
    slug: "kvalifik",
    name: "Kvalifik",
    logo: "/placeholder.svg?height=60&width=60",
    location: "Copenhagen, Denmark",
    isPremium: false,
    isEnterprise: true,
    acceptingProjects: true,
    startingPrice: "$10,000 USD",
    description: "Danish digital agency crafting winning digital solutions and websites that grows your business.",
    portfolioImages: ["/modern-website-design.png", "/digital-agency-portfolio.jpg"],
    badge: "2025 Professional Partner of the Year Winner",
  },
  {
    id: 2,
    slug: "huw-saunders",
    name: "Huw Saunders",
    logo: "/placeholder.svg?height=60&width=60",
    location: "Manchester, United Kingdom",
    isPremium: true,
    isEnterprise: false,
    acceptingProjects: true,
    startingPrice: "$5,000 USD",
    description: "Independent designer and developer focussed on seamlessly blending aesthetics and function.",
    portfolioImages: ["/portfolio-website-design.png"],
    badge: null,
  },
  {
    id: 3,
    slug: "vml",
    name: "VML",
    logo: "/placeholder.svg?height=60&width=60",
    location: "Kansas City, United States",
    isPremium: true,
    isEnterprise: false,
    acceptingProjects: true,
    startingPrice: "$10,000 USD",
    description:
      "Only through the perfect integration of Brand Experience, Customer Experience, Commerce, and Enterprise Solution...",
    portfolioImages: ["/brand-experience-design.jpg"],
    badge: null,
  },
  {
    id: 4,
    slug: "dorus-van-keulen",
    name: "Dorus van Keulen",
    logo: "/placeholder.svg?height=60&width=60",
    location: "Nijmegen, Netherlands",
    isPremium: true,
    isEnterprise: false,
    acceptingProjects: true,
    startingPrice: "$3,000 USD",
    description:
      "Dutch based Webflow Expert building outstanding websites that helps you grow your business with +24 years web...",
    portfolioImages: ["/webflow-expert-portfolio.jpg"],
    badge: null,
    isHighlyResponsive: true,
  },
  {
    id: 5,
    slug: "simon-lampert",
    name: "Simon Lampert",
    logo: "/placeholder.svg?height=60&width=60",
    location: "New York, United States",
    isPremium: false,
    isEnterprise: false,
    acceptingProjects: true,
    startingPrice: "$8,000 USD",
    description: "Creative developer specializing in interactive web experiences and modern design systems.",
    portfolioImages: ["/interactive-web-design.jpg"],
    badge: null,
  },
  {
    id: 6,
    slug: "grafit",
    name: "GRAFIT",
    logo: "/placeholder.svg?height=60&width=60",
    location: "Warsaw, Poland",
    isPremium: false,
    isEnterprise: true,
    acceptingProjects: true,
    startingPrice: "$15,000 USD",
    description: "Full-service digital agency creating impactful brand experiences and scalable web solutions.",
    portfolioImages: ["/digital-agency-work.jpg"],
    badge: null,
  },
]

export default function BrowsePartnersGrid() {
  return (
    <div className="flex-1">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {partners.map((partner) => (
          <Link key={partner.id} href={`/browse-partners/${partner.slug}`}>
            <div className="bg-white border border-[#d2d2d7] rounded-2xl overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer">
              {/* Partner Header */}
              <div className="p-6 pb-4">
                <div className="flex items-start gap-4 mb-4">
                  <Image
                    src={partner.logo || "/placeholder.svg"}
                    alt={partner.name}
                    width={60}
                    height={60}
                    className="rounded-full border border-[#d2d2d7]"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-xl font-semibold text-[#1d1d1f]">{partner.name}</h3>
                      {partner.isPremium && <CheckCircle2 className="w-5 h-5 text-[#0071e3]" strokeWidth={2} />}
                      {partner.isEnterprise && (
                        <span className="px-2 py-0.5 bg-[#1d1d1f] text-white text-xs font-medium rounded">
                          Enterprise
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-[#6e6e73]">{partner.location}</p>
                  </div>
                </div>

                {/* Status and Price */}
                <div className="flex items-center gap-4 mb-4">
                  {partner.acceptingProjects && (
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-[#1d1d1f]">Accepting new projects</span>
                    </div>
                  )}
                  {partner.isHighlyResponsive && (
                    <div className="flex items-center gap-1 text-[#0071e3]">
                      <Zap className="w-4 h-4" fill="currentColor" />
                      <span className="text-sm font-medium">Highly responsive</span>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2 mb-4">
                  <svg className="w-5 h-5 text-[#1d1d1f]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span className="text-sm font-medium text-[#1d1d1f]">Starting at {partner.startingPrice}</span>
                </div>

                {partner.badge && (
                  <div className="flex items-center gap-2 mb-4 p-3 bg-[#f5f5f7] rounded-lg">
                    <svg className="w-5 h-5 text-[#1d1d1f]" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                    <span className="text-xs font-medium text-[#1d1d1f]">{partner.badge}</span>
                  </div>
                )}

                <p className="text-sm text-[#1d1d1f] leading-relaxed">{partner.description}</p>
              </div>

              {/* Portfolio Images */}
              <div className="px-6 pb-6">
                <div className={`grid ${partner.portfolioImages.length > 1 ? "grid-cols-2" : "grid-cols-1"} gap-2`}>
                  {partner.portfolioImages.map((image, index) => (
                    <div key={index} className="relative aspect-[4/3] rounded-lg overflow-hidden">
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
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
