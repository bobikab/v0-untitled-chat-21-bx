import { Suspense } from "react"
import Navigation from "@/components/navigation"
import AppleFooter from "@/components/apple-footer"
import ConfiguratorHeader from "@/components/configurator-header"
import ConfiguratorSection from "@/components/configurator-section"
import CaseSelector from "@/components/case-selector"
import MainComponentsSelector from "@/components/main-components-selector"
import ConfigureLoading from "./loading"

export default function ConfigurePage() {
  return (
    <div className="min-h-screen bg-white text-gray-900 flex flex-col">
      <Navigation sticky={true} />
      <main className="flex-1">
        <Suspense fallback={<ConfigureLoading />}>
          <ConfiguratorHeader />
          <ConfiguratorSection sectionNumber={1} title="Computer Case">
            <CaseSelector />
          </ConfiguratorSection>
          <ConfiguratorSection sectionNumber={2} title="Main Components">
            <MainComponentsSelector />
          </ConfiguratorSection>
        </Suspense>
      </main>
      <AppleFooter />
    </div>
  )
}
