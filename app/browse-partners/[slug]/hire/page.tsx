import HireForm from "@/components/hire-form"

interface HirePageProps {
  params: {
    slug: string
  }
}

export default function HirePage({ params }: HirePageProps) {
  // In a real app, fetch partner data based on slug
  const partnerName = params.slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ")

  return <HireForm partnerName={partnerName} partnerSlug={params.slug} />
}
