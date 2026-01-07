"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { ChevronDown, ChevronUp, Mail } from "lucide-react"
import { useTheme } from "@/components/theme-provider"
import type { FooterSectionData, FooterBottomContent, BulgareFooterProps } from "@/lib/types"
import Image from "next/image"

interface Props extends BulgareFooterProps {
  footerSections: FooterSectionData[]
  bottomContent?: FooterBottomContent
}

export default function AppleFooterClient({ footerSections, bottomContent, forceLight = false }: Props) {
  const { theme } = useTheme()
  const isDarkMode = forceLight ? false : theme === "dark"

  // State for mobile accordion
  const [openSection, setOpenSection] = useState<string | null>(null)
  const toggleSection = (id: string) => setOpenSection(openSection === id ? null : id)

  // State for newsletter email
  const [email, setEmail] = useState("")
  const [isSubscribing, setIsSubscribing] = useState(false)
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    setIsSubscribing(true)
    // Add your newsletter subscription logic here
    await new Promise((resolve) => setTimeout(resolve, 1000)) // Simulated API call
    console.log("[v0] Newsletter subscription:", email)
    setIsSubscribing(false)
    setEmail("")
    setIsSubscribed(true)
  }

  const sections = Array.isArray(footerSections) ? footerSections : []

  return (
    <footer
      className={`w-full ${isDarkMode ? "bg-[#1d1d1f] text-[#f5f5f7]" : "bg-[#f8f8f8] text-[#1d1d1f]"}`}
      style={{
        fontFamily: "'Roboto Condensed Cyrillic', sans-serif",
      }}
    >
      {/* Newsletter section with red background - constrained to 1200px */}
      <div className="w-full bg-white">
        <div className="max-w-[1200px] mx-auto">
          <div className="bg-[#db232a] py-8 md:py-10 px-4">
            <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-8">
              {/* Left: NEXT logo and text */}
              <div className="flex items-center gap-4 md:gap-6 flex-shrink-0">
                <div className="w-12 h-12 md:w-14 md:h-14 flex-shrink-0">
                  <Image
                    src="/images/next-logo.png"
                    alt="NEXT Logo"
                    width={56}
                    height={56}
                    className="w-full h-full object-contain"
                  />
                </div>
                <h3 className="text-white text-lg md:text-xl font-light leading-tight">
                  Абонирай се за нашите
                  <br />
                  специални оферти
                </h3>
              </div>

              {/* Center: Email input and button */}
              <form onSubmit={handleNewsletterSubmit} className="flex-1 max-w-md">
                <div className="flex gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Твоят E-mail"
                    className="flex-1 px-4 py-2.5 rounded-xl text-[#1d1d1f] placeholder:text-[#6e6e73] focus:outline-none focus:ring-2 focus:ring-white/50"
                    required
                    disabled={isSubscribing}
                  />
                  <button
                    type="submit"
                    className="w-11 h-11 rounded-md hover:bg-white/10 transition-colors flex items-center justify-center flex-shrink-0 disabled:opacity-50"
                    disabled={isSubscribing}
                    aria-label="Subscribe to newsletter"
                  >
                    <Mail className="w-6 h-6 text-white" />
                  </button>
                </div>
                {isSubscribed && (
                  <p className="text-white text-xs mt-2">Абонирахте се успешно за нашите специални оферти.</p>
                )}
              </form>

              {/* Right: Terms text */}
              <div className="md:max-w-xs flex-shrink-0">
                <p className="text-white text-xs leading-relaxed">
                  С абонамента се съгласявате предоставените от Вас лични данни да бъдат обработвани за целите и по
                  начина посочени в{" "}
                  <Link href="/privacy" className="underline hover:no-underline">
                    общите условия
                  </Link>
                  , включително, но не само, за да получавате информация за актуални промоции и други активности на
                  Технополис.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Legal notes - classic Apple style */}
      <div className="w-full bg-white">
        <div className={`max-w-[1200px] mx-auto ${isDarkMode ? "bg-[#1d1d1f]" : "bg-[#f8f8f8]"}`}>
          <div className="max-w-[980px] mx-auto xl:px-12">
            <div className="px-4 pt-8">
              {/* Directory - Desktop view */}
              <div className="hidden md:grid grid-cols-5 gap-x-8 gap-y-6">
                {sections.map((section, idx) => (
                  <div key={section.id} className={`${idx >= 5 ? "mt-4" : ""}`}>
                    <h3 className="text-[22px] font-light mb-3" style={{ color: "#040404" }}>
                      {section.title}
                    </h3>
                    <ul className="space-y-1.5">
                      {section.links.map((link) => (
                        <li key={link.id}>
                          <Link
                            href={link.href}
                            className="hover:underline transition-colors font-light flex items-center gap-3 before:content-['•'] before:text-[#040404]"
                            style={{ fontSize: "15px", color: "#000000" }}
                          >
                            {link.text}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Directory - Mobile view (accordion style) */}
              <div className="md:hidden space-y-2">
                {sections.map((section) => (
                  <div key={section.id} className="border-b border-[#d2d2d7] dark:border-[#424245] last:border-b-0">
                    <button
                      className="w-full py-3 flex justify-between items-center text-[22px] font-light"
                      style={{ color: "#040404" }}
                      onClick={() => toggleSection(section.title)}
                      aria-expanded={openSection === section.title}
                    >
                      {section.title}
                      {openSection === section.title ? (
                        <ChevronUp className="h-4 w-4 text-[#86868b]" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-[#86868b]" />
                      )}
                    </button>
                    {openSection === section.title && (
                      <ul className="py-2 space-y-2 mb-2">
                        {section.links.map((link) => (
                          <li key={link.id}>
                            <Link
                              href={link.href}
                              className="hover:underline transition-colors font-light flex items-center gap-3 before:content-['•'] before:text-[#040404]"
                              style={{ fontSize: "15px", color: "#000000" }}
                            >
                              {link.text}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
            <div className="pb-8"></div>
          </div>
        </div>
      </div>

      {/* Footer bottom section with payment methods, copyright, and social media icons */}
      <div className="bg-white w-full">
        <div className="max-w-[1200px] mx-auto xl:px-12">
          <div className="max-w-[980px] mx-auto px-4 py-4">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-xs">
              {/* Left: Payment methods */}
              <div className="flex items-center gap-2 flex-wrap">
                <Image src="/images/visa-inc.png" alt="Visa" width={60} height={24} className="h-6 w-auto" />
                <Image
                  src="/images/mastercard-logo.png"
                  alt="Mastercard"
                  width={50}
                  height={40}
                  className="h-8 w-auto"
                />
                <Image src="/images/maestro-logo.png" alt="Maestro" width={60} height={40} className="h-8 w-auto" />
                <span className="text-[#0066cc] font-semibold">ePay.bg</span>
                <Image src="/images/google-pay.png" alt="Google Pay" width={50} height={30} className="h-6 w-auto" />
                <Image src="/images/apple-pay.png" alt="Apple Pay" width={50} height={30} className="h-6 w-auto" />
              </div>

              {/* Center: Copyright and legal text */}
              <div className="flex-1 text-[#6e6e73] text-center md:text-left">
                <p className="mb-1">© NEXT. Всички права запазени. Уеб дизайн BeNeXT</p>
                <p className="text-[10px]">
                  This site is protected by reCAPTCHA and the Google Privacy Policy and Terms of Service apply.
                </p>
              </div>

              {/* Right: Social media icons */}
              <div className="flex items-center gap-3">
                <Link href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                  <Image src="/images/facebook.png" alt="Facebook" width={24} height={24} className="w-6 h-6" />
                </Link>
                <Link href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <Image src="/images/instagram.png" alt="Instagram" width={24} height={24} className="w-6 h-6" />
                </Link>
                <Link href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                  <svg className="w-6 h-6 text-red-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </Link>
                <Link href="https://viber.com" target="_blank" rel="noopener noreferrer" aria-label="Viber">
                  <Image src="/images/viber.png" alt="Viber" width={24} height={24} className="w-6 h-6" />
                </Link>
                <Link href="https://tiktok.com" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
                  <Image src="/images/tiktok.png" alt="TikTok" width={24} height={24} className="w-6 h-6" />
                </Link>
                <Link href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <svg className="w-6 h-6 text-[#0077b5]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
