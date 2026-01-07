"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import Navigation from "@/components/navigation"
import BulgareFooter from "@/components/apple-footer"
import { Accessibility, PlayCircle, Users, Layers, RefreshCcw } from "lucide-react"
import AccessibilityFeaturesCarousel from "@/components/accessibility-features-carousel"
import AccessibilityResourceCard from "@/components/accessibility-resource-card"
import AccessibleDesignCarousel from "@/components/accessible-design-carousel"
import AccessibilityNewsCard from "@/components/accessibility-news-card"

export default function AccessibilityPage() {
  const [activeSection, setActiveSection] = useState("overview")
  const overviewRef = useRef<HTMLDivElement>(null)
  const featuresRef = useRef<HTMLDivElement>(null)
  const designRef = useRef<HTMLDivElement>(null)
  const resourcesRef = useRef<HTMLDivElement>(null)
  const moreNewsRef = useRef<HTMLDivElement>(null)

  const sections = [
    { id: "overview", label: "Преглед", ref: overviewRef },
    { id: "features", label: "Функции", ref: featuresRef },
  ]

  const handleScroll = () => {
    const scrollPosition = window.scrollY + window.innerHeight / 3 // Offset for better active section detection
    if (moreNewsRef.current && scrollPosition >= moreNewsRef.current.offsetTop) {
      setActiveSection("features") // Assuming "More News" falls under "Features" or a new section
    } else if (resourcesRef.current && scrollPosition >= resourcesRef.current.offsetTop) {
      setActiveSection("features") // Assuming "Resources" falls under "Features" or a new section
    } else if (designRef.current && scrollPosition >= designRef.current.offsetTop) {
      setActiveSection("features") // Assuming "Design" falls under "Features" or a new section
    } else if (featuresRef.current && scrollPosition >= featuresRef.current.offsetTop) {
      setActiveSection("features")
    } else if (overviewRef.current && scrollPosition >= overviewRef.current.offsetTop) {
      setActiveSection("overview")
    }
  }

  useEffect(() => {
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const section = sections.find((s) => s.id === id)
    if (section?.ref.current) {
      const offset = 44 + 44 + 48 // Country selector height + main nav height + secondary nav height
      window.scrollTo({
        top: section.ref.current.offsetTop - offset,
        behavior: "smooth",
      })
    }
  }

  const mustKnowFeatures = [
    {
      title: "VoiceOver",
      description: "Чуйте точно какво има на екрана ви.",
      bgColor: "bg-white",
      textColor: "text-[#1d1d1f]",
    },
    {
      title: "AirPods Pro 2 + Здраве на слуха",
      description: "Настройте функция за слухов апарат от клиничен клас.",
      bgColor: "bg-black",
      textColor: "text-white",
    },
    {
      title: "Музикални хаптици",
      description: "Насладете се на музика със синхронизирани вибрации.",
      bgColor: "bg-[#0071e3]",
      textColor: "text-white",
    },
    {
      title: "Персонален глас",
      description: "Създайте глас, който звучи като вас.",
      bgColor: "bg-white",
      textColor: "text-[#1d1d1f]",
    },
    {
      title: "Live Captions",
      description: "Получавайте субтитри в реално време за всяко аудио.",
      bgColor: "bg-black",
      textColor: "text-white",
    },
    {
      title: "AssistiveTouch",
      description: "Персонализирайте жестове и контроли.",
      bgColor: "bg-[#0071e3]",
      textColor: "text-white",
    },
  ]

  const accessibilityResources = [
    {
      icon: <PlayCircle size={48} strokeWidth={1.5} />,
      title: "Поддръжка Видеоклипове",
      description: "Научете съвети и как да от Bulgare Support в YouTube.",
    },
    {
      icon: <Users size={48} strokeWidth={1.5} />,
      title: "Поддръжка за достъпност",
      description: "Получете помощ с вашите функции или се свържете с експерт.",
    },
    {
      icon: <Accessibility size={48} strokeWidth={1.5} />,
      title: "Помощни технологии",
      description: "Разгледайте устройства на трети страни за зрение, слух и мобилност.",
    },
    {
      icon: <Layers size={48} strokeWidth={1.5} />,
      title: "Ръководства за разработчици",
      description: "Открийте ресурси за създаване на достъпни приложения.",
    },
  ]

  const accessibleDesignStories = [
    {
      imageSrc:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-08-05%20at%2017.10.17-f3lJKh5bz7H4qiKiiSJ1wguCUZR6p1.png",
      imageAlt: "Мъж и жена разглеждат телефон",
      title: "Фотография за всички от The Chicago Lighthouse",
      linkHref: "#",
    },
    {
      imageSrc: "/placeholder.svg?height=400&width=600",
      imageAlt: "Човек използва помощна технология",
      title: "Как Bulgare прави технологиите достъпни за всички",
      linkHref: "#",
    },
    {
      imageSrc: "/placeholder.svg?height=400&width=600",
      imageAlt: "Разнообразна група хора, които си сътрудничат",
      title: "Създаване на приобщаващи продукти",
      linkHref: "#",
    },
    {
      imageSrc: "/placeholder.svg?height=400&width=600",
      imageAlt: "Човек със слухов апарат",
      title: "Иновации за слухови апарати",
      linkHref: "#",
    },
  ]

  const accessibilityNews = [
    {
      imageSrc: "/placeholder.svg?height=96&width=96",
      imageAlt: "iPhone с iOS 26",
      category: "ПРЕССЪОБЩЕНИЕ",
      title: "Bulgare подобрява изживяването с iPhone с iOS 26",
      date: "9 юни 2025 г.",
      linkHref: "#",
    },
    {
      imageSrc: "/placeholder.svg?height=96&width=96",
      imageAlt: "iPhone с функции за достъпност",
      category: "ПРЕССЪОБЩЕНИЕ",
      title: "Bulgare представя мощни функции за достъпност, които идват по-късно тази година",
      date: "13 май 2025 г.",
      linkHref: "#",
    },
    {
      imageSrc: "/placeholder.svg?height=96&width=96",
      imageAlt: "Човек в лабораторна обстановка",
      category: "АКТУАЛИЗАЦИЯ",
      title: "Как Bulgare разработи първото цялостно изживяване за здраве на слуха в света",
      date: "28 октомври 2024 г.",
      linkHref: "#",
    },
    {
      imageSrc: "/placeholder.svg?height=96&width=96",
      imageAlt: "iPhone с нови функции",
      category: "АКТУАЛИЗАЦИЯ",
      title: "Нови функции идват в услугите на Bulgare тази есен",
      date: "11 юни 2024 г.",
      linkHref: "#",
    },
    {
      imageSrc: "/placeholder.svg?height=96&width=96",
      imageAlt: "iPhone с iOS 18",
      category: "ПРЕССЪОБЩЕНИЕ",
      title: "iOS 18 прави iPhone по-личен, способен и интуитивен",
      date: "10 юни 2024 г.",
      linkHref: "#",
    },
    {
      imageSrc: "/placeholder.svg?height=96&width=96",
      imageAlt: "iPad с интелигентни функции",
      category: "ПРЕССЪОБЩЕНИЕ",
      title: "iPadOS 18 представя мощни интелигентни функции",
      date: "9 юни 2024 г.",
      linkHref: "#",
    },
  ]

  return (
    <div className="bg-black text-white min-h-screen">
      <Navigation forceWhite sticky />

      {/* Secondary Navigation */}
      <div className="sticky top-[calc(var(--country-selector-height,44px)+44px)] z-20 bg-black border-b border-gray-800">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex justify-center h-12 items-center">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => scrollToSection(section.id)}
              className={`px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                activeSection === section.id ? "text-white border-b-2 border-white" : "text-gray-400 hover:text-white"
              }`}
            >
              {section.label}
            </button>
          ))}
        </div>
      </div>

      {/* Hero Section */}
      <section
        ref={overviewRef}
        className="relative w-full h-[calc(100vh-var(--country-selector-height,44px)-44px-48px)] flex items-center justify-center text-center overflow-hidden"
      >
        <Image
          src="/images/design-mode/Screenshot%202025-08-05%20at%2017.06.11.png.jpeg"
          alt="Дете използва iPad"
          layout="fill"
          objectFit="cover"
          quality={100}
          className="absolute inset-0 z-0"
        />
        <div className="absolute inset-0 bg-black opacity-30 z-10" /> {/* Dark overlay */}
        <div className="relative z-20 flex flex-col items-center justify-center px-4">
          <div className="relative mb-8">
            <Accessibility size={64} className="text-white" />
            <RefreshCcw size={24} className="absolute bottom-0 right-0 text-white" />
          </div>
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-none max-w-4xl">
            Иновация, достъпна по дизайн.
          </h1>
        </div>
      </section>

      {/* Must-know features section */}
      <section ref={featuresRef} className="py-20 bg-black text-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              Основни функции за зрение, слух, говор, мобилност и когнитивни способности.
            </h2>
            <Link href="#" className="text-[#0071e3] hover:underline text-lg font-medium whitespace-nowrap">
              Разгледайте всички функции &gt;
            </Link>
          </div>
          <AccessibilityFeaturesCarousel features={mustKnowFeatures} />
        </div>
      </section>

      {/* Discover how accessible design makes all the difference section */}
      <section ref={designRef} className="py-20 bg-black text-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-12">
            Открийте как достъпният дизайн прави цялата разлика.
          </h2>
          <AccessibleDesignCarousel stories={accessibleDesignStories} />
        </div>
      </section>

      {/* Explore our accessibility resources section */}
      <section ref={resourcesRef} className="py-20 bg-[#f5f5f7] dark:bg-[#1d1d1f] text-[#1d1d1f] dark:text-[#f5f5f7]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-12 text-center">
            Разгледайте нашите ресурси за достъпност.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {accessibilityResources.map((resource, index) => (
              <AccessibilityResourceCard key={index} {...resource} />
            ))}
          </div>
        </div>
      </section>

      {/* More from Bulgare on accessibility section */}
      <section ref={moreNewsRef} className="py-20 bg-black text-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-12">Още от Bulgare за достъпността.</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
            {accessibilityNews.map((news, index) => (
              <AccessibilityNewsCard key={index} {...news} />
            ))}
          </div>
        </div>
      </section>

      <BulgareFooter />
    </div>
  )
}
