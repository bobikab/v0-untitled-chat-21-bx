import { notFound } from "next/navigation"
import TemplateDetailHero from "@/components/template-detail-hero"
import TemplateDetailContent from "@/components/template-detail-content"
import SimilarTemplates from "@/components/similar-templates"
import MoreByCreator from "@/components/more-by-creator"

// Mock data - in a real app, this would come from a database
const templates = {
  jaeger: {
    id: "jaeger",
    name: "Jaeger",
    subtitle: "Professional Services Website Template",
    price: "$29 USD",
    author: "Kitpro Studio",
    authorLogo: "/placeholder.svg?height=40&width=40",
    category: ["Professional Services", "Portfolio & Agency"],
    heroImage: "/modern-minimalist-website.png",
    description:
      "Jaeger Webflow Template is a minimal and modern solution for marketer seeking to showcase their product portfolio. It features a minimal design, GSAP animations, and customizable layouts, making it ideal for your website.",
    overview: `Jaeger Webflow Template is a versatile and visually stunning template designed for displaying product landing page This template combines minimal design elements with robust functionality and playful GSAP animation to help you showcase your product and promote its features effectively. With its intuitive interface and customization options, Jaeger is an excellent choice for a product that want to make a lasting impression.`,
    keyFeatures: [
      "Modern and Minimal Design: Modern visuals with minimal design to captivate visitors.",
      "Responsive Layout: Optimized for seamless performance across all devices, including desktops, tablets, and smartphones.",
      "Customizable Templates: Easily edit colors, fonts, and layouts to match your brand identity.",
      "Showcase Section : Dedicated sections to display product variant in an elegant and organized manner.",
      "Contact and About Section: Pre-designed section to help you connect with potential clients.",
      "GSAP Animation: Engaging animations and hover effects to keep users engaged.",
    ],
    subcategories: ["Marketing & Advertising", "Design Portfolio"],
    styles: ["Light", "Minimal"],
    features: [
      "GSAP",
      "3D transforms",
      "Custom 404 page",
      "Responsive slider",
      "Forms",
      "Interactions",
      "Responsive navigation",
      "Responsive design",
    ],
  },
}

export default function TemplateDetailPage({ params }: { params: { slug: string } }) {
  const template = templates[params.slug as keyof typeof templates]

  if (!template) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-white">
      <TemplateDetailHero template={template} />
      <TemplateDetailContent template={template} />
      <SimilarTemplates currentTemplateId={template.id} />
      <MoreByCreator author={template.author} currentTemplateId={template.id} />
    </div>
  )
}
