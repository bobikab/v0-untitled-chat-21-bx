import Image from "next/image"
import Link from "next/link"
import { CheckCircle2, Calendar, MapPin, Globe, ExternalLink, Check } from "lucide-react"

interface PartnerDetailSidebarProps {
  partner: {
    logo: string
    handle: string
    name: string
    isPremium: boolean
    isEnterprise: boolean
    partnerSince: string
    location: string
    language: string
    website: string
    acceptingProjects: boolean
    startingPrice: string
    industrySpecialties: string[]
    servicesOffered: string[]
  }
}

export default function PartnerDetailSidebar({ partner }: PartnerDetailSidebarProps) {
  return (
    <div className="w-[380px] flex-shrink-0">
      <div className="sticky top-6">
        {/* Partner Logo and Info */}
        <div className="mb-8">
          <Image
            src={partner.logo || "/placeholder.svg"}
            alt={partner.name}
            width={120}
            height={120}
            className="rounded-2xl border border-[#d2d2d7] mb-4"
          />
          <p className="text-sm text-[#6e6e73] mb-1">{partner.handle}</p>
          <h1 className="text-3xl font-semibold text-[#1d1d1f] mb-3">{partner.name}</h1>

          {/* Badges */}
          <div className="flex items-center gap-2 mb-6">
            {partner.isPremium && (
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#f5f5f7] rounded-full">
                <CheckCircle2 className="w-4 h-4 text-[#0071e3]" strokeWidth={2} />
                <span className="text-sm font-medium text-[#1d1d1f]">Premium Partner</span>
              </div>
            )}
            {partner.isEnterprise && (
              <span className="px-3 py-1.5 bg-[#1d1d1f] text-white text-sm font-medium rounded-full">Enterprise</span>
            )}
          </div>

          {/* Partner Details */}
          <div className="space-y-3 mb-6">
            <div className="flex items-center gap-2 text-sm text-[#6e6e73]">
              <Calendar className="w-4 h-4" />
              <span>Partner since {partner.partnerSince}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-[#6e6e73]">
              <MapPin className="w-4 h-4" />
              <span>{partner.location}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-[#6e6e73]">
              <Globe className="w-4 h-4" />
              <span>{partner.language}</span>
            </div>
            <Link
              href={partner.website}
              target="_blank"
              className="flex items-center gap-2 text-sm text-[#0071e3] hover:underline"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Visit website</span>
            </Link>
          </div>

          {/* Hire Button */}
          <Link
            href={`/browse-partners/${partner.handle.replace("@", "")}/hire`}
            className="block w-full bg-[#0071e3] text-white font-medium py-3 px-6 rounded-full hover:bg-[#0077ed] transition-colors mb-6 text-center"
          >
            Hire us
          </Link>

          {/* Status */}
          {partner.acceptingProjects && (
            <div className="flex items-center gap-2 mb-6">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm text-[#1d1d1f]">Accepting new projects</span>
            </div>
          )}
        </div>

        {/* Starting Price */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-[#1d1d1f] mb-2">Starting at</h3>
          <p className="text-2xl font-semibold text-[#1d1d1f]">{partner.startingPrice}</p>
        </div>

        {/* Industry Specialties */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-[#1d1d1f] mb-3">Industry specialties</h3>
          <div className="flex flex-wrap gap-2">
            {partner.industrySpecialties.map((specialty) => (
              <span key={specialty} className="px-3 py-1.5 bg-[#f5f5f7] text-sm text-[#1d1d1f] rounded-full">
                {specialty}
              </span>
            ))}
          </div>
        </div>

        {/* Services Offered */}
        <div>
          <h3 className="text-lg font-semibold text-[#1d1d1f] mb-3">Services offered</h3>
          <div className="space-y-2">
            {partner.servicesOffered.map((service) => (
              <div key={service} className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#0071e3] mt-0.5 flex-shrink-0" strokeWidth={2.5} />
                <span className="text-sm text-[#1d1d1f]">{service}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
