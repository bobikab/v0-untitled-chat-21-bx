import PartnerDetailSidebar from "@/components/partner-detail-sidebar"
import PartnerDetailContent from "@/components/partner-detail-content"

// Mock data - in a real app, this would come from a database or API
const partnersData: Record<string, any> = {
  kvalifik: {
    id: 1,
    slug: "kvalifik",
    name: "Kvalifik",
    handle: "@kvalifik",
    logo: "/placeholder.svg?height=120&width=120",
    location: "Copenhagen, Denmark",
    language: "English",
    website: "https://kvalifik.com",
    isPremium: false,
    isEnterprise: true,
    acceptingProjects: true,
    partnerSince: "Jan 2025",
    startingPrice: "$10,000",
    industrySpecialties: ["Healthcare", "Marketing & Advertising", "Software & Technology"],
    servicesOffered: [
      "Web Design (UI/UX)",
      "3rd Party Integrations",
      "Data & Analytics",
      "Branding & Strategy",
      "Design System Setup",
      "Graphic Design",
      "3D Design",
      "Animation",
      "E-commerce Development",
      "Custom Code/Scripting",
      "Web Development",
      "Platform migrations",
      "No/low-code app creation",
      "Accessibility audit & optimization",
      "Digital Marketing & Advertising",
    ],
    heroImage: "/brand-experience-design.jpg",
    portfolioImages: [
      "/modern-website-design.png",
      "/digital-agency-portfolio.jpg",
      "/portfolio-website-design.png",
      "/webflow-expert-portfolio.jpg",
    ],
    about:
      "Kvalifik is a Danish digital agency crafting winning digital solutions and websites that grows your business. We specialize in creating connected brands to drive growth through the perfect integration of Brand Experience, Customer Experience, Commerce, and Enterprise Solutions.\n\nOur expertise spans the entire customer journey, offering deep insights in communications, commerce, consultancy, CRM, CX, data, production, technology and more. With a team of experienced professionals, we deliver high-performance web experiences that help businesses thrive in the digital landscape.",
    badge: "2025 Professional Partner of the Year Winner",
  },
  vml: {
    id: 3,
    slug: "vml",
    name: "VML",
    handle: "@vml",
    logo: "/placeholder.svg?height=120&width=120",
    location: "Kansas City, United States",
    language: "English",
    website: "https://vml.com",
    isPremium: true,
    isEnterprise: false,
    acceptingProjects: true,
    partnerSince: "Jan 2025",
    startingPrice: "$10,000",
    industrySpecialties: ["Healthcare", "Marketing & Advertising", "Software & Technology"],
    servicesOffered: [
      "Web Design (UI/UX)",
      "3rd Party Integrations",
      "Data & Analytics",
      "Branding & Strategy",
      "Design System Setup",
      "Graphic Design",
      "3D Design",
      "Animation",
      "E-commerce Development",
      "Custom Code/Scripting",
      "Web Development",
      "Platform migrations",
      "No/low-code app creation",
      "Accessibility audit & optimization",
      "Digital Marketing & Advertising",
    ],
    heroImage: "/brand-experience-design.jpg",
    portfolioImages: [
      "/modern-website-design.png",
      "/digital-agency-portfolio.jpg",
      "/portfolio-website-design.png",
      "/webflow-expert-portfolio.jpg",
    ],
    about:
      "VML global family encompasses more than 30,000 employees across 180+ offices in 64 markets, each contributing to a culture that values connection, belonging, and the power of differences.\n\nAt VML, it is our unique ability to integrate our BX, CX, Commerce and Enterprise Solutions practices — creating connected brands to drive growth — ultimately combining real customer insights with brilliant creativity and world-class technology to deliver exceptional experiences that move people and businesses forward.",
    badge: null,
  },
}

export default function PartnerDetailPage({ params }: { params: { slug: string } }) {
  const partner = partnersData[params.slug]

  if (!partner) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-semibold text-[#1d1d1f] mb-2">Partner not found</h1>
          <p className="text-[#6e6e73]">The partner you're looking for doesn't exist.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-[1400px] mx-auto px-6 py-12">
        <div className="flex gap-12">
          <PartnerDetailSidebar partner={partner} />
          <PartnerDetailContent partner={partner} />
        </div>
      </div>
    </div>
  )
}
