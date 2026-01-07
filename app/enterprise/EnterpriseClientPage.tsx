"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import Navigation from "@/components/navigation"
import AppleFooter from "@/components/apple-footer"

export default function EnterpriseClientPage() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalContent, setModalContent] = useState<{
    title: string
    subtitle: string
    description: string
    category: string
  } | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const openModal = (content: { title: string; subtitle: string; description: string; category: string }) => {
    setModalContent(content)
    setIsModalOpen(true)
    document.body.style.overflow = "hidden"
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setModalContent(null)
    document.body.style.overflow = "unset"
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Navigation />

      {/* Sticky Popup Header */}
      <div
        className={`fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-md border-b border-gray-800 transition-all duration-300 ${
          isScrolled ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-12">
            <div className="flex items-center space-x-8">
              <h1 className="text-white text-lg font-medium">Дигитални Решения</h1>
              <nav className="hidden md:flex items-center space-x-6">
                <Link href="/enterprise" className="text-gray-300 hover:text-white text-sm transition-colors">
                  Начало
                </Link>
                <Link href="/enterprise/resources" className="text-gray-300 hover:text-white text-sm transition-colors">
                  Услуги
                </Link>
                <Link
                  href="/enterprise/success-stories"
                  className="text-gray-300 hover:text-white text-sm transition-colors"
                >
                  Проекти
                </Link>
              </nav>
            </div>
            <div className="flex items-center space-x-3">
              <Link
                href="/tell-us-business"
                className="bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors"
              >
                Бизнес Консултация
              </Link>
              <Link
                href="/tell-us-business"
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors"
              >
                Свържете се
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Enterprise Sub-navigation */}
      <div className="bg-black border-b border-gray-800">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-12">
            <div className="flex items-center space-x-8">
              <h1 className="text-white text-lg font-medium">Дигитални Решения</h1>
              <nav className="hidden md:flex items-center space-x-6">
                <Link href="/enterprise" className="text-gray-300 hover:text-white text-sm transition-colors">
                  Начало
                </Link>
                <Link href="/enterprise/resources" className="text-gray-300 hover:text-white text-sm transition-colors">
                  Услуги
                </Link>
                <Link
                  href="/enterprise/success-stories"
                  className="text-gray-300 hover:text-white text-sm transition-colors"
                >
                  Проекти
                </Link>
              </nav>
            </div>
            <div className="flex items-center space-x-3">
              <Link
                href="/tell-us-business"
                className="bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors"
              >
                Бизнес Консултация
              </Link>
              <Link
                href="/tell-us-business"
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors"
              >
                Свържете се
              </Link>
            </div>
          </div>
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            name: "NeXT Хостинг - Дигитални Решения",
            description: "Цялостни дигитални решения за бизнес - уебсайтове, онлайн реклама, бизнес системи",
            url: "https://example.com/enterprise",
            telephone: "+359-XX-XXX-XXXX",
            address: {
              "@type": "PostalAddress",
              addressCountry: "BG",
              addressLocality: "София",
            },
            priceRange: "$$",
            serviceType: [
              "Изработка на уебсайтове",
              "Онлайн реклама",
              "SEO оптимизация",
              "Бизнес системи",
              "Дигитален маркетинг",
            ],
            areaServed: {
              "@type": "Country",
              name: "България",
            },
          }),
        }}
      />

      {/* Hero Section */}
      <section className="bg-black py-20 md:py-32">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 text-center">
          {/* Hero Text */}
          <div className="mb-16">
            <h2 className="text-6xl md:text-8xl lg:text-9xl font-bold leading-none mb-4">
              <span className="bg-gradient-to-r from-pink-400 via-purple-500 to-purple-600 bg-clip-text text-transparent">
                Дигитални.
              </span>
            </h2>
            <h3 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
              Решения за вашия бизнес.
            </h3>
          </div>

          {/* Device Mockups */}
          <div className="relative max-w-6xl mx-auto">
            {/* Main MacBook */}
            <div className="relative z-10 mx-auto max-w-4xl">
              <Image
                src="/images/design-mode/best-dedicated-server-hosting-1300x620-1.jpg"
                alt="Сървърна инфраструктура за бизнес приложения"
                width={1000}
                height={600}
                className="w-full h-auto rounded-lg"
                priority
              />
            </div>

            {/* iPhone - Left */}
            <div className="absolute left-0 top-20 z-20 w-48 md:w-64">
              <Image
                src="/images/design-mode/decarbonizing-process-reuse-parts.jpg.webp"
                alt="Бизнес консултации и дигитална трансформация"
                width={200}
                height={400}
                className="w-full h-auto rounded-lg"
              />
            </div>

            {/* iPad - Right */}
            <div className="absolute right-0 top-32 z-20 w-56 md:w-72">
              <Image
                src="/images/design-mode/clinical-trial-2.jpg.webp"
                alt="Професионални дигитални услуги"
                width={280}
                height={350}
                className="w-full h-auto rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* New Apple Enterprise Description and Navigation Section */}
      <section className="bg-black text-white py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 text-center">
          {/* Description Text */}
          <p className="text-xl md:text-2xl leading-relaxed max-w-5xl mx-auto mb-16">
            Цялостни дигитални решения за вашия бизнес - от изграждане на уебсайт, през онлайн реклама, до бизнес
            системи и автоматизация. Всичко на едно място за успеха на вашата компания.
          </p>

          {/* Category Navigation */}
          <div className="flex justify-center items-center space-x-12 mb-16">
            <button className="text-white text-lg font-medium border-b-2 border-white pb-2">Решения</button>
            <button className="text-gray-400 text-lg font-medium hover:text-white transition-colors">Уебсайтове</button>
            <button className="text-gray-400 text-lg font-medium hover:text-white transition-colors">Реклама</button>
            <button className="text-gray-400 text-lg font-medium hover:text-white transition-colors">Системи</button>
            <button className="text-gray-400 text-lg font-medium hover:text-white transition-colors">Услуги</button>
          </div>

          {/* Innovation Section */}
          <div className="text-left max-w-4xl mx-auto mb-16">
            <h3 className="text-5xl md:text-6xl font-bold mb-8">
              <span className="bg-gradient-to-r from-pink-400 via-purple-500 to-purple-600 bg-clip-text text-transparent">
                Иновации.
              </span>
              <span className="text-white"> За растеж на бизнеса.</span>
            </h3>
            <p className="text-xl text-gray-400 leading-relaxed">
              От професионални уебсайтове до ефективни рекламни кампании и интегрирани бизнес системи - предлагаме
              всичко необходимо за дигиталния успех на вашата компания.
            </p>
          </div>

          {/* Apple Ecosystem showcase section with black container and device displays */}
          <div className="bg-black rounded-3xl p-12 max-w-6xl mx-auto mb-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left side - Text content */}
              <div className="text-left">
                <h4 className="text-lg text-gray-400 mb-4">Дигитална Платформа</h4>
                <h5 className="text-4xl md:text-5xl font-bold text-white leading-tight">
                  Мощна и гъвкава платформа за вашия бизнес.
                </h5>
              </div>

              {/* Right side - Device showcase */}
              <div className="relative">
                {/* Apple Watch */}
                <div className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10">
                  <Image
                    src="/images/design-mode/dot-foods-hero-image-1920x1080.jpg.webp"
                    alt="Логистични и складови системи"
                    width={200}
                    height={200}
                    className="w-32 h-32 md:w-40 md:h-40 rounded-lg object-cover"
                  />
                </div>

                {/* Mac/Laptop Screen */}
                <div className="ml-20 md:ml-24">
                  <Image
                    src="/images/design-mode/decarbonization-sustainability-hero-banner-1920x1080.jpg"
                    alt="Съвременни бизнес решения"
                    width={500}
                    height={300}
                    className="w-full max-w-md h-auto rounded-lg"
                  />
                </div>
              </div>
              <button
                onClick={() =>
                  openModal({
                    title: "Дигитална Платформа",
                    subtitle: "Мощна и гъвкава платформа за вашия бизнес.",
                    description:
                      "От офис до производствения цех, бизнесите които добавят нашите дигитални решения трансформират работните си процеси и се движат напред в индустрията.",
                    category: "Apps",
                  })
                }
                className="absolute bottom-6 right-6 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
              >
                <span className="text-white text-2xl">+</span>
              </button>
            </div>
          </div>

          {/* Apple Intelligence and Vision Pro Sections */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto mb-8">
            {/* Apple Intelligence Section */}
            <div className="relative bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-orange-500/20 rounded-3xl p-8 border border-gradient-to-br from-blue-500/30 via-purple-500/30 to-orange-500/30">
              <div className="text-left mb-8">
                <p className="text-gray-400 text-sm mb-2">Уеб Разработка</p>
                <h4 className="text-3xl md:text-4xl font-bold text-white leading-tight mb-2">Модерни уебсайтове.</h4>
                <h4 className="text-3xl md:text-4xl font-bold text-white leading-tight">Оптимизирани за успех.</h4>
              </div>

              <div className="relative">
                <Image
                  src="/images/design-mode/gea-cafeteria-hero-banner.jpg.webp"
                  alt="Професионални уебсайтове и дигитални решения"
                  width={600}
                  height={400}
                  className="w-full h-auto rounded-lg"
                />
              </div>

              <button className="absolute bottom-6 right-6 w-12 h-12 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center transition-colors">
                <span className="text-white text-2xl">+</span>
              </button>
            </div>

            {/* Apple Vision Pro Section */}
            <div className="relative bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-orange-500/20 rounded-3xl p-8 border border-gradient-to-br from-blue-500/30 via-purple-500/30 to-orange-500/30">
              <div className="text-left mb-8">
                <p className="text-gray-400 text-sm mb-2">Онлайн Реклама</p>
                <h4 className="text-3xl md:text-4xl font-bold text-white leading-tight">
                  Достигнете повече клиенти с ефективна реклама.
                </h4>
              </div>

              <div className="relative">
                <Image
                  src="/images/design-mode/clinical-trial-2.jpg.webp"
                  alt="Дигитален маркетинг и реклама"
                  width={600}
                  height={400}
                  className="w-full h-auto rounded-lg"
                />
              </div>

              <button className="absolute top-6 right-6 w-10 h-10 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center transition-colors">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
              </button>

              <button className="absolute bottom-6 right-6 w-12 h-12 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center transition-colors">
                <span className="text-white text-2xl">+</span>
              </button>
            </div>
          </div>

          {/* Explore Resources Link */}
          <div className="text-left max-w-7xl mx-auto">
            <Link href="/enterprise/resources" className="text-blue-400 hover:text-blue-300 text-lg transition-colors">
              Разгледайте нашите решения и услуги ›
            </Link>
          </div>
        </div>
      </section>

      {/* Productivity Section */}
      <section className="bg-black text-white py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h3 className="text-5xl md:text-6xl font-bold mb-8">
              <span className="bg-gradient-to-r from-pink-400 via-purple-500 to-purple-600 bg-clip-text text-transparent">
                Уебсайтове.
              </span>
              <span className="text-white"> Професионални и ефективни.</span>
            </h3>
            <p className="text-xl text-gray-400 leading-relaxed max-w-4xl mx-auto">
              Създаваме съвременни уебсайтове, онлайн магазини и уеб приложения, които привличат клиенти и увеличават
              продажбите. Всеки проект е изграден с фокус върху потребителското изживяване и бизнес резултатите.
            </p>
          </div>

          {/* Productivity Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {/* Apps Card */}
            <div className="relative bg-gray-900 rounded-3xl p-8 min-h-[400px] flex flex-col">
              <div className="mb-6">
                <p className="text-gray-400 text-sm mb-4">Типове Сайтове</p>
                <h4 className="text-2xl font-bold text-white leading-tight">
                  От визитка до
                  <br />
                  онлайн магазин.
                </h4>
              </div>

              {/* App Icons Grid */}
              <div className="flex-1 flex items-center justify-center">
                <div className="grid grid-cols-3 gap-4">
                  <Image
                    src="/images/design-mode/decarbonization-sustainability-hero-banner-1920x1080.jpg"
                    alt="Корпоративни сайтове"
                    width={60}
                    height={60}
                    className="rounded-xl object-cover"
                  />
                  <Image
                    src="/images/design-mode/gea-cafeteria-hero-banner.jpg.webp"
                    alt="Бизнес сайтове"
                    width={60}
                    height={60}
                    className="rounded-xl object-cover"
                  />
                  <Image
                    src="/images/design-mode/best-dedicated-server-hosting-1300x620-1.jpg"
                    alt="Хостинг решения"
                    width={60}
                    height={60}
                    className="rounded-xl object-cover"
                  />
                  <Image
                    src="/images/design-mode/dot-foods-hero-image-1920x1080.jpg.webp"
                    alt="E-commerce"
                    width={60}
                    height={60}
                    className="rounded-xl object-cover"
                  />
                  <Image
                    src="/images/design-mode/clinical-trial-2.jpg.webp"
                    alt="Професионални услуги"
                    width={60}
                    height={60}
                    className="rounded-xl object-cover"
                  />
                  <Image
                    src="/images/design-mode/decarbonizing-process-reuse-parts.jpg.webp"
                    alt="Консултации"
                    width={60}
                    height={60}
                    className="rounded-xl object-cover"
                  />
                  <div className="w-15 h-15"></div>
                  <Image
                    src="/images/design-mode/gea-cafeteria-hero-banner.jpg.webp"
                    alt="Уеб приложения"
                    width={60}
                    height={60}
                    className="rounded-xl object-cover"
                  />
                </div>
              </div>

              <button
                onClick={() =>
                  openModal({
                    title: "Типове Уебсайтове",
                    subtitle: "От визитка до онлайн магазин.",
                    description:
                      "Създаваме всякакъв вид уебсайтове - от прости визитки и корпоративни сайтове до сложни онлайн магазини и бизнес системи.",
                    category: "Apps",
                  })
                }
                className="absolute bottom-6 right-6 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
              >
                <span className="text-white text-2xl">+</span>
              </button>
            </div>

            {/* Efficiency Card */}
            <div className="relative bg-gradient-to-br from-blue-600 via-blue-500 to-green-400 rounded-3xl p-8 min-h-[400px] flex flex-col">
              <div className="mb-6">
                <p className="text-white/80 text-sm mb-4">Дизайн</p>
                <h4 className="text-2xl font-bold text-white leading-tight">
                  Модерен дизайн
                  <br />
                  който продава.
                </h4>
              </div>

              <div className="flex-1 flex items-center justify-center">
                <Image
                  src="/images/design-mode/decarbonization-sustainability-hero-banner-1920x1080.jpg"
                  alt="Модерен уеб дизайн"
                  width={400}
                  height={300}
                  className="w-full max-w-sm h-auto rounded-lg"
                />
              </div>

              <button
                onClick={() =>
                  openModal({
                    title: "Модерен Дизайн",
                    subtitle: "Който продава.",
                    description:
                      "Създаваме атрактивен и функционален дизайн, който привлича вниманието на потребителите и ги насърчава към действие.",
                    category: "Efficiency",
                  })
                }
                className="absolute bottom-6 right-6 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
              >
                <span className="text-white text-2xl">+</span>
              </button>
            </div>

            {/* Engagement Card */}
            <div className="relative bg-gray-900 rounded-3xl p-8 min-h-[400px] flex flex-col">
              <div className="mb-6">
                <p className="text-gray-400 text-sm mb-4">Клиенти</p>
              </div>

              <div className="flex-1 flex items-center justify-center">
                <div className="text-center">
                  <h4 className="text-4xl font-bold text-white mb-4">
                    Вашите клиенти
                    <br />
                    <span className="inline-flex items-center">
                      <span className="text-red-500 text-5xl mr-2">❤️</span>
                      сайта ви.
                    </span>
                  </h4>
                </div>
              </div>

              <button
                onClick={() =>
                  openModal({
                    title: "Доволни Клиенти",
                    subtitle: "Които се връщат.",
                    description:
                      "Създаваме уебсайтове с отлично потребителско изживяване, което прави клиентите ви щастливи и ги кара да се връщат отново и отново.",
                    category: "Engagement",
                  })
                }
                className="absolute bottom-6 right-6 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
              >
                <span className="text-white text-2xl">+</span>
              </button>
            </div>

            {/* Continuity Card */}
            <div className="relative bg-gradient-to-br from-orange-400 to-pink-400 rounded-3xl p-8 min-h-[400px] flex flex-col">
              <div className="mb-6">
                <p className="text-white/80 text-sm mb-4">Адаптивност</p>
                <h4 className="text-2xl font-bold text-white leading-tight">
                  Работи навсякъде.
                  <br />
                  На всяко устройство.
                </h4>
              </div>

              <div className="flex-1 flex items-center justify-center">
                <Image
                  src="/images/design-mode/clinical-trial-2.jpg.webp"
                  alt="Адаптивен дизайн"
                  width={300}
                  height={250}
                  className="w-full max-w-xs h-auto rounded-lg"
                />
              </div>

              <button
                onClick={() =>
                  openModal({
                    title: "Адаптивен Дизайн",
                    subtitle: "Работи навсякъде.",
                    description:
                      "Всички наши уебсайтове са напълно адаптивни и работят перфектно на всякакви устройства - от мобилни телефони до десктоп компютри.",
                    category: "Continuity",
                  })
                }
                className="absolute bottom-6 right-6 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
              >
                <span className="text-white text-2xl">+</span>
              </button>
            </div>
          </div>

          {/* Navigation and Explore Link */}
          <div className="flex items-center justify-between">
            <Link
              href="/enterprise/productivity"
              className="text-blue-400 hover:text-blue-300 text-lg transition-colors"
            >
              Вижте нашите уеб услуги ›
            </Link>

            <div className="flex items-center space-x-4">
              <button className="w-12 h-12 bg-gray-800 hover:bg-gray-700 rounded-full flex items-center justify-center transition-colors">
                <span className="text-white text-xl">‹</span>
              </button>
              <button className="w-12 h-12 bg-white hover:bg-gray-100 rounded-full flex items-center justify-center transition-colors">
                <span className="text-black text-xl">›</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* IT Section */}
      <section className="bg-black text-white py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h3 className="text-5xl md:text-6xl font-bold mb-8">
              <span className="bg-gradient-to-r from-purple-400 via-purple-500 to-purple-600 bg-clip-text text-transparent">
                Реклама.
              </span>
              <span className="text-white"> Достигнете повече клиенти.</span>
            </h3>
            <p className="text-xl text-gray-400 leading-relaxed max-w-4xl mx-auto">
              Ефективни рекламни кампании в Google, Facebook, Instagram и други платформи. Увеличете видимостта си
              онлайн и привлечете нови клиенти с професионален дигитален маркетинг.
            </p>
          </div>

          {/* IT Security Showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto mb-16">
            {/* MacBook with Touch ID Sign-in */}
            <div className="relative">
              <Image
                src="/images/design-mode/decarbonizing-process-reuse-parts.jpg.webp"
                alt="Професионални рекламни стратегии"
                width={600}
                height={400}
                className="w-full h-auto rounded-lg"
              />
            </div>

            {/* Apple Watch with Face ID Authentication */}
            <div className="relative">
              <Image
                src="/images/design-mode/gea-cafeteria-hero-banner.jpg.webp"
                alt="Таргетирана онлайн реклама"
                width={300}
                height={400}
                className="w-full max-w-sm h-auto mx-auto rounded-lg"
              />
            </div>
          </div>

          {/* IT Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
            {/* Zero-Touch Deployment */}
            <div className="relative bg-gray-900 rounded-3xl p-8 min-h-[300px] flex flex-col">
              <div className="mb-6">
                <p className="text-gray-400 text-sm mb-4">Google Ads</p>
                <h4 className="text-xl font-bold text-white leading-tight">Търсене и дисплей.</h4>
              </div>

              <div className="flex-1 flex items-center justify-center">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-500 rounded-2xl flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                </div>
              </div>

              <button
                onClick={() =>
                  openModal({
                    title: "Google Ads",
                    subtitle: "Търсене и дисплей реклама.",
                    description:
                      "Създаваме и управляваме ефективни рекламни кампании в Google, които привличат клиенти точно когато търсят вашите услуги.",
                    category: "Google Ads",
                  })
                }
                className="absolute bottom-6 right-6 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
              >
                <span className="text-white text-xl">+</span>
              </button>
            </div>

            {/* Device Management */}
            <div className="relative bg-gray-900 rounded-3xl p-8 min-h-[300px] flex flex-col">
              <div className="mb-6">
                <p className="text-gray-400 text-sm mb-4">Facebook & Instagram</p>
                <h4 className="text-xl font-bold text-white leading-tight">Социални медии.</h4>
              </div>

              <div className="flex-1 flex items-center justify-center">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-500 rounded-2xl flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                  </svg>
                </div>
              </div>

              <button
                onClick={() =>
                  openModal({
                    title: "Социални Медии",
                    subtitle: "Facebook и Instagram реклама.",
                    description:
                      "Таргетирани рекламни кампании във Facebook и Instagram, които достигат точно до вашата целева аудитория.",
                    category: "Social Media",
                  })
                }
                className="absolute bottom-6 right-6 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
              >
                <span className="text-white text-xl">+</span>
              </button>
            </div>

            {/* Security */}
            <div className="relative bg-gray-900 rounded-3xl p-8 min-h-[300px] flex flex-col">
              <div className="mb-6">
                <p className="text-gray-400 text-sm mb-4">SEO</p>
                <h4 className="text-xl font-bold text-white leading-tight">Органично класиране.</h4>
              </div>

              <div className="flex-1 flex items-center justify-center">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-500 rounded-2xl flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
                  </svg>
                </div>
              </div>

              <button
                onClick={() =>
                  openModal({
                    title: "SEO Оптимизация",
                    subtitle: "Органично класиране в Google.",
                    description:
                      "Оптимизираме вашия сайт за търсачките, за да се показвате на топ позиции в Google и да привличате органичен трафик.",
                    category: "SEO",
                  })
                }
                className="absolute bottom-6 right-6 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
              >
                <span className="text-white text-xl">+</span>
              </button>
            </div>

            {/* Identity */}
            <div className="relative bg-gray-900 rounded-3xl p-8 min-h-[300px] flex flex-col">
              <div className="mb-6">
                <p className="text-gray-400 text-sm mb-4">Имейл Маркетинг</p>
                <h4 className="text-xl font-bold text-white leading-tight">Директна комуникация.</h4>
              </div>

              <div className="flex-1 flex items-center justify-center">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-500 rounded-2xl flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                  </svg>
                </div>
              </div>

              <button
                onClick={() =>
                  openModal({
                    title: "Имейл Маркетинг",
                    subtitle: "Директна комуникация с клиенти.",
                    description:
                      "Създаваме ефективни имейл кампании, които поддържат връзка с вашите клиенти и увеличават продажбите.",
                    category: "Email",
                  })
                }
                className="absolute bottom-6 right-6 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
              >
                <span className="text-white text-xl">+</span>
              </button>
            </div>

            {/* Integration */}
            <div className="relative bg-gray-900 rounded-3xl p-8 min-h-[300px] flex flex-col">
              <div className="mb-6">
                <p className="text-gray-400 text-sm mb-4">Ремаркетинг</p>
                <h4 className="text-xl font-bold text-white leading-tight">Върнете клиентите.</h4>
              </div>

              <div className="flex-1 flex items-center justify-center">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-500 rounded-2xl flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20 6h-2.18c.11-.31.18-.65.18-1a2.996 2.996 0 0 0-5.5-1.65l-.5.67-.5-.68C10.96 2.54 10.05 2 9 2 7.34 2 6 3.34 6 5c0 .35.07.69.18 1H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-5-2c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zM9 4c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1z" />
                  </svg>
                </div>
              </div>

              <button
                onClick={() =>
                  openModal({
                    title: "Ремаркетинг",
                    subtitle: "Върнете клиентите обратно.",
                    description:
                      "Показваме реклами на хора, които вече са посетили вашия сайт, за да ги мотивираме да завършат покупката.",
                    category: "Remarketing",
                  })
                }
                className="absolute bottom-6 right-6 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
              >
                <span className="text-white text-2xl">+</span>
              </button>
            </div>
          </div>

          {/* Navigation and Explore Link */}
          <div className="flex items-center justify-between">
            <Link href="/enterprise/it" className="text-blue-400 hover:text-blue-300 text-lg transition-colors">
              Вижте рекламните ни услуги ›
            </Link>

            <div className="flex items-center space-x-4">
              <button className="w-12 h-12 bg-gray-800 hover:bg-gray-700 rounded-full flex items-center justify-center transition-colors">
                <span className="text-white text-xl">‹</span>
              </button>
              <button className="w-12 h-12 bg-white hover:bg-gray-100 rounded-full flex items-center justify-center transition-colors">
                <span className="text-black text-xl">›</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Value Section */}
      <section className="bg-black text-white py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h3 className="text-5xl md:text-6xl font-bold mb-8">
              <span className="bg-gradient-to-r from-pink-400 via-purple-500 to-purple-600 bg-clip-text text-transparent">
                Системи.
              </span>
              <span className="text-white"> Автоматизация и ефективност.</span>
            </h3>
          </div>

          {/* Value Benefits List */}
          <div className="max-w-3xl mx-auto mb-12">
            <div className="space-y-8">
              <div className="flex items-center space-x-6">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                  </svg>
                </div>
                <h4 className="text-2xl font-bold text-white">CRM системи за управление на клиенти.</h4>
              </div>

              <div className="flex items-center space-x-6">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                  </svg>
                </div>
                <h4 className="text-2xl font-bold text-white">ERP за управление на ресурси.</h4>
              </div>

              <div className="flex items-center space-x-6">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                  </svg>
                </div>
                <h4 className="text-2xl font-bold text-white">Автоматизация на бизнес процеси.</h4>
              </div>

              <div className="flex items-center space-x-6">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                  </svg>
                </div>
                <h4 className="text-2xl font-bold text-white">Интеграция с външни системи.</h4>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-center space-x-6 mb-16">
            <Link
              href="/tell-us-business"
              className="bg-white text-black px-8 py-3 rounded-full font-medium hover:bg-gray-100 transition-colors"
            >
              Научете повече
            </Link>
            <Link href="/enterprise/financial" className="text-blue-400 hover:text-blue-300 text-lg transition-colors">
              Разгледайте бизнес решенията ›
            </Link>
          </div>

          {/* MacBook Image */}
          <div className="max-w-4xl mx-auto">
            <Image
              src="/images/design-mode/best-dedicated-server-hosting-1300x620-1.jpg"
              alt="Бизнес системи и автоматизация"
              width={800}
              height={400}
              className="w-full h-auto rounded-lg"
            />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-white text-black py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h3 className="text-5xl md:text-6xl font-bold mb-8">
              <span className="bg-gradient-to-r from-pink-400 via-purple-500 to-purple-600 bg-clip-text text-transparent">
                Услуги.
              </span>
              <span className="text-black"> Експертна помощ на всеки етап.</span>
            </h3>
          </div>

          {/* Services List */}
          <div className="max-w-4xl mx-auto mb-12">
            <div className="space-y-6">
              <div className="flex items-center justify-between py-6 border-b border-gray-200">
                <h4 className="text-2xl font-bold text-black">Изграждане на Уебсайтове</h4>
                <button className="text-gray-400 hover:text-black transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M7 10l5 5 5-5z" />
                  </svg>
                </button>
              </div>

              <div className="flex items-center justify-between py-6 border-b border-gray-200">
                <h4 className="text-2xl font-bold text-black">Дигитален Маркетинг</h4>
                <button className="text-gray-400 hover:text-black transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M7 10l5 5 5-5z" />
                  </svg>
                </button>
              </div>

              <div className="flex items-center justify-between py-6 border-b border-gray-200">
                <h4 className="text-2xl font-bold text-black">Бизнес Системи</h4>
                <button className="text-gray-400 hover:text-black transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M7 10l5 5 5-5z" />
                  </svg>
                </button>
              </div>

              <div className="flex items-center justify-between py-6 border-b border-gray-200">
                <h4 className="text-2xl font-bold text-black">Консултации и Поддръжка</h4>
                <button className="text-gray-400 hover:text-black transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M7 10l5 5 5-5z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Explore Link */}
          <div className="text-center">
            <Link href="/enterprise/services" className="text-blue-500 hover:text-blue-600 text-lg transition-colors">
              Разгледайте всички услуги ›
            </Link>
          </div>
        </div>
      </section>

      {/* Get Started Section */}
      <section className="bg-white text-black py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 text-center">
          <h3 className="text-5xl md:text-6xl font-bold mb-8">
            <span className="bg-gradient-to-r from-pink-400 via-purple-500 to-purple-600 bg-clip-text text-transparent">
              Започнете.
            </span>
            <span className="text-black"> Свържете се с нас днес.</span>
          </h3>

          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            Нека обсъдим най-добрите дигитални решения за вашия бизнес.
          </p>

          <Link
            href="/tell-us-business"
            className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-full font-medium transition-colors inline-block"
          >
            Свържете се с нас
          </Link>
        </div>
      </section>

      {/* Apple for Enterprise Footer */}
      <section className="bg-black text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-12">NeXT Дигитални Решения</h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Explore more */}
            <div>
              <h3 className="text-lg font-medium mb-4 text-gray-400">Разгледайте повече</h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/business" className="text-white hover:text-gray-300 transition-colors">
                    Бизнес Решения
                  </Link>
                </li>
                <li>
                  <Link href="/small-business" className="text-white hover:text-gray-300 transition-colors">
                    Малък Бизнес
                  </Link>
                </li>
              </ul>
            </div>

            {/* Shop products */}
            <div>
              <h3 className="text-lg font-medium mb-4 text-gray-400">Нашите услуги</h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/mac" className="text-white hover:text-gray-300 transition-colors">
                    Уебсайтове
                  </Link>
                </li>
                <li>
                  <Link href="/ipad" className="text-white hover:text-gray-300 transition-colors">
                    Онлайн Магазини
                  </Link>
                </li>
                <li>
                  <Link href="/iphone" className="text-white hover:text-gray-300 transition-colors">
                    Дигитална Реклама
                  </Link>
                </li>
                <li>
                  <Link href="/vision" className="text-white hover:text-gray-300 transition-colors">
                    Бизнес Системи
                  </Link>
                </li>
              </ul>
            </div>

            {/* Learn more */}
            <div>
              <h3 className="text-lg font-medium mb-4 text-gray-400">Научете повече</h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/enterprise/success-stories" className="text-white hover:text-gray-300 transition-colors">
                    Успешни Проекти
                  </Link>
                </li>
                <li>
                  <Link href="/enterprise/resources" className="text-white hover:text-gray-300 transition-colors">
                    Ресурси
                  </Link>
                </li>
                <li>
                  <Link href="/financing" className="text-white hover:text-gray-300 transition-colors">
                    Финансиране
                  </Link>
                </li>
                <li>
                  <Link href="/trade-in" className="text-white hover:text-gray-300 transition-colors">
                    Оферти
                  </Link>
                </li>
              </ul>
            </div>

            {/* Log in */}
            <div>
              <h3 className="text-lg font-medium mb-4 text-gray-400">Достъп</h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/business-manager" className="text-white hover:text-gray-300 transition-colors">
                    Бизнес Портал
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer role="contentinfo" className="bg-white">
        <AppleFooter />
      </footer>

      {isModalOpen && modalContent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={closeModal} />

          {/* Modal Content */}
          <div className="relative z-10 max-w-6xl mx-4 bg-black rounded-3xl overflow-hidden">
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-6 right-6 z-20 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
            >
              <span className="text-white text-xl">×</span>
            </button>

            {/* Device Showcase */}
            <div className="relative p-12 pb-8">
              <div className="flex items-center justify-center space-x-8 mb-12">
                {/* MacBook */}
                <div className="relative">
                  <Image
                    src="/images/design-mode/best-dedicated-server-hosting-1300x620-1.jpg"
                    alt="Дигитални решения"
                    width={500}
                    height={300}
                    className="rounded-lg"
                  />
                </div>

                {/* iPhone */}
                <div className="relative">
                  <Image
                    src="/images/design-mode/decarbonizing-process-reuse-parts.jpg.webp"
                    alt="Мобилни решения"
                    width={200}
                    height={400}
                    className="rounded-3xl"
                  />
                </div>

                {/* Apple Watch */}
                <div className="relative">
                  <Image
                    src="/images/design-mode/dot-foods-hero-image-1920x1080.jpg.webp"
                    alt="Бизнес системи"
                    width={200}
                    height={200}
                    className="rounded-lg object-cover w-[200px] h-[200px]"
                  />
                </div>

                {/* iPad */}
                <div className="relative">
                  <Image
                    src="/images/design-mode/clinical-trial-2.jpg.webp"
                    alt="Професионални услуги"
                    width={280}
                    height={350}
                    className="rounded-2xl"
                  />
                </div>
              </div>

              {/* Text Content */}
              <div className="text-center max-w-2xl mx-auto">
                <p className="text-gray-400 text-sm mb-2">{modalContent.title}</p>
                <h3 className="text-4xl font-bold text-white mb-6">{modalContent.subtitle}</h3>
                <p className="text-gray-300 text-lg leading-relaxed">{modalContent.description}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
