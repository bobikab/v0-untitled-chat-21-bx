"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

interface HireFormProps {
  partnerName: string
  partnerSlug: string
}

export default function HireForm({ partnerName, partnerSlug }: HireFormProps) {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    projectFor: "",
    siteType: "",
    serviceTypes: [] as string[],
    wantServiceInfo: "",
    designServices: [] as string[],
    pageCount: "",
    additionalInfo: "",
  })

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const updateFormData = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const toggleArrayValue = (field: string, value: string) => {
    setFormData((prev) => {
      const currentArray = prev[field as keyof typeof prev] as string[]
      const newArray = currentArray.includes(value)
        ? currentArray.filter((item) => item !== value)
        : [...currentArray, value]
      return { ...prev, [field]: newArray }
    })
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-[#d2d2d7]">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <Link
            href={`/browse-partners/${partnerSlug}`}
            className="inline-flex items-center gap-2 text-[#6e6e73] hover:text-[#1d1d1f] transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm">Back to {partnerName}</span>
          </Link>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex gap-12">
          {/* Main Form Area */}
          <div className="flex-1 max-w-2xl">
            {/* Partner Logo and Title */}
            <div className="mb-12">
              <div className="w-16 h-16 bg-[#1d1d1f] rounded-xl mb-6 flex items-center justify-center">
                <div className="w-10 h-10 relative">
                  <div className="absolute inset-0 border-4 border-white transform rotate-45"></div>
                  <div className="absolute inset-0 border-4 border-white transform -rotate-45"></div>
                </div>
              </div>
              <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-2">
                Send your project to <span className="text-[#0071e3]">{partnerName}</span>
              </h1>
            </div>

            {/* Step 1: Welcome */}
            {currentStep === 1 && (
              <div className="space-y-8">
                <h2 className="text-2xl font-semibold text-[#1d1d1f]">Welcome! Please tell us about your project</h2>

                <div className="space-y-4">
                  <label className="block text-base font-medium text-[#1d1d1f]">Who is this project/website for?</label>
                  <div className="space-y-3">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="projectFor"
                        value="personal"
                        checked={formData.projectFor === "personal"}
                        onChange={(e) => updateFormData("projectFor", e.target.value)}
                        className="w-5 h-5 text-[#0071e3] border-[#d2d2d7] focus:ring-[#0071e3]"
                      />
                      <span className="text-base text-[#1d1d1f]">Myself (personal site)</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="projectFor"
                        value="business"
                        checked={formData.projectFor === "business"}
                        onChange={(e) => updateFormData("projectFor", e.target.value)}
                        className="w-5 h-5 text-[#0071e3] border-[#d2d2d7] focus:ring-[#0071e3]"
                      />
                      <span className="text-base text-[#1d1d1f]">My company (business site)</span>
                    </label>
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="block text-base font-medium text-[#1d1d1f]">
                    What type of site do you need help with?
                  </label>
                  <select
                    value={formData.siteType}
                    onChange={(e) => updateFormData("siteType", e.target.value)}
                    className="w-full px-4 py-3 border border-[#d2d2d7] rounded-xl text-base text-[#1d1d1f] focus:outline-none focus:ring-2 focus:ring-[#0071e3] focus:border-transparent"
                  >
                    <option value="">Please Select</option>
                    <option value="portfolio">Portfolio</option>
                    <option value="ecommerce">E-commerce</option>
                    <option value="blog">Blog</option>
                    <option value="corporate">Corporate Website</option>
                    <option value="landing">Landing Page</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="flex justify-end pt-4">
                  <button
                    onClick={handleNext}
                    className="bg-[#0071e3] text-white font-medium py-3 px-8 rounded-full hover:bg-[#0077ed] transition-colors"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Services Needed */}
            {currentStep === 2 && (
              <div className="space-y-8">
                <h2 className="text-2xl font-semibold text-[#1d1d1f]">Services Needed</h2>

                <div className="space-y-4">
                  <label className="block text-base font-medium text-[#1d1d1f]">
                    What type(s) of services do you need?
                  </label>
                  <div className="space-y-3">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.serviceTypes.includes("design")}
                        onChange={() => toggleArrayValue("serviceTypes", "design")}
                        className="w-5 h-5 mt-0.5 text-[#0071e3] border-[#d2d2d7] rounded focus:ring-[#0071e3]"
                      />
                      <span className="text-base text-[#1d1d1f]">
                        Design services (web design, graphic design, etc.)
                      </span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.serviceTypes.includes("development")}
                        onChange={() => toggleArrayValue("serviceTypes", "development")}
                        className="w-5 h-5 mt-0.5 text-[#0071e3] border-[#d2d2d7] rounded focus:ring-[#0071e3]"
                      />
                      <span className="text-base text-[#1d1d1f]">
                        Development services (web development, integrations, etc.)
                      </span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.serviceTypes.includes("other")}
                        onChange={() => toggleArrayValue("serviceTypes", "other")}
                        className="w-5 h-5 mt-0.5 text-[#0071e3] border-[#d2d2d7] rounded focus:ring-[#0071e3]"
                      />
                      <span className="text-base text-[#1d1d1f]">Other services (SEO, marketing, etc.)</span>
                    </label>
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="block text-base font-medium text-[#1d1d1f]">
                    Can you tell us a bit more about the services you need?
                  </label>
                  <p className="text-sm text-[#6e6e73]">This helps us match you with the best fitting Experts</p>
                  <div className="space-y-3">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="wantServiceInfo"
                        value="yes"
                        checked={formData.wantServiceInfo === "yes"}
                        onChange={(e) => updateFormData("wantServiceInfo", e.target.value)}
                        className="w-5 h-5 text-[#0071e3] border-[#d2d2d7] focus:ring-[#0071e3]"
                      />
                      <span className="text-base text-[#1d1d1f]">Yes, let's do it! (1 minute)</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="wantServiceInfo"
                        value="no"
                        checked={formData.wantServiceInfo === "no"}
                        onChange={(e) => updateFormData("wantServiceInfo", e.target.value)}
                        className="w-5 h-5 text-[#0071e3] border-[#d2d2d7] focus:ring-[#0071e3]"
                      />
                      <span className="text-base text-[#1d1d1f]">No, skip service info</span>
                    </label>
                  </div>
                </div>

                <div className="flex justify-between pt-4">
                  <button
                    onClick={handleBack}
                    className="bg-[#f5f5f7] text-[#1d1d1f] font-medium py-3 px-8 rounded-full hover:bg-[#e8e8ed] transition-colors"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleNext}
                    className="bg-[#0071e3] text-white font-medium py-3 px-8 rounded-full hover:bg-[#0077ed] transition-colors"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Design Services */}
            {currentStep === 3 && (
              <div className="space-y-8">
                <h2 className="text-2xl font-semibold text-[#1d1d1f]">Design Services</h2>

                <div className="space-y-4">
                  <label className="block text-base font-medium text-[#1d1d1f]">
                    What design services do you need?
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      "Web Design (UI/UX)",
                      "Graphic Design",
                      "Design System Setup",
                      "Illustration",
                      "Animation",
                      "Photography/Video",
                      "Branding & Strategy",
                      "Other",
                    ].map((service) => (
                      <label key={service} className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.designServices.includes(service)}
                          onChange={() => toggleArrayValue("designServices", service)}
                          className="w-5 h-5 mt-0.5 text-[#0071e3] border-[#d2d2d7] rounded focus:ring-[#0071e3]"
                        />
                        <span className="text-base text-[#1d1d1f]">{service}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="flex justify-between pt-4">
                  <button
                    onClick={handleBack}
                    className="bg-[#f5f5f7] text-[#1d1d1f] font-medium py-3 px-8 rounded-full hover:bg-[#e8e8ed] transition-colors"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleNext}
                    className="bg-[#0071e3] text-white font-medium py-3 px-8 rounded-full hover:bg-[#0077ed] transition-colors"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}

            {/* Step 4: Project Details */}
            {currentStep === 4 && (
              <div className="space-y-8">
                <h2 className="text-2xl font-semibold text-[#1d1d1f]">Project Details</h2>

                <div className="space-y-4">
                  <label className="block text-base font-medium text-[#1d1d1f]">
                    Roughly how many pages do you need built/updated?
                  </label>
                  <select
                    value={formData.pageCount}
                    onChange={(e) => updateFormData("pageCount", e.target.value)}
                    className="w-full px-4 py-3 border border-[#d2d2d7] rounded-xl text-base text-[#1d1d1f] focus:outline-none focus:ring-2 focus:ring-[#0071e3] focus:border-transparent"
                  >
                    <option value="">Please Select</option>
                    <option value="1-5">1-5 pages</option>
                    <option value="6-10">6-10 pages</option>
                    <option value="11-20">11-20 pages</option>
                    <option value="21-50">21-50 pages</option>
                    <option value="50+">50+ pages</option>
                  </select>
                  <p className="text-sm text-[#6e6e73]">
                    Note: Count template-based pages as one page. For example, if your site has 10 blog posts that all
                    use the same page design, the blog would be 1 page, not 10.
                  </p>
                </div>

                <div className="space-y-4">
                  <label className="block text-base font-medium text-[#1d1d1f]">
                    Is there anything else you want to share about your project? (optional)
                  </label>
                  <textarea
                    value={formData.additionalInfo}
                    onChange={(e) => updateFormData("additionalInfo", e.target.value)}
                    placeholder="Type here..."
                    rows={6}
                    className="w-full px-4 py-3 border border-[#d2d2d7] rounded-xl text-base text-[#1d1d1f] focus:outline-none focus:ring-2 focus:ring-[#0071e3] focus:border-transparent resize-none"
                  />
                </div>

                <div className="flex justify-between pt-4">
                  <button
                    onClick={handleBack}
                    className="bg-[#f5f5f7] text-[#1d1d1f] font-medium py-3 px-8 rounded-full hover:bg-[#e8e8ed] transition-colors"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleNext}
                    className="bg-[#0071e3] text-white font-medium py-3 px-8 rounded-full hover:bg-[#0077ed] transition-colors"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar - Progress Steps */}
          <div className="w-[480px] flex-shrink-0">
            <div className="sticky top-6 bg-[#f5f5f7] rounded-3xl p-8">
              <div className="space-y-8 mb-8">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center">
                      <span className="text-2xl font-semibold text-[#1d1d1f]">1</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#1d1d1f] mb-1">Fill out the project form</h3>
                    <p className="text-sm text-[#6e6e73]">Tell {partnerName} a bit about what you need</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center">
                      <span className="text-2xl font-semibold text-[#1d1d1f]">2</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#1d1d1f] mb-1">Book a call to discuss details</h3>
                    <p className="text-sm text-[#6e6e73]">Chat with {partnerName} to get a full proposal</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center">
                      <span className="text-2xl font-semibold text-[#1d1d1f]">3</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#1d1d1f] mb-1">Kick off the project</h3>
                    <p className="text-sm text-[#6e6e73]">Finalize the details and get your project started</p>
                  </div>
                </div>
              </div>

              {/* Illustration */}
              <div className="relative h-[400px] bg-white rounded-2xl overflow-hidden">
                <Image
                  src="/images/design-mode/Screenshot%202025-10-25%20at%2017.06.35.png"
                  alt="Project planning illustration"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
