"use client"

import CountrySelector from "@/components/country-selector"
import Navigation from "@/components/navigation"
import BulgareFooter from "@/components/apple-footer"
import Link from "next/link"
import Image from "next/image"
import { ThemeProvider } from "@/components/theme-provider"
import VideoCarousel from "@/components/video-carousel"
import { MagazineCarousel } from "@/components/magazine-carousel"
import { Button } from "@/components/ui/button"
import { Pause } from "lucide-react"
import { useEffect, useState } from "react"

export default function ServicesPage() {
  const [isPlayingMagazines, setIsPlayingMagazines] = useState(true)

  useEffect(() => {
    const body = document.body
    const originalPaddingTop = body.style.paddingTop
    body.style.paddingTop = "0px"

    return () => {
      body.style.paddingTop = originalPaddingTop
    }
  }, [])

  const services = [
    {
      name: "Уеб разработка",
      icon: (
        <div className="w-12 h-12 flex items-center justify-center">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
            />
          </svg>
        </div>
      ),
    },
    {
      name: "Онлайн магазини",
      icon: (
        <div className="w-12 h-12 flex items-center justify-center">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
        </div>
      ),
    },
    {
      name: "CAD дизайн",
      icon: (
        <div className="w-12 h-12 flex items-center justify-center">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
            />
          </svg>
        </div>
      ),
    },
    {
      name: "Маркетинг",
      icon: (
        <div className="w-12 h-12 flex items-center justify-center">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z"
            />
          </svg>
        </div>
      ),
    },
    {
      name: "Мобилни апликации",
      icon: (
        <div className="w-12 h-12 flex items-center justify-center">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
            />
          </svg>
        </div>
      ),
    },
    {
      name: "SEO & Реклама",
      icon: (
        <div className="w-12 h-12 flex items-center justify-center">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
      ),
    },
    {
      name: "Автоматизация",
      icon: (
        <div className="w-12 h-12 flex items-center justify-center">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
            />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </div>
      ),
    },
    {
      name: "ИТ услуги",
      icon: (
        <div className="w-12 h-12 flex items-center justify-center">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>
        </div>
      ),
    },
  ]

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <main className="min-h-screen bg-black text-white">
        <CountrySelector darkMode={true} sticky={false} />
        <Navigation forceBlack={true} sticky={false} />

        {/* Hero Section */}
        <section className="relative min-h-screen">
          {/* Services Icons Row */}
          <div className="pt-4 pb-12">
            <div className="max-w-6xl mx-auto px-6">
              <div className="flex flex-wrap justify-center items-center gap-3 md:gap-6 lg:gap-8">
                {services.map((service) => (
                  <div key={service.name} className="flex flex-col items-center group cursor-pointer">
                    <div className="mb-3 group-hover:scale-105 transition-transform duration-200">{service.icon}</div>
                    <span className="text-xs text-center text-white/80 group-hover:text-white transition-colors duration-200 max-w-[80px]">
                      {service.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Main Hero Content */}
          <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight max-w-5xl">
              Иновации в
              <br />
              дигиталния свят.
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl text-white font-semibold leading-relaxed max-w-4xl mx-auto mb-12">
              Професионална уеб разработка и онлайн магазини с модерен дизайн. CAD проектиране и 3D визуализации за
              индустрията. Дигитален маркетинг, SEO оптимизация и таргетирана реклама. Мобилни приложения за iOS и
              Android. Бизнес автоматизация и софтуерни решения. Каталогови уебсайтове за вашите продукти. Информативни
              корпоративни сайтове. Цялостни ИТ услуги и техническа поддръжка.
            </p>
          </div>

          {/* NeXT One Section */}
          <div style={{ backgroundColor: "#161617" }} className="py-12">
            <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
              <div className="flex items-center mb-6 md:mb-0">
                <div className="mr-4">
                  <Image
                    src="/images/design-mode/next-logo(1).png"
                    alt="NeXT Logo"
                    width={48}
                    height={48}
                    className="w-12 h-12 object-contain"
                  />
                </div>
                <h2 className="text-3xl md:text-4xl font-semibold text-white">One</h2>
              </div>
              <div className="flex-1 text-center md:text-left md:ml-8 mb-6 md:mb-0">
                <p className="text-xl text-white/90">Получете до шест дигитални услуги в един пакет с One.</p>
              </div>
              <Link
                href="/tell-us-business"
                className="bg-white/10 hover:bg-white/20 text-white rounded-full px-6 py-2.5 text-base font-medium transition-all duration-300 border border-white/20 hover:border-white/40"
              >
                Научете повече
              </Link>
            </div>
          </div>

          {/* Video Entertainment Section - First */}
          <section className="bg-white text-white py-0">
            <div className="w-full">
              {/* Main Video */}
              <div className="relative w-full">
                <div className="aspect-video relative overflow-hidden">
                  <video
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/what-does-dassault-systemes-do-1600x698-light-n4AStm6v9jx21EPNkPuOhmNjO8SgCQ.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/20" />
                  <div className="absolute bottom-8 sm:bottom-12 md:bottom-16 left-4 sm:left-8 md:left-12 lg:left-16 right-4 sm:right-8 flex flex-col lg:flex-row lg:items-end lg:justify-start">
                    <div className="text-left mb-4 lg:mb-0 lg:max-w-[60%] xl:max-w-[55%] w-full lg:w-auto">
                      <div className="flex items-center mb-3 sm:mb-4">
                        <Image
                          src="/images/design-mode/next-logo(1).png"
                          alt="NeXT Logo"
                          width={20}
                          height={20}
                          className="w-4 h-4 sm:w-5 sm:h-5 object-contain mr-2"
                        />
                        <span className="text-white text-xs sm:text-sm font-medium mr-3">
                          уеб разработка онлайн магазини
                        </span>
                        <span className="bg-white/20 text-white text-[10px] sm:text-xs px-2 sm:px-3 py-0.5 sm:py-1 rounded-full border border-white/30">
                          Bundle with B1
                        </span>
                      </div>
                      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-1 sm:mb-2 leading-tight">
                        Уеб разработка и онлайн магазини
                        <br />с професионален дизайн.
                      </h2>
                      <p className="text-xs sm:text-sm text-white/90 mb-4 sm:mb-6 lg:mb-0 font-medium tracking-wider">
                        ЕЛЕКТРОННА ТЪРГОВИЯ
                      </p>
                    </div>
                    <div className="flex gap-2 sm:gap-4 lg:ml-8 xl:ml-12 self-start lg:self-end">
                      <Link
                        href="/tell-us-business"
                        className="bg-white text-black rounded-full px-4 py-2 sm:px-6 sm:py-3 text-xs sm:text-base font-medium hover:bg-gray-100 transition-colors duration-300"
                      >
                        Свържете се с нас
                      </Link>
                      <Link
                        href="/tell-us-business"
                        className="bg-transparent border border-white/60 text-white rounded-full px-4 py-2 sm:px-6 sm:py-3 text-xs sm:text-base font-medium hover:bg-white/10 transition-all duration-300"
                      >
                        Научете повече
                      </Link>
                    </div>
                  </div>
                  <button className="absolute bottom-8 right-8 w-12 h-12 bg-black/40 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-black/60 transition-colors duration-300 border border-white/20">
                    <Pause className="w-5 h-5 text-white fill-white" />
                  </button>
                </div>
              </div>
              <VideoCarousel />
            </div>
          </section>

          <section className="bg-white py-12"></section>

          {/* Video Entertainment Section - Second */}
          <section className="bg-white text-white py-0">
            <div className="w-full">
              <div className="relative w-full">
                <div className="aspect-video relative overflow-hidden">
                  <video
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/video-loop-manufacturing-industries-x52ndZfwY6MbpoTbr0Y6K8V3GGtdNS.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/20" />
                  <div className="absolute bottom-8 sm:bottom-12 md:bottom-16 left-4 sm:left-8 md:left-12 lg:left-16 right-4 sm:right-8 flex flex-col lg:flex-row lg:items-end lg:justify-start">
                    <div className="text-left mb-4 lg:mb-0 lg:max-w-[60%] xl:max-w-[55%] w-full lg:w-auto">
                      <div className="flex items-center mb-3 sm:mb-4">
                        <Image
                          src="/images/design-mode/next-logo(1).png"
                          alt="NeXT Logo"
                          width={20}
                          height={20}
                          className="w-4 h-4 sm:w-5 sm:h-5 object-contain mr-2"
                        />
                        <span className="text-white text-xs sm:text-sm font-medium mr-3">
                          уеб разработка онлайн магазини
                        </span>
                        <span className="bg-white/20 text-white text-[10px] sm:text-xs px-2 sm:px-3 py-0.5 sm:py-1 rounded-full border border-white/30">
                          Bundle with B1
                        </span>
                      </div>
                      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-1 sm:mb-2 leading-tight">
                        CAD дизайн и 3D визуализации
                        <br />
                        за вашия бизнес.
                      </h2>
                      <p className="text-xs sm:text-sm text-white/90 mb-4 sm:mb-6 lg:mb-0 font-medium tracking-wider">
                        ИНЖЕНЕРНИ РЕШЕНИЯ
                      </p>
                    </div>
                    <div className="flex gap-2 sm:gap-4 lg:ml-8 xl:ml-12 self-start lg:self-end">
                      <Link
                        href="/tell-us-business"
                        className="bg-white text-black rounded-full px-4 py-2 sm:px-6 sm:py-3 text-xs sm:text-base font-medium hover:bg-gray-100 transition-colors duration-300"
                      >
                        Свържете се с нас
                      </Link>
                      <Link
                        href="/tell-us-business"
                        className="bg-transparent border border-white/60 text-white rounded-full px-4 py-2 sm:px-6 sm:py-3 text-xs sm:text-base font-medium hover:bg-white/10 transition-all duration-300"
                      >
                        Научете повече
                      </Link>
                    </div>
                  </div>
                  <button className="absolute bottom-8 right-8 w-12 h-12 bg-black/40 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-black/60 transition-colors duration-300 border border-white/20">
                    <Pause className="w-5 h-5 text-white fill-white" />
                  </button>
                </div>
              </div>
              <VideoCarousel />
            </div>
          </section>

          <section className="bg-white py-12"></section>

          {/* Video Entertainment Section - Third */}
          <section className="bg-white text-white py-0">
            <div className="w-full">
              <div className="relative w-full">
                <div className="aspect-video relative overflow-hidden">
                  <video
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/video-loop-healthcare-D1uDgFkEmuWXF7UVf1RzhIdR7l31TS.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/20" />
                  <div className="absolute bottom-8 sm:bottom-12 md:bottom-16 left-4 sm:left-8 md:left-12 lg:left-16 right-4 sm:right-8 flex flex-col lg:flex-row lg:items-end lg:justify-start">
                    <div className="text-left mb-4 lg:mb-0 lg:max-w-[60%] xl:max-w-[55%] w-full lg:w-auto">
                      <div className="flex items-center mb-3 sm:mb-4">
                        <Image
                          src="/images/design-mode/next-logo(1).png"
                          alt="NeXT Logo"
                          width={20}
                          height={20}
                          className="w-4 h-4 sm:w-5 sm:h-5 object-contain mr-2"
                        />
                        <span className="text-white text-xs sm:text-sm font-medium mr-3">
                          уеб разработка онлайн магазини
                        </span>
                        <span className="bg-white/20 text-white text-[10px] sm:text-xs px-2 sm:px-3 py-0.5 sm:py-1 rounded-full border border-white/30">
                          Bundle with B1
                        </span>
                      </div>
                      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-1 sm:mb-2 leading-tight">
                        Мобилни приложения и
                        <br />
                        бизнес автоматизация.
                      </h2>
                      <p className="text-xs sm:text-sm text-white/90 mb-4 sm:mb-6 lg:mb-0 font-medium tracking-wider">
                        софтуерни и ит
                      </p>
                    </div>
                    <div className="flex gap-2 sm:gap-4 lg:ml-8 xl:ml-12 self-start lg:self-end">
                      <Link
                        href="/tell-us-business"
                        className="bg-white text-black rounded-full px-4 py-2 sm:px-6 sm:py-3 text-xs sm:text-base font-medium hover:bg-gray-100 transition-colors duration-300"
                      >
                        Свържете се с нас
                      </Link>
                      <Link
                        href="/tell-us-business"
                        className="bg-transparent border border-white/60 text-white rounded-full px-4 py-2 sm:px-6 sm:py-3 text-xs sm:text-base font-medium hover:bg-white/10 transition-all duration-300"
                      >
                        Научете повече
                      </Link>
                    </div>
                  </div>
                  <button className="absolute bottom-8 right-8 w-12 h-12 bg-black/40 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-black/60 transition-colors duration-300 border border-white/20">
                    <Pause className="w-5 h-5 text-white fill-white" />
                  </button>
                </div>
              </div>
              <VideoCarousel />
            </div>
          </section>

          <section className="bg-white py-12"></section>

          {/* New Magazine Section */}
          <section className="bg-white text-black py-12">
            {/* Header content constrained */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
                <div className="mb-6 md:mb-0">
                  <div className="flex items-center mb-2">
                    <Image
                      src="/images/design-mode/next-logo(1).png"
                      alt="NeXT Logo"
                      width={24}
                      height={24}
                      className="w-6 h-6 mr-1.5 object-contain"
                    />
                    <span className="text-xl font-semibold text-black">уеб разработка онлайн магазини</span>
                    <span className="ml-3 bg-orange-100 text-orange-600 text-xs font-medium px-2.5 py-0.5 rounded-full border border-orange-300">
                      cad дизайн маркетинг реклама мобилни апликации
                    </span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-black leading-tight max-w-md">
                    автоматизации seo каталогови уебсайтови информативни уебсайтове и софтуерни и ит
                  </h2>
                </div>
                <div className="flex items-center gap-6 shrink-0">
                  <Button
                    variant="default"
                    className="bg-black text-white hover:bg-gray-800 rounded-full px-6 py-3 text-base font-medium"
                    asChild
                  >
                    <Link href="/tell-us-business">Заявка за оферта</Link>
                  </Button>
                  <Link href="/tell-us-business" className="text-base text-black hover:underline font-medium">
                    Научете повече &gt;
                  </Link>
                </div>
              </div>
            </div>
            {/* MagazineCarousel is now outside the max-width div to allow it to be full-width */}
            <MagazineCarousel isPlaying={isPlayingMagazines} />
          </section>

          {/* DUPLICATE New Magazine Section 1 */}
          <section className="bg-white text-black py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
                <div className="mb-6 md:mb-0">
                  <div className="flex items-center mb-2">
                    <Image
                      src="/images/design-mode/next-logo(1).png"
                      alt="NeXT Logo"
                      width={24}
                      height={24}
                      className="w-6 h-6 mr-1.5 object-contain"
                    />
                    <span className="text-xl font-semibold text-black">уеб разработка онлайн магазини</span>
                    <span className="ml-3 bg-orange-100 text-orange-600 text-xs font-medium px-2.5 py-0.5 rounded-full border border-orange-300">
                      cad дизайн маркетинг реклама мобилни апликации
                    </span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-black leading-tight max-w-md">
                    автоматизации seo каталогови уебсайтови информативни уебсайтове и софтуерни и ит
                  </h2>
                </div>
                <div className="flex items-center gap-6 shrink-0">
                  <Button
                    variant="default"
                    className="bg-black text-white hover:bg-gray-800 rounded-full px-6 py-3 text-base font-medium"
                    asChild
                  >
                    <Link href="/tell-us-business">Заявка за оферта</Link>
                  </Button>
                  <Link href="/tell-us-business" className="text-base text-black hover:underline font-medium">
                    Научете повече &gt;
                  </Link>
                </div>
              </div>
            </div>
            <MagazineCarousel isPlaying={isPlayingMagazines} />
          </section>

          {/* DUPLICATE New Magazine Section 2 */}
          <section className="bg-white text-black py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
                <div className="mb-6 md:mb-0">
                  <div className="flex items-center mb-2">
                    <Image
                      src="/images/design-mode/next-logo(1).png"
                      alt="NeXT Logo"
                      width={24}
                      height={24}
                      className="w-6 h-6 mr-1.5 object-contain"
                    />
                    <span className="text-xl font-semibold text-black">уеб разработка онлайн магазини</span>
                    <span className="ml-3 bg-orange-100 text-orange-600 text-xs font-medium px-2.5 py-0.5 rounded-full border border-orange-300">
                      cad дизайн маркетинг реклама мобилни апликации
                    </span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-black leading-tight max-w-md">
                    автоматизации seo каталогови уебсайтови информативни уебсайтове и софтуерни и ит
                  </h2>
                </div>
                <div className="flex items-center gap-6 shrink-0">
                  <Button
                    variant="default"
                    className="bg-black text-white hover:bg-gray-800 rounded-full px-6 py-3 text-base font-medium"
                    asChild
                  >
                    <Link href="/tell-us-business">Заявка за оферта</Link>
                  </Button>
                  <Link href="/tell-us-business" className="text-base text-black hover:underline font-medium">
                    Научете повече &gt;
                  </Link>
                </div>
              </div>
            </div>
            <MagazineCarousel isPlaying={isPlayingMagazines} />
          </section>

          {/* Final NeXT One Section - Light Theme */}
          <section className="bg-[#f5f5f7] py-20 text-black">
            <div className="max-w-4xl mx-auto text-center px-6">
              <div className="flex items-center justify-center mb-8">
                <Image
                  src="/images/design-mode/next-logo(1).png"
                  alt="NeXT Logo"
                  width={48}
                  height={48}
                  className="w-12 h-12 object-contain mr-3"
                />
                <h2 className="text-4xl md:text-5xl font-semibold text-black">One</h2>
              </div>
              <div className="flex justify-center items-center gap-4 mb-8">
                {services.slice(1, 7).map((service) => (
                  <div key={service.name} className="w-12 h-12 flex items-center justify-center">
                    <div className="[&_svg]:!text-black">{service.icon}</div>
                  </div>
                ))}
              </div>
              <p className="text-2xl mb-8 max-w-2xl mx-auto text-black font-medium">
                Комбинирайте до шест дигитални услуги
                <br />и спестете повече.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
                <Link
                  href="/tell-us-business"
                  className="bg-black text-white rounded-full px-8 py-3 text-base font-medium hover:bg-gray-800 transition-colors duration-300"
                >
                  Изпратете запитване
                </Link>
                <Link href="/tell-us-business" className="text-[#0066cc] hover:underline text-base font-medium">
                  Научете повече →
                </Link>
              </div>
              <div className="text-left max-w-4xl mx-auto space-y-3 text-xs text-[#6e6e73] leading-relaxed">
                <p>
                  <span className="font-medium">1.</span> Само за нови клиенти. 199 лв./месец след безплатния период.
                  Планът се подновява автоматично до отказ. Условията важат.
                </p>
                <p>
                  <span className="font-medium">2.</span> Само за нови клиенти. 299 лв./месец след безплатния период.
                  Планът се подновява автоматично до отказ. Условията важат.
                </p>
                <p>
                  <span className="font-medium">3.</span> Само за нови клиенти. 149 лв./месец след безплатния период.
                  Планът се подновява автоматично до отказ. Условията важат.
                </p>
                <p>
                  <span className="font-medium">4.</span> CAD дизайн услуги изискват специализиран софтуер. Само за нови
                  клиенти. 249 лв./месец след пробния период. Планът се подновява автоматично до отказ. Условията важат.
                </p>
                <p>
                  <span className="font-medium">5.</span> Само за нови клиенти. 399 лв./месец след безплатния период.
                  Планът се подновява автоматично до отказ. Условията важат.
                </p>
                <p>
                  <span className="font-medium">6.</span> Безплатният пробен период на NeXT One включва само услуги,
                  които в момента не използвате чрез безплатен пробен период или абонамент. Планът се подновява
                  автоматично след пробния период до отказ. Прилагат се ограничения и други условия.
                </p>
              </div>
            </div>
          </section>

          {/* Background Image */}
          <div className="absolute inset-0 -z-10">
            <Image
              src="/images/services-hero-scene.png"
              alt="Services background"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-black/40" />
          </div>
        </section>

        {/* White space before footer */}
        <div className="bg-white py-12"></div>

        <div className="bg-white">
          <BulgareFooter forceLight={true} />
        </div>
      </main>
    </ThemeProvider>
  )
}
