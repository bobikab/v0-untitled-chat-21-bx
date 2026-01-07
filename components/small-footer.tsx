"use client"

import Link from "next/link"
import Image from "next/image"

export function SmallFooter() {
  return (
    <div className="bg-white w-full">
      <div className="max-w-[1200px] mx-auto xl:px-12">
        <div className="max-w-[980px] mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-xs">
            {/* Left: Payment methods */}
            <div className="flex items-center gap-2 flex-wrap">
              <Image src="/images/visa-inc.png" alt="Visa" width={60} height={24} className="h-6 w-auto" />
              <Image src="/images/mastercard-logo.png" alt="Mastercard" width={50} height={40} className="h-8 w-auto" />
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
  )
}

export default SmallFooter
