"use client"

import { useState } from "react"
import { Check, Plus, XIcon, Facebook, Linkedin } from "lucide-react"

interface Template {
  description: string
  overview: string
  keyFeatures: string[]
  subcategories: string[]
  styles: string[]
  features: string[]
}

const tabs = ["Overview", "License", "Support", "FAQ"]

export default function TemplateDetailContent({ template }: { template: Template }) {
  const [activeTab, setActiveTab] = useState("Overview")
  const [expandedFeatures, setExpandedFeatures] = useState<string[]>([])

  const toggleFeature = (feature: string) => {
    setExpandedFeatures((prev) => (prev.includes(feature) ? prev.filter((f) => f !== feature) : [...prev, feature]))
  }

  return (
    <div className="max-w-[1400px] mx-auto px-6 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-12">
        {/* Main Content */}
        <div>
          {/* Description */}
          <p className="text-[#1d1d1f] text-base leading-relaxed mb-8">{template.description}</p>

          {/* Tabs */}
          <div className="border-b border-[#d2d2d7] mb-8">
            <div className="flex gap-8">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-3 text-sm font-medium transition-colors relative ${
                    activeTab === tab ? "text-[#1d1d1f]" : "text-[#6e6e73] hover:text-[#1d1d1f]"
                  }`}
                >
                  {tab}
                  {activeTab === tab && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0071e3]" />}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          {activeTab === "Overview" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-semibold text-[#1d1d1f] mb-4">Overview</h2>
                <p className="text-[#1d1d1f] leading-relaxed mb-6">{template.overview}</p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-[#1d1d1f] mb-4">Key Features:</h3>
                <ol className="space-y-3">
                  {template.keyFeatures.map((feature, index) => (
                    <li key={index} className="text-[#1d1d1f] leading-relaxed pl-6 relative">
                      <span className="absolute left-0">{index + 1}.</span>
                      {feature}
                    </li>
                  ))}
                </ol>
              </div>

              <p className="text-[#1d1d1f] leading-relaxed pt-4">
                The Jaeger Webflow Template offers the perfect blend of style and usability, making it an excellent
                choice for your landing page.
              </p>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Subcategories */}
          <div>
            <h3 className="text-lg font-semibold text-[#1d1d1f] mb-3">Subcategories</h3>
            <div className="flex flex-wrap gap-2">
              {template.subcategories.map((cat) => (
                <span
                  key={cat}
                  className="px-3 py-1.5 bg-[#f5f5f7] text-[#1d1d1f] text-xs rounded-full hover:bg-[#e8e8ed] cursor-pointer transition-colors"
                >
                  {cat}
                </span>
              ))}
            </div>
          </div>

          {/* Styles */}
          <div>
            <h3 className="text-lg font-semibold text-[#1d1d1f] mb-3">Styles</h3>
            <div className="flex flex-wrap gap-2">
              {template.styles.map((style) => (
                <span
                  key={style}
                  className="px-3 py-1.5 bg-[#f5f5f7] text-[#1d1d1f] text-xs rounded-full hover:bg-[#e8e8ed] cursor-pointer transition-colors"
                >
                  {style}
                </span>
              ))}
            </div>
          </div>

          {/* Features */}
          <div>
            <h3 className="text-lg font-semibold text-[#1d1d1f] mb-3">Features</h3>
            <div className="space-y-2">
              {template.features.map((feature) => (
                <div key={feature} className="border-b border-[#d2d2d7] last:border-0">
                  <button
                    onClick={() => toggleFeature(feature)}
                    className="w-full flex items-center justify-between py-3 text-left hover:opacity-70 transition-opacity"
                  >
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-[#0071e3]" />
                      <span className="text-sm text-[#1d1d1f]">{feature}</span>
                    </div>
                    <Plus
                      className={`h-4 w-4 text-[#86868b] transition-transform ${
                        expandedFeatures.includes(feature) ? "rotate-45" : ""
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Share */}
          <div>
            <h3 className="text-lg font-semibold text-[#1d1d1f] mb-3">Share</h3>
            <div className="flex gap-3">
              <button className="w-10 h-10 rounded-full bg-[#f5f5f7] flex items-center justify-center hover:bg-[#e8e8ed] transition-colors">
                <XIcon className="h-4 w-4 text-[#1d1d1f]" />
              </button>
              <button className="w-10 h-10 rounded-full bg-[#f5f5f7] flex items-center justify-center hover:bg-[#e8e8ed] transition-colors">
                <Facebook className="h-4 w-4 text-[#1d1d1f]" />
              </button>
              <button className="w-10 h-10 rounded-full bg-[#f5f5f7] flex items-center justify-center hover:bg-[#e8e8ed] transition-colors">
                <Linkedin className="h-4 w-4 text-[#1d1d1f]" />
              </button>
              <button className="w-10 h-10 rounded-full bg-[#f5f5f7] flex items-center justify-center hover:bg-[#e8e8ed] transition-colors">
                <svg className="h-4 w-4 text-[#1d1d1f]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.18-.357.295-.6.295-.002 0-.003 0-.005 0l.213-3.054 5.56-5.022c.24-.213-.054-.334-.373-.121l-6.869 4.326-2.96-.924c-.64-.203-.658-.64.135-.954l11.566-4.458c.538-.196 1.006.128.832.941z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
