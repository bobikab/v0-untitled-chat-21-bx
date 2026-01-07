import AppleFooterClient from "@/components/apple-footer-client"
import type { FooterSectionData } from "@/lib/types"

interface Props {
  forceLight?: boolean
}

export default async function SiteFooter({ forceLight = false }: Props) {
  let footerSections: FooterSectionData[] = []
  try {
    const res = await fetch("/api/footer", { next: { revalidate: 60 } })
    if (res.ok) {
      footerSections = (await res.json()) as FooterSectionData[]
    }
  } catch (err) {
    console.error("Footer fetch failed:", err)
  }

  return <AppleFooterClient footerSections={footerSections} forceLight={forceLight} />
}
