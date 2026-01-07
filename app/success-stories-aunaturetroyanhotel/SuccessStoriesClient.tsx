"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import Navigation from "@/components/navigation"
import AppleFooter from "@/components/apple-footer"
import { Play } from "lucide-react"

export default function SuccessStoriesClient() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-black text-white">
      <Navigation forceBlack={true} />

      {/* Sticky Popup Header */}
      <div
        className={`fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-md border-b border-gray-800 transition-all duration-300 ${
          isScrolled ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-12">
            <div className="flex items-center space-x-8">
              <h1 className="text-white text-lg font-medium">AU NATURE</h1>
              <nav className="hidden md:flex items-center space-x-6">
                <Link href="/business" className="text-gray-300 hover:text-white text-sm transition-colors">
                  Начало
                </Link>
                <Link href="/business/resources" className="text-gray-300 hover:text-white text-sm transition-colors">
                  Решения
                </Link>
                <Link href="/success-stories" className="text-white text-sm font-medium border-b border-white pb-1">
                  Клиенти
                </Link>
              </nav>
            </div>
            <div className="flex items-center space-x-3">
              <Link
                href="/tell-us-business"
                className="bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors"
              >
                Бизнес решения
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

      {/* Apple at Work Sub-navigation */}
      <div className="bg-black border-b border-gray-800">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-12">
            <div className="flex items-center space-x-8">
              <h1 className="text-white text-lg font-medium">AU NATURE</h1>
              <nav className="hidden md:flex items-center space-x-6">
                <Link href="/business" className="text-gray-300 hover:text-white text-sm transition-colors">
                  Начало
                </Link>
                <Link href="/business/resources" className="text-gray-300 hover:text-white text-sm transition-colors">
                  Решения
                </Link>
                <Link href="/success-stories" className="text-white text-sm font-medium border-b border-white pb-1">
                  Клиенти
                </Link>
              </nav>
            </div>
            <div className="flex items-center space-x-3">
              <Link
                href="/tell-us-business"
                className="bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors"
              >
                Бизнес решения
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

      {/* Hero Section */}
      <section className="bg-black py-20 md:py-32">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 text-center">
          <div className="mb-16">
            <div className="inline-flex items-center justify-center mb-8">
              <Image
                src="/images/aunature/logo.jpg"
                alt="AU NATURE Logo"
                width={400}
                height={200}
                className="w-auto h-20"
              />
            </div>
          </div>

          {/* Hero Text */}
          <div className="mb-16">
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight max-w-5xl mx-auto">
              Модерен уеб дизайн.
              <br />
              За спокойствие и елегантност.
            </h2>
          </div>
        </div>

        {/* Hero Image with Watch Film Button */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="relative rounded-3xl overflow-hidden">
            <Image
              src="/images/aunature/mobile-menu.png"
              alt="AU NATURE mobile menu showing outdoor terrace with elegant seating area"
              width={1200}
              height={600}
              className="w-full h-auto"
              priority
            />

            {/* Watch the film button overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <button className="bg-black/70 hover:bg-black/80 backdrop-blur-sm text-white px-8 py-4 rounded-full flex items-center space-x-3 transition-all duration-300 hover:scale-105">
                <Play className="w-6 h-6 fill-white" />
                <span className="text-lg font-medium">Watch the film</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Company Overview Section */}
      <section className="bg-black py-20 md:py-32">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          {/* Company Description */}
          <div className="text-center mb-20">
            <p className="text-white text-xl md:text-2xl leading-relaxed max-w-5xl mx-auto">
              AU NATURE е бутиков хотел, разположен в сърцето на природата близо до Троян. Хотелът се нуждаеше от
              модерна уеб платформа, която да отразява тяхната философия за спокойствие, елегантност и връзка с
              природата, както и да улесни резервациите и комуникацията с гостите. Ние създадохме изчистен и атмосферен
              уебсайт с интуитивна навигация, интегрирана система за резервации и карта с местоположението — всичко това
              с фокус върху естетиката и потребителското изживяване.
            </p>
          </div>

          {/* At a Glance Statistics */}
          <div className="mb-20">
            <h3 className="text-gray-400 text-lg text-center mb-12">Обща информация</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              <div>
                <div className="text-6xl md:text-7xl font-bold text-white mb-4">5</div>
                <p className="text-gray-400 text-lg">Основни секции на сайта</p>
              </div>
              <div>
                <div className="text-6xl md:text-7xl font-bold text-white mb-4">
                  100<span className="text-4xl">%</span>
                </div>
                <p className="text-gray-400 text-lg">Адаптивен дизайн</p>
              </div>
              <div>
                <div className="text-6xl md:text-7xl font-bold text-white mb-4">
                  24<span className="text-4xl">/7</span>
                </div>
                <p className="text-gray-400 text-lg">Онлайн резервации</p>
              </div>
            </div>
          </div>

          {/* Testimonial Quote */}
          <div className="bg-gray-900 rounded-3xl p-8 md:p-12 mb-20">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
              <div className="lg:col-span-2">
                <blockquote className="text-white text-xl md:text-2xl leading-relaxed">
                  "Искахме уебсайт, който да отразява спокойствието и елегантността на нашия хотел. Новата платформа не
                  само изглежда красиво, но и улеснява гостите ни да резервират и да се свържат с нас."
                </blockquote>
              </div>
              <div className="text-right lg:text-left">
                <div className="text-white font-medium text-lg">Silvana Patova</div>
                <div className="text-gray-400 text-sm">Собственик, AU NATURE</div>
                <a
                  href="https://aunature-troyanhotel.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-500 hover:text-blue-400 text-sm transition-colors inline-flex items-center mt-2"
                >
                  aunature-troyanhotel.com
                  <span className="ml-1">↗</span>
                </a>
              </div>
            </div>
          </div>

          {/* Property Management Section */}
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">Модерен уеб дизайн.</h2>
            <h3 className="text-4xl md:text-6xl font-bold text-gray-500">С внимание към детайла.</h3>
          </div>

          {/* Feature Showcase Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {/* Visit Us Card */}
            <div className="bg-gray-900 rounded-3xl p-8 relative group hover:bg-gray-800 transition-colors cursor-pointer overflow-hidden">
              <Image
                src="/images/aunature/visit-us.png"
                alt="AU NATURE visit us section showing location details"
                width={600}
                height={400}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="relative z-10 h-full flex flex-col justify-between min-h-[300px]">
                <div>
                  <div className="text-white text-sm mb-4">Посетете ни</div>
                  <h3 className="text-white text-2xl md:text-3xl font-bold leading-tight mb-8">
                    Детайлна
                    <br />
                    информация за
                    <br />
                    местоположението.
                  </h3>
                </div>
                <button className="self-end w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors">
                  <span className="text-white text-2xl">+</span>
                </button>
              </div>
            </div>

            {/* Location Map Card */}
            <div className="bg-gray-900 rounded-3xl p-8 relative group hover:bg-gray-800 transition-colors cursor-pointer overflow-hidden">
              <Image
                src="/images/aunature/location-map.png"
                alt="AU NATURE location map showing nearby attractions"
                width={600}
                height={400}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="relative z-10 h-full flex flex-col justify-between min-h-[300px]">
                <div>
                  <div className="text-white text-sm mb-4">Карта</div>
                  <h3 className="text-white text-2xl md:text-3xl font-bold leading-tight mb-8">
                    Интерактивна
                    <br />
                    карта с
                    <br />
                    атракции.
                  </h3>
                </div>
                <button className="self-end w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors">
                  <span className="text-white text-2xl">+</span>
                </button>
              </div>
            </div>

            {/* Reservations Card */}
            <div className="bg-gray-900 rounded-3xl p-8 relative group hover:bg-gray-800 transition-colors cursor-pointer">
              <div className="mb-6">
                <div className="text-gray-400 text-sm mb-4">Резервации</div>
                <div className="w-16 h-16 mb-6">
                  <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
                    <rect x="16" y="12" width="32" height="40" rx="4" stroke="white" strokeWidth="2" fill="none" />
                    <path d="M24 20h16M24 28h16M24 36h10" stroke="white" strokeWidth="2" />
                  </svg>
                </div>
                <h3 className="text-white text-2xl md:text-3xl font-bold leading-tight mb-8">
                  Лесна онлайн
                  <br />
                  резервация.
                </h3>
              </div>
              <button className="absolute bottom-6 right-6 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors">
                <span className="text-white text-2xl">+</span>
              </button>
            </div>

            {/* Contact Card */}
            <div className="bg-gray-900 rounded-3xl p-8 relative group hover:bg-gray-800 transition-colors cursor-pointer">
              <div className="mb-6">
                <div className="text-gray-400 text-sm mb-4">Контакт</div>
                <div className="w-16 h-16 mb-6">
                  <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
                    <path
                      d="M16 20c0-4 2-6 6-6h20c4 0 6 2 6 6v24c0 4-2 6-6 6H22c-4 0-6-2-6-6V20z"
                      stroke="white"
                      strokeWidth="2"
                      fill="none"
                    />
                    <path d="M16 24l16 10 16-10" stroke="white" strokeWidth="2" fill="none" />
                  </svg>
                </div>
                <h3 className="text-white text-2xl md:text-3xl font-bold leading-tight mb-8">
                  Бърза
                  <br />
                  комуникация
                  <br />с гостите.
                </h3>
              </div>
              <button className="absolute bottom-6 right-6 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors">
                <span className="text-white text-2xl">+</span>
              </button>
            </div>

            {/* Mobile Experience Card */}
            <div className="bg-gray-900 rounded-3xl p-8 relative group hover:bg-gray-800 transition-colors cursor-pointer overflow-hidden md:col-span-2 lg:col-span-2">
              <Image
                src="/images/aunature/visit-us.png"
                alt="AU NATURE mobile responsive design"
                width={800}
                height={400}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="relative z-10 h-full flex flex-col justify-between min-h-[300px]">
                <div>
                  <div className="text-white text-sm mb-4">Мобилен дизайн</div>
                  <h3 className="text-white text-2xl md:text-3xl font-bold leading-tight mb-8">
                    Перфектно
                    <br />
                    изживяване на
                    <br />
                    всяко устройство.
                  </h3>
                </div>
                <button className="self-end w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors">
                  <span className="text-white text-2xl">+</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="bg-black py-20 md:py-32">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          {/* Hero Image */}
          <div className="mb-16">
            <div className="rounded-3xl overflow-hidden mb-8">
              <Image
                src="/images/aunature/location-map.png"
                alt="AU NATURE location showcasing nearby attractions and amenities"
                width={1200}
                height={600}
                className="w-full h-auto"
              />
            </div>
            <p className="text-gray-400 text-center text-lg">
              Уебсайтът предоставя цялостна информация за хотела, местоположението и начините за резервация.
            </p>
          </div>

          {/* Results Header */}
          <div className="mb-16">
            <h2 className="text-gray-400 text-lg mb-8">Резултати</h2>
            <h3 className="text-4xl md:text-6xl font-bold text-white leading-tight">
              Нова дигитална идентичност за хотела.
            </h3>
          </div>

          {/* Success Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <h4 className="text-white text-2xl md:text-3xl font-bold mb-4">
                Модерен уеб дизайн с естетика и функционалност,
              </h4>
              <p className="text-gray-400 text-lg leading-relaxed">
                който отразява философията на хотела за спокойствие и връзка с природата.
              </p>
            </div>
            <div>
              <h4 className="text-white text-2xl md:text-3xl font-bold mb-4">
                Резервациите са станали по-лесни и по-бързи —
              </h4>
              <p className="text-gray-400 text-lg leading-relaxed">
                гостите могат да резервират директно от уебсайта с няколко клика.
              </p>
            </div>
            <div>
              <h4 className="text-white text-2xl md:text-3xl font-bold mb-4">
                Подобрена видимост онлайн и достъп до информация,
              </h4>
              <p className="text-gray-400 text-lg leading-relaxed">
                привличайки повече гости и улеснявайки комуникацията.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="bg-amber-900/20 py-20 md:py-32">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
            <div className="lg:col-span-2">
              <blockquote className="text-white text-xl md:text-2xl leading-relaxed">
                "Новият уебсайт напълно промени начина, по който се представяме онлайн. Гостите ни казват, че сайтът е
                красив, лесен за използване и ги кара да искат да ни посетят. Имаме правилната платформа, за да
                продължим да растем."
              </blockquote>
            </div>
            <div className="text-right lg:text-left">
              <div className="text-white font-medium text-xl">Петър Георгиев</div>
              <div className="text-gray-300 text-lg">Мениджър, AU NATURE</div>
            </div>
          </div>
        </div>
      </section>

      {/* How to Buy Section */}
      <section className="bg-black py-20 md:py-32">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">Как да започнете</h2>
              <p className="text-gray-300 text-xl leading-relaxed mb-8">
                Тук сме, за да ви помогнем да намерите най-доброто и най-ефективно решение за вашия бизнес.
              </p>
              <Link
                href="/tell-us-business"
                className="text-blue-500 hover:text-blue-400 text-lg font-medium transition-colors inline-flex items-center"
              >
                Свържете се с нас
                <span className="ml-2">›</span>
              </Link>
            </div>
            <div className="relative">
              {/* Device Showcase */}
              <div className="flex items-center justify-center space-x-8">
                {/* iPhone */}
                <div className="relative">
                  <Image
                    src="/images/design-mode/Screenshot%202025-11-05%20at%2015.59.12.png"
                    alt="AU NATURE mobile menu"
                    width={150}
                    height={300}
                    className="rounded-3xl"
                  />
                </div>

                {/* MacBook */}
                <div className="relative">
                  <Image
                    src="/images/design-mode/Screenshot%202025-11-05%20at%2016.00.06(1).png"
                    alt="AU NATURE location map"
                    width={400}
                    height={250}
                    className="rounded-2xl"
                  />
                </div>

                {/* iPad */}
                <div className="relative">
                  <Image
                    src="/images/design-mode/Screenshot%202025-11-05%20at%2016.00.26(1).png"
                    alt="AU NATURE map details"
                    width={200}
                    height={280}
                    className="rounded-2xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* See More Stories Section */}
      <section className="bg-black py-20 md:py-32">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold text-white">Вижте още истории.</h2>
          </div>

          {/* Story Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Nasluka Card */}
            <div className="bg-gray-900 rounded-3xl p-8 hover:bg-gray-800 transition-colors group cursor-pointer">
              <div className="mb-8">
                {/* Nasluka Logo */}
                <div className="flex items-center mb-8">
                  <Image
                    src="/images/design-mode/new-madiks(1).png"
                    alt="Nasluka Logo"
                    width={140}
                    height={50}
                    className="h-12 w-auto"
                  />
                </div>
              </div>

              <div className="mb-8">
                <h3 className="text-white text-2xl md:text-3xl font-bold leading-tight mb-8">
                  Онлайн магазин
                  <br />
                  за риболовни
                  <br />
                  принадлежности.
                </h3>
              </div>

              <Link
                href="/success-stories-nasluka"
                className="text-blue-500 hover:text-blue-400 text-lg font-medium transition-colors inline-flex items-center group-hover:translate-x-1 transition-transform"
              >
                Прочетете историята
                <span className="ml-2">›</span>
              </Link>
            </div>

            {/* Farm Academy Card */}
            <div className="bg-gray-900 rounded-3xl p-8 hover:bg-gray-800 transition-colors group cursor-pointer">
              <div className="mb-8">
                {/* Farm Academy Logo/Icon */}
                <div className="mb-8">
                  <div className="flex items-center space-x-3">
                    <Image
                      src="/images/design-mode/download%20%2853%29.png"
                      alt="Farm Academy"
                      width={40}
                      height={40}
                      className="w-10 h-10"
                    />
                    <span className="text-white text-xl font-medium">Farm Academy</span>
                  </div>
                </div>
              </div>

              <div className="mb-8">
                <h3 className="text-white text-2xl md:text-3xl font-bold leading-tight mb-8">
                  Образователна
                  <br />
                  платформа за
                  <br />
                  земеделие.
                </h3>
              </div>

              <Link
                href="/success-stories-farm-academy"
                className="text-blue-500 hover:text-blue-400 text-lg font-medium transition-colors inline-flex items-center group-hover:translate-x-1 transition-transform"
              >
                Прочетете историята
                <span className="ml-2">›</span>
              </Link>
            </div>

            {/* Hotel Card */}
            <div className="bg-gray-900 rounded-3xl p-8 hover:bg-gray-800 transition-colors group cursor-pointer">
              <div className="mb-8">
                {/* Hotel Logo/Icon */}
                <div className="flex items-center mb-8">
                  <Image
                    src="/images/nasluka/nasluka-logo.webp"
                    alt="Nasluka Logo"
                    width={140}
                    height={50}
                    className="h-12 w-auto"
                  />
                </div>
              </div>

              <div className="mb-8">
                <h3 className="text-white text-2xl md:text-3xl font-bold leading-tight mb-8">
                  Система за
                  <br />
                  риболовни
                  <br />
                  продукти.
                </h3>
              </div>

              <Link
                href="/success-stories-madiks"
                className="text-blue-500 hover:text-blue-400 text-lg font-medium transition-colors inline-flex items-center group-hover:translate-x-1 transition-transform"
              >
                Прочетете историята
                <span className="ml-2">›</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <AppleFooter />
    </div>
  )
}
