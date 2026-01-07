"use client"

import { useState } from "react"

export default function BrowsePartnersFilters() {
  const [selectedBudget, setSelectedBudget] = useState<string>("")
  const [selectedServices, setSelectedServices] = useState<string[]>([])
  const [selectedBusinessTypes, setSelectedBusinessTypes] = useState<string[]>([])
  const [selectedPartnerTypes, setSelectedPartnerTypes] = useState<string[]>([])

  const budgetRanges = [
    "Under $1,000",
    "$1,000 – $5,000",
    "$5,000 – $10,000",
    "$10,000 – $20,000",
    "$20,000 – $50,000",
    "$50,000 – $100,000",
    "$100,000+",
  ]

  const services = [
    "3D Design",
    "3rd Party Integrations",
    "Accessibility audit & optimization",
    "Animation",
    "Branding & Strategy",
    "Custom Code/Scripting",
    "Data & Analytics",
    "Design System Setup",
    "Digital Marketing & Advertising",
    "E-commerce Development",
    "Graphic Design",
    "Illustration",
    "No/low-code app creation",
    "Photography/Video",
    "Platform migrations",
    "SEO Audit & Optimization",
    "Web Design (UI/UX)",
  ]

  const toggleService = (service: string) => {
    setSelectedServices((prev) => (prev.includes(service) ? prev.filter((s) => s !== service) : [...prev, service]))
  }

  const toggleBusinessType = (type: string) => {
    setSelectedBusinessTypes((prev) => (prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]))
  }

  const togglePartnerType = (type: string) => {
    setSelectedPartnerTypes((prev) => (prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]))
  }

  return (
    <aside className="w-80 flex-shrink-0">
      <div className="space-y-8">
        {/* Budget */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-[#1d1d1f]">Budget</h3>
            {selectedBudget && (
              <button onClick={() => setSelectedBudget("")} className="text-sm text-[#0071e3] hover:underline">
                Clear
              </button>
            )}
          </div>
          <div className="space-y-3">
            {budgetRanges.map((range) => (
              <label key={range} className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="radio"
                  name="budget"
                  checked={selectedBudget === range}
                  onChange={() => setSelectedBudget(range)}
                  className="w-4 h-4 text-[#0071e3] border-[#d2d2d7] focus:ring-[#0071e3]"
                />
                <span className="text-sm text-[#1d1d1f] group-hover:text-[#0071e3]">{range}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Location */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-[#1d1d1f]">Location</h3>
            <button className="text-sm text-[#0071e3] hover:underline">Clear</button>
          </div>
          <select className="w-full px-4 py-2 border border-[#d2d2d7] rounded-lg text-sm text-[#1d1d1f] focus:outline-none focus:ring-2 focus:ring-[#0071e3] focus:border-transparent">
            <option>Select a country</option>
            <option>United States</option>
            <option>United Kingdom</option>
            <option>Denmark</option>
            <option>Netherlands</option>
            <option>Poland</option>
          </select>
        </div>

        {/* Language */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-[#1d1d1f]">Language</h3>
            <button className="text-sm text-[#0071e3] hover:underline">Clear</button>
          </div>
          <select className="w-full px-4 py-2 border border-[#d2d2d7] rounded-lg text-sm text-[#1d1d1f] focus:outline-none focus:ring-2 focus:ring-[#0071e3] focus:border-transparent">
            <option>Select a language</option>
            <option>English</option>
            <option>Danish</option>
            <option>Dutch</option>
            <option>Polish</option>
          </select>
        </div>

        {/* Partner type */}
        <div>
          <h3 className="text-lg font-semibold text-[#1d1d1f] mb-4">Partner type</h3>
          <div className="space-y-4">
            <label className="flex items-start gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedPartnerTypes.includes("premium")}
                onChange={() => togglePartnerType("premium")}
                className="w-4 h-4 mt-1 text-[#0071e3] border-[#d2d2d7] rounded focus:ring-[#0071e3]"
              />
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-[#1d1d1f] group-hover:text-[#0071e3]">Premium Partner</span>
                  <span className="text-xs text-[#6e6e73]">only</span>
                </div>
                <p className="text-xs text-[#6e6e73] mt-1">
                  Top-tier partners with the most proven success serving Webflow clients.
                </p>
              </div>
            </label>
            <label className="flex items-start gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedPartnerTypes.includes("enterprise")}
                onChange={() => togglePartnerType("enterprise")}
                className="w-4 h-4 mt-1 text-[#0071e3] border-[#d2d2d7] rounded focus:ring-[#0071e3]"
              />
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 bg-[#1d1d1f] text-white text-xs font-medium rounded">Enterprise</span>
                  <span className="text-xs text-[#6e6e73]">only</span>
                </div>
                <p className="text-xs text-[#6e6e73] mt-1">
                  Partners who specialize in complex builds for large customers.
                </p>
              </div>
            </label>
          </div>
        </div>

        {/* Business type */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-[#1d1d1f]">Business type</h3>
            {selectedBusinessTypes.length > 0 && (
              <button onClick={() => setSelectedBusinessTypes([])} className="text-sm text-[#0071e3] hover:underline">
                Clear
              </button>
            )}
          </div>
          <div className="space-y-3">
            <label className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedBusinessTypes.includes("freelancer")}
                onChange={() => toggleBusinessType("freelancer")}
                className="w-4 h-4 text-[#0071e3] border-[#d2d2d7] rounded focus:ring-[#0071e3]"
              />
              <span className="text-sm text-[#1d1d1f] group-hover:text-[#0071e3]">Freelancer</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedBusinessTypes.includes("agency")}
                onChange={() => toggleBusinessType("agency")}
                className="w-4 h-4 text-[#0071e3] border-[#d2d2d7] rounded focus:ring-[#0071e3]"
              />
              <span className="text-sm text-[#1d1d1f] group-hover:text-[#0071e3]">Agency</span>
            </label>
          </div>
        </div>

        {/* Services offered */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-[#1d1d1f]">Services offered</h3>
            {selectedServices.length > 0 && (
              <button onClick={() => setSelectedServices([])} className="text-sm text-[#0071e3] hover:underline">
                Clear
              </button>
            )}
          </div>
          <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
            {services.map((service) => (
              <label key={service} className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={selectedServices.includes(service)}
                  onChange={() => toggleService(service)}
                  className="w-4 h-4 text-[#0071e3] border-[#d2d2d7] rounded focus:ring-[#0071e3]"
                />
                <span className="text-sm text-[#1d1d1f] group-hover:text-[#0071e3]">{service}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </aside>
  )
}
