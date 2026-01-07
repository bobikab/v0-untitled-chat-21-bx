"use client"

import { useState } from "react"
import Link from "next/link"

type FormData = {
  projectFor: string
  siteType: string
  serviceTypes: string[]
  provideServiceInfo: string
  designServices: string[]
  designAssets: string[]
  pageCount: string
  additionalInfo: string
  locationPreference: string
  preferredLanguage: string
  timeline: string
  budget: string
  firstName: string
  lastName: string
  location: string
  email: string
  confirmEmail: string
  agreeToTerms: boolean
}

export default function GetMatchedForm() {
  const [currentStep, setCurrentStep] = useState(1)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [formData, setFormData] = useState<FormData>({
    projectFor: "",
    siteType: "",
    serviceTypes: [],
    provideServiceInfo: "",
    designServices: [],
    designAssets: [],
    pageCount: "",
    additionalInfo: "",
    locationPreference: "no-preference",
    preferredLanguage: "english",
    timeline: "",
    budget: "",
    firstName: "",
    lastName: "",
    location: "",
    email: "",
    confirmEmail: "",
    agreeToTerms: false,
  })

  const totalSteps = 8

  const handleNext = () => {
    if (validateStep()) {
      setCurrentStep((prev) => Math.min(prev + 1, totalSteps))
      setErrors({})
    }
  }

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1))
    setErrors({})
  }

  const validateStep = () => {
    const newErrors: Record<string, string> = {}

    if (currentStep === 1) {
      if (!formData.projectFor) newErrors.projectFor = "Please select an option"
      if (!formData.siteType) newErrors.siteType = "Please select a site type"
    } else if (currentStep === 8) {
      if (!formData.firstName) newErrors.firstName = "This field is required."
      if (!formData.lastName) newErrors.lastName = "This field is required."
      if (!formData.location) newErrors.location = "This field is required."
      if (!formData.email) newErrors.email = "This field is required."
      if (!formData.confirmEmail) newErrors.confirmEmail = "This field is required."
      if (formData.email && formData.confirmEmail && formData.email !== formData.confirmEmail) {
        newErrors.confirmEmail = "Emails do not match"
      }
      if (!formData.agreeToTerms) newErrors.agreeToTerms = "You must agree to the terms"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = () => {
    if (validateStep()) {
      console.log("Form submitted:", formData)
      // Handle form submission
    }
  }

  const toggleArrayValue = (field: keyof FormData, value: string) => {
    setFormData((prev) => {
      const currentArray = prev[field] as string[]
      const newArray = currentArray.includes(value)
        ? currentArray.filter((item) => item !== value)
        : [...currentArray, value]
      return { ...prev, [field]: newArray }
    })
  }

  return (
    <div className="min-h-screen flex">
      {/* Left side - Form */}
      <div className="flex-1 px-8 md:px-16 lg:px-24 py-12 max-w-3xl">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-semibold mb-2 text-balance">
            Match with a Webflow Certified Partner
          </h1>
        </div>

        {/* Step 1: Welcome */}
        {currentStep === 1 && (
          <div className="space-y-8">
            <h2 className="text-2xl font-medium">Welcome! Please tell us about your project</h2>

            <div className="space-y-4">
              <label className="block text-base font-medium">Who is this project/website for?</label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="projectFor"
                  value="personal"
                  checked={formData.projectFor === "personal"}
                  onChange={(e) => setFormData({ ...formData, projectFor: e.target.value })}
                  className="w-5 h-5 text-[#0071e3] border-[#d2d2d7] focus:ring-[#0071e3]"
                />
                <span className="text-base">Myself (personal site)</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="projectFor"
                  value="business"
                  checked={formData.projectFor === "business"}
                  onChange={(e) => setFormData({ ...formData, projectFor: e.target.value })}
                  className="w-5 h-5 text-[#0071e3] border-[#d2d2d7] focus:ring-[#0071e3]"
                />
                <span className="text-base">My company (business site)</span>
              </label>
            </div>

            <div className="space-y-4">
              <label className="block text-base font-medium">What type of site do you need help with?</label>
              <select
                value={formData.siteType}
                onChange={(e) => setFormData({ ...formData, siteType: e.target.value })}
                className="w-full px-4 py-3 border border-[#d2d2d7] rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-[#0071e3] focus:border-transparent"
              >
                <option value="">Please Select</option>
                <option value="ecommerce">E-commerce</option>
                <option value="portfolio">Portfolio</option>
                <option value="blog">Blog</option>
                <option value="business">Business</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>
        )}

        {/* Step 2: Services Needed */}
        {currentStep === 2 && (
          <div className="space-y-8">
            <h2 className="text-2xl font-medium">Services Needed</h2>

            <div className="space-y-4">
              <label className="block text-base font-medium">What type(s) of services do you need?</label>
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.serviceTypes.includes("design")}
                  onChange={() => toggleArrayValue("serviceTypes", "design")}
                  className="w-5 h-5 mt-0.5 text-[#0071e3] border-[#d2d2d7] rounded focus:ring-[#0071e3]"
                />
                <span className="text-base">Design services (web design, graphic design, etc.)</span>
              </label>
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.serviceTypes.includes("development")}
                  onChange={() => toggleArrayValue("serviceTypes", "development")}
                  className="w-5 h-5 mt-0.5 text-[#0071e3] border-[#d2d2d7] rounded focus:ring-[#0071e3]"
                />
                <span className="text-base">Development services (web development, integrations, etc.)</span>
              </label>
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.serviceTypes.includes("other")}
                  onChange={() => toggleArrayValue("serviceTypes", "other")}
                  className="w-5 h-5 mt-0.5 text-[#0071e3] border-[#d2d2d7] rounded focus:ring-[#0071e3]"
                />
                <span className="text-base">Other services (SEO, marketing, etc.)</span>
              </label>
            </div>

            <div className="space-y-4">
              <label className="block text-base font-medium">
                Can you tell us a bit more about the services you need?
              </label>
              <p className="text-sm text-[#6e6e73]">This helps us match you with the best fitting Experts</p>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="provideServiceInfo"
                  value="yes"
                  checked={formData.provideServiceInfo === "yes"}
                  onChange={(e) => setFormData({ ...formData, provideServiceInfo: e.target.value })}
                  className="w-5 h-5 text-[#0071e3] border-[#d2d2d7] focus:ring-[#0071e3]"
                />
                <span className="text-base">Yes, let&apos;s do it! (1 minute)</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="provideServiceInfo"
                  value="no"
                  checked={formData.provideServiceInfo === "no"}
                  onChange={(e) => setFormData({ ...formData, provideServiceInfo: e.target.value })}
                  className="w-5 h-5 text-[#0071e3] border-[#d2d2d7] focus:ring-[#0071e3]"
                />
                <span className="text-base">No, skip service info</span>
              </label>
            </div>
          </div>
        )}

        {/* Step 3: Design Services */}
        {currentStep === 3 && (
          <div className="space-y-8">
            <h2 className="text-2xl font-medium">Design Services</h2>

            <div className="space-y-4">
              <label className="block text-base font-medium">What design services do you need?</label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.designServices.includes("web-design")}
                    onChange={() => toggleArrayValue("designServices", "web-design")}
                    className="w-5 h-5 mt-0.5 text-[#0071e3] border-[#d2d2d7] rounded focus:ring-[#0071e3]"
                  />
                  <span className="text-base">Web Design (UI/UX)</span>
                </label>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.designServices.includes("graphic-design")}
                    onChange={() => toggleArrayValue("designServices", "graphic-design")}
                    className="w-5 h-5 mt-0.5 text-[#0071e3] border-[#d2d2d7] rounded focus:ring-[#0071e3]"
                  />
                  <span className="text-base">Graphic Design</span>
                </label>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.designServices.includes("design-system")}
                    onChange={() => toggleArrayValue("designServices", "design-system")}
                    className="w-5 h-5 mt-0.5 text-[#0071e3] border-[#d2d2d7] rounded focus:ring-[#0071e3]"
                  />
                  <span className="text-base">Design System Setup</span>
                </label>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.designServices.includes("illustration")}
                    onChange={() => toggleArrayValue("designServices", "illustration")}
                    className="w-5 h-5 mt-0.5 text-[#0071e3] border-[#d2d2d7] rounded focus:ring-[#0071e3]"
                  />
                  <span className="text-base">Illustration</span>
                </label>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.designServices.includes("animation")}
                    onChange={() => toggleArrayValue("designServices", "animation")}
                    className="w-5 h-5 mt-0.5 text-[#0071e3] border-[#d2d2d7] rounded focus:ring-[#0071e3]"
                  />
                  <span className="text-base">Animation</span>
                </label>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.designServices.includes("photography")}
                    onChange={() => toggleArrayValue("designServices", "photography")}
                    className="w-5 h-5 mt-0.5 text-[#0071e3] border-[#d2d2d7] rounded focus:ring-[#0071e3]"
                  />
                  <span className="text-base">Photography/Video</span>
                </label>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.designServices.includes("branding")}
                    onChange={() => toggleArrayValue("designServices", "branding")}
                    className="w-5 h-5 mt-0.5 text-[#0071e3] border-[#d2d2d7] rounded focus:ring-[#0071e3]"
                  />
                  <span className="text-base">Branding & Strategy</span>
                </label>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.designServices.includes("other")}
                    onChange={() => toggleArrayValue("designServices", "other")}
                    className="w-5 h-5 mt-0.5 text-[#0071e3] border-[#d2d2d7] rounded focus:ring-[#0071e3]"
                  />
                  <span className="text-base">Other</span>
                </label>
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Design Assets */}
        {currentStep === 4 && (
          <div className="space-y-8">
            <h2 className="text-2xl font-medium">Design Assets</h2>

            <div className="space-y-4">
              <label className="block text-base font-medium">
                What assets can you provide to the Expert? (optional)
              </label>
              <p className="text-sm text-[#6e6e73]">
                If you can&apos;t provide any of these assets, just press &quot;Next&quot; to continue
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.designAssets.includes("photos")}
                    onChange={() => toggleArrayValue("designAssets", "photos")}
                    className="w-5 h-5 mt-0.5 text-[#0071e3] border-[#d2d2d7] rounded focus:ring-[#0071e3]"
                  />
                  <span className="text-base">Photos/videos</span>
                </label>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.designAssets.includes("copy")}
                    onChange={() => toggleArrayValue("designAssets", "copy")}
                    className="w-5 h-5 mt-0.5 text-[#0071e3] border-[#d2d2d7] rounded focus:ring-[#0071e3]"
                  />
                  <span className="text-base">Written copy</span>
                </label>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.designAssets.includes("logo")}
                    onChange={() => toggleArrayValue("designAssets", "logo")}
                    className="w-5 h-5 mt-0.5 text-[#0071e3] border-[#d2d2d7] rounded focus:ring-[#0071e3]"
                  />
                  <span className="text-base">Logo</span>
                </label>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.designAssets.includes("brand-guidelines")}
                    onChange={() => toggleArrayValue("designAssets", "brand-guidelines")}
                    className="w-5 h-5 mt-0.5 text-[#0071e3] border-[#d2d2d7] rounded focus:ring-[#0071e3]"
                  />
                  <span className="text-base">Brand guidelines (colors, fonts, etc.)</span>
                </label>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.designAssets.includes("wireframes")}
                    onChange={() => toggleArrayValue("designAssets", "wireframes")}
                    className="w-5 h-5 mt-0.5 text-[#0071e3] border-[#d2d2d7] rounded focus:ring-[#0071e3]"
                  />
                  <span className="text-base">Wireframes/sketches</span>
                </label>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.designAssets.includes("design-comps")}
                    onChange={() => toggleArrayValue("designAssets", "design-comps")}
                    className="w-5 h-5 mt-0.5 text-[#0071e3] border-[#d2d2d7] rounded focus:ring-[#0071e3]"
                  />
                  <span className="text-base">Design comps/inspiration</span>
                </label>
              </div>
            </div>
          </div>
        )}

        {/* Step 5: Project Details */}
        {currentStep === 5 && (
          <div className="space-y-8">
            <h2 className="text-2xl font-medium">Project Details</h2>

            <div className="space-y-4">
              <label className="block text-base font-medium">Roughly how many pages do you need built/updated?</label>
              <select
                value={formData.pageCount}
                onChange={(e) => setFormData({ ...formData, pageCount: e.target.value })}
                className="w-full px-4 py-3 border border-[#d2d2d7] rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-[#0071e3] focus:border-transparent"
              >
                <option value="">Please Select</option>
                <option value="1-2">1-2 pages</option>
                <option value="3-5">3-5 pages</option>
                <option value="6-10">6-10 pages</option>
                <option value="11-20">11-20 pages</option>
                <option value="20+">20+ pages</option>
              </select>
              <p className="text-sm text-[#6e6e73]">
                Note: Count template-based pages as one page. For example, if your site has 10 blog posts that all use
                the same page design, the blog would be 1 page, not 10.
              </p>
            </div>

            <div className="space-y-4">
              <label className="block text-base font-medium">
                Is there anything else you want to share about your project? (optional)
              </label>
              <textarea
                value={formData.additionalInfo}
                onChange={(e) => setFormData({ ...formData, additionalInfo: e.target.value })}
                placeholder="Type here..."
                rows={6}
                className="w-full px-4 py-3 border border-[#d2d2d7] rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-[#0071e3] focus:border-transparent resize-none"
              />
            </div>
          </div>
        )}

        {/* Step 6: Work Preferences */}
        {currentStep === 6 && (
          <div className="space-y-8">
            <h2 className="text-2xl font-medium">Work Preferences</h2>

            <div className="space-y-4">
              <label className="block text-base font-medium">
                Do you have a preference for the Expert&apos;s location?
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="locationPreference"
                  value="no-preference"
                  checked={formData.locationPreference === "no-preference"}
                  onChange={(e) => setFormData({ ...formData, locationPreference: e.target.value })}
                  className="w-5 h-5 text-[#0071e3] border-[#d2d2d7] focus:ring-[#0071e3]"
                />
                <span className="text-base">No preference</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="locationPreference"
                  value="certain-country"
                  checked={formData.locationPreference === "certain-country"}
                  onChange={(e) => setFormData({ ...formData, locationPreference: e.target.value })}
                  className="w-5 h-5 text-[#0071e3] border-[#d2d2d7] focus:ring-[#0071e3]"
                />
                <span className="text-base">Yes, I prefer to work with Experts from a certain country</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="locationPreference"
                  value="certain-regions"
                  checked={formData.locationPreference === "certain-regions"}
                  onChange={(e) => setFormData({ ...formData, locationPreference: e.target.value })}
                  className="w-5 h-5 text-[#0071e3] border-[#d2d2d7] focus:ring-[#0071e3]"
                />
                <span className="text-base">Yes, I prefer to work with Experts from certain regions</span>
              </label>
            </div>

            <div className="space-y-4">
              <label className="block text-base font-medium">
                What language do you prefer to communicate with Experts in?
              </label>
              <select
                value={formData.preferredLanguage}
                onChange={(e) => setFormData({ ...formData, preferredLanguage: e.target.value })}
                className="w-full px-4 py-3 border border-[#d2d2d7] rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-[#0071e3] focus:border-transparent"
              >
                <option value="english">English</option>
                <option value="spanish">Spanish</option>
                <option value="french">French</option>
                <option value="german">German</option>
                <option value="other">Other</option>
              </select>
              <p className="text-sm text-[#6e6e73]">
                If Experts in your preferred language are unavailable, we&apos;ll connect you with Experts who speak
                English.
              </p>
            </div>
          </div>
        )}

        {/* Step 7: Timeline & Budget */}
        {currentStep === 7 && (
          <div className="space-y-8">
            <h2 className="text-2xl font-medium">Timeline & Budget</h2>

            <div className="space-y-4">
              <label className="block text-base font-medium">When would you like this project to be finished by?</label>
              <select
                value={formData.timeline}
                onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                className="w-full px-4 py-3 border border-[#d2d2d7] rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-[#0071e3] focus:border-transparent"
              >
                <option value="">Please Select</option>
                <option value="1-2-weeks">1-2 weeks from now</option>
                <option value="4-8-weeks">4-8 weeks from now</option>
                <option value="2-3-months">2-3 months from now</option>
                <option value="3-6-months">3-6 months from now</option>
                <option value="flexible">Flexible</option>
              </select>
            </div>

            <div className="space-y-4">
              <label className="block text-base font-medium">What is your budget for this project? (US Dollars)</label>
              <select
                value={formData.budget}
                onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                className="w-full px-4 py-3 border border-[#d2d2d7] rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-[#0071e3] focus:border-transparent"
              >
                <option value="">Please Select</option>
                <option value="under-2000">Under $2,000</option>
                <option value="2000-5000">$2,000 – $5,000</option>
                <option value="5000-10000">$5,000 – $10,000</option>
                <option value="10000-25000">$10,000 – $25,000</option>
                <option value="25000+">$25,000+</option>
              </select>
              <div className="bg-[#f5f5f7] border-l-4 border-[#0071e3] p-4 rounded">
                <p className="text-sm font-medium mb-2">
                  Note: To maximize your options, we recommend choosing the highest budget amount you would be
                  comfortable paying.
                </p>
                <p className="text-sm text-[#6e6e73]">
                  A higher budget allows us to match you with a wider range of top-quality freelancers and agencies.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Step 8: Personal Info */}
        {currentStep === 8 && (
          <div className="space-y-8">
            <h2 className="text-2xl font-medium">Finally – Tell us about yourself</h2>

            <div className="space-y-4">
              <label className="block text-base font-medium">Full Name</label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <input
                    type="text"
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    className={`w-full px-4 py-3 border rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-[#0071e3] focus:border-transparent ${
                      errors.firstName ? "border-red-500" : "border-[#d2d2d7]"
                    }`}
                  />
                  {errors.firstName && (
                    <p className="mt-2 text-sm text-red-500 flex items-center gap-1">
                      <span className="inline-block w-4 h-4 bg-red-500 text-white rounded-full text-xs leading-4 text-center">
                        !
                      </span>
                      {errors.firstName}
                    </p>
                  )}
                </div>
                <div>
                  <input
                    type="text"
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    className={`w-full px-4 py-3 border rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-[#0071e3] focus:border-transparent ${
                      errors.lastName ? "border-red-500" : "border-[#d2d2d7]"
                    }`}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <label className="block text-base font-medium">Where are you located?</label>
              <select
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className={`w-full px-4 py-3 border rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-[#0071e3] focus:border-transparent ${
                  errors.location ? "border-red-500" : "border-[#d2d2d7]"
                }`}
              >
                <option value="">Country</option>
                <option value="us">United States</option>
                <option value="uk">United Kingdom</option>
                <option value="ca">Canada</option>
                <option value="au">Australia</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="space-y-4">
              <label className="block text-base font-medium">Email Address</label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={`w-full px-4 py-3 border rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-[#0071e3] focus:border-transparent ${
                    errors.email ? "border-red-500" : "border-[#d2d2d7]"
                  }`}
                />
                <input
                  type="email"
                  placeholder="Confirm Email"
                  value={formData.confirmEmail}
                  onChange={(e) => setFormData({ ...formData, confirmEmail: e.target.value })}
                  className={`w-full px-4 py-3 border rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-[#0071e3] focus:border-transparent ${
                    errors.confirmEmail ? "border-red-500" : "border-[#d2d2d7]"
                  }`}
                />
              </div>
            </div>

            <div className="space-y-4">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.agreeToTerms}
                  onChange={(e) => setFormData({ ...formData, agreeToTerms: e.target.checked })}
                  className="w-5 h-5 mt-0.5 text-[#0071e3] border-[#d2d2d7] rounded focus:ring-[#0071e3]"
                />
                <span className="text-base">
                  I agree to{" "}
                  <Link href="/terms" className="text-[#0071e3] hover:underline">
                    Webflow&apos;s Terms of Service
                  </Link>
                </span>
              </label>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex gap-4 mt-12">
          {currentStep > 1 && (
            <button
              onClick={handleBack}
              className="px-8 py-3 bg-[#f5f5f7] text-black rounded-lg text-base font-medium hover:bg-[#e8e8ed] transition-colors"
            >
              Back
            </button>
          )}
          {currentStep < totalSteps ? (
            <button
              onClick={handleNext}
              className="px-8 py-3 bg-[#0071e3] text-white rounded-lg text-base font-medium hover:bg-[#0077ed] transition-colors"
            >
              Next
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="px-8 py-3 bg-[#0071e3] text-white rounded-lg text-base font-medium hover:bg-[#0077ed] transition-colors"
            >
              Submit
            </button>
          )}
        </div>
      </div>

      {/* Right side - Progress Steps */}
      <div className="hidden lg:block w-[600px] bg-[#f5f5f7] p-12">
        <div className="space-y-8 mb-12">
          <div className="space-y-2">
            <div className="text-5xl font-semibold">1</div>
            <div className="text-xl font-medium">Fill out the project form</div>
            <div className="text-base text-[#6e6e73]">Tell us a bit about what you need</div>
          </div>
          <div className="space-y-2">
            <div className="text-5xl font-semibold">2</div>
            <div className="text-xl font-medium">Match with partners</div>
            <div className="text-base text-[#6e6e73]">
              We&apos;ll recommend partners based on your project requirements
            </div>
          </div>
          <div className="space-y-2">
            <div className="text-5xl font-semibold">3</div>
            <div className="text-xl font-medium">Send requests</div>
            <div className="text-base text-[#6e6e73]">
              Kick off the process to meet with partners you&apos;re interested in
            </div>
          </div>
        </div>

        {/* Illustration */}
        <div className="relative">
          <img
            src="/images/design-mode/Screenshot%202025-10-25%20at%2017.06.35.png"
            alt="Partner matching illustration"
            className="w-full h-auto"
          />
        </div>
      </div>
    </div>
  )
}
