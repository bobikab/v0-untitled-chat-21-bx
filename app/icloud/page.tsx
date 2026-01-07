"use client"

import { useEffect, useState } from "react"
import Navigation from "@/components/navigation"
import { ICloudBanner } from "@/components/icloud-banner"
import { ICloudHero } from "@/components/icloud-hero"
import { ICloudPricing } from "@/components/icloud-pricing"
import { ICloudPhotosSection } from "@/components/icloud-photos-section"
import { ICloudFeaturesSection } from "@/components/icloud-features-section"
import { ICloudWebSection } from "@/components/icloud-web-section"
import { ICloudAppFeatures } from "@/components/icloud-app-features"
import { ICloudPrivacySection } from "@/components/icloud-privacy-section"
import { ICloudMailMessagesSection } from "@/components/icloud-mail-messages-section"
import { ICloudPlanComparison } from "@/components/icloud-plan-comparison"
import { ICloudFaqAppleOne } from "@/components/icloud-faq-apple-one"
import { ICloudFamilyPrivacySection } from "@/components/icloud-family-privacy-section"
import BulgareFooter from "@/components/apple-footer"

export default function ICloudPage() {
  const [icloudText, setIcloudText] = useState<Record<string, Record<string, string>>>({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const originalPadding = document.body.style.paddingTop
    document.body.style.paddingTop = "0"

    async function fetchICloudText() {
      try {
        const response = await fetch("/api/icloud-text")
        const data = await response.json()
        setIcloudText(data)
      } catch (error) {
        console.error("[v0] Error fetching iCloud text:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchICloudText()

    return () => {
      document.body.style.paddingTop = originalPadding
    }
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl">Loading...</div>
      </div>
    )
  }

  return (
    <>
      {/* Set Navigation to non-sticky for this specific page */}
      <Navigation solidWhite sticky={false} />
      {/* ICloudBanner will now stick to the very top with a high z-index */}
      <ICloudBanner text={icloudText.banner || {}} />
      <main className="flex-1">
        <ICloudHero text={icloudText.hero || {}} />
        <ICloudPricing text={icloudText.pricing || {}} />
        <ICloudPhotosSection text={icloudText.photos || {}} />
        <ICloudFeaturesSection text={icloudText.features || {}} />
        <ICloudWebSection text={icloudText.web || {}} />
        <ICloudAppFeatures text={icloudText.app_features || {}} />
        <ICloudPrivacySection text={icloudText.privacy || {}} />
        <ICloudMailMessagesSection text={icloudText.mail || {}} />
        <ICloudPlanComparison text={icloudText.plan_comparison || {}} />
        <ICloudFaqAppleOne text={icloudText.faq || {}} />
        <ICloudFamilyPrivacySection text={icloudText.family_privacy || {}} />
      </main>
      <BulgareFooter />
    </>
  )
}
