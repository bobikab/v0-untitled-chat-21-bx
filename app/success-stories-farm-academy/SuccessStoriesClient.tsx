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
              <h1 className="text-white text-lg font-medium">Farm Academy</h1>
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
              <h1 className="text-white text-lg font-medium">Farm Academy</h1>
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
                src="/images/farm-academy/logo.png"
                alt="Farm Academy Logo"
                width={400}
                height={200}
                className="w-auto h-32"
              />
            </div>
          </div>

          {/* Hero Text */}
          <div className="mb-16">
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight max-w-5xl mx-auto">
              Онлайн магазин за био добавки.
              <br />
              За земеделието с иновация.
            </h2>
          </div>
        </div>

        {/* Hero Image with Watch Film Button */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="relative rounded-3xl overflow-hidden">
            <Image
              src="/images/farm-academy/benefits-grid.png"
              alt="Farm Academy agricultural benefits showcase"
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
              Създадохме онлайн магазин за био добавки за земеделието с уникален дизайн, анимации и свежест. Платформата
              излъчва страст към иновативното земеделие и предлага модерен подход към земеделските решения. Farm Academy
              е дигитална витрина за био продукти, която свързва фермери с качествени земеделски добавки и технологии.
              Разработихме цялостна онлайн платформа с интегриран магазин, интерактивна карта с местоположения и
              динамични анимации, които правят потребителското изживяване уникално и ангажиращо.
            </p>
          </div>

          {/* At a Glance Statistics */}
          <div className="mb-20">
            <h3 className="text-gray-400 text-lg text-center mb-12">Обща информация</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              <div>
                <div className="text-6xl md:text-7xl font-bold text-white mb-4">5</div>
                <p className="text-gray-400 text-lg">Основни категории продукти</p>
              </div>
              <div>
                <div className="text-6xl md:text-7xl font-bold text-white mb-4">
                  24<span className="text-4xl">/7</span>
                </div>
                <p className="text-gray-400 text-lg">Достъп до обучителни материали</p>
              </div>
              <div>
                <div className="text-6xl md:text-7xl font-bold text-white mb-4">100+</div>
                <p className="text-gray-400 text-lg">Партньорски локации</p>
              </div>
            </div>
          </div>

          {/* Testimonial Quote */}
          <div className="bg-gray-900 rounded-3xl p-8 md:p-12 mb-20">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
              <div className="lg:col-span-2">
                <blockquote className="text-white text-xl md:text-2xl leading-relaxed">
                  "Новата платформа ни даде възможността да представим нашите био добавки по уникален начин. Дизайнът е
                  свеж, анимациите са ангажиращи, а цялостното изживяване отразява нашата страст към иновативното
                  земеделие и устойчивостта."
                </blockquote>
              </div>
              <div className="text-right lg:text-left">
                <div className="text-white font-medium text-lg">Георги Димитров</div>
                <div className="text-gray-400 text-sm">Основател, Farm Academy</div>
                <a
                  href="https://farm-academy.eu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-500 hover:text-blue-400 text-sm transition-colors inline-flex items-center mt-2"
                >
                  farm-academy.eu
                  <span className="ml-1">↗</span>
                </a>
              </div>
            </div>
          </div>

          {/* Property Management Section */}
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">Управление на производството.</h2>
            <h3 className="text-4xl md:text-6xl font-bold text-gray-500">Правилно организирано.</h3>
          </div>

          {/* Feature Showcase Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {/* Client Experience Card */}
            <div className="bg-gray-900 rounded-3xl p-8 relative group hover:bg-gray-800 transition-colors cursor-pointer">
              <div className="mb-6">
                <div className="text-gray-400 text-sm mb-4">Обучения</div>
                <div className="w-16 h-16 mb-6">
                  <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
                    <circle cx="32" cy="24" r="12" fill="white" />
                    <path d="M16 52c0-8 7.2-14.4 16-14.4s16 6.4 16 14.4" stroke="white" strokeWidth="2" fill="none" />
                  </svg>
                </div>
                <h3 className="text-white text-2xl md:text-3xl font-bold leading-tight mb-8">
                  Образователни
                  <br />
                  програми онлайн.
                </h3>
              </div>
              <button className="absolute bottom-6 right-6 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors">
                <span className="text-white text-2xl">+</span>
              </button>
            </div>

            {/* Apps Card */}
            <div className="bg-gray-900 rounded-3xl p-8 relative group hover:bg-gray-800 transition-colors cursor-pointer overflow-hidden">
              <Image
                src="/images/farm-academy/product-page.png"
                alt="Farm Academy product page"
                width={600}
                height={400}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="relative z-10 h-full flex flex-col justify-between min-h-[300px]">
                <div>
                  <div className="text-white text-sm mb-4">Продукти</div>
                  <h3 className="text-white text-2xl md:text-3xl font-bold leading-tight mb-8">
                    Земеделски
                    <br />
                    продукти онлайн.
                  </h3>
                </div>
                <button className="self-end w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors">
                  <span className="text-white text-2xl">+</span>
                </button>
              </div>
            </div>

            {/* IT Security Card */}
            <div className="bg-gray-900 rounded-3xl p-8 relative group hover:bg-gray-800 transition-colors cursor-pointer">
              <div className="mb-6">
                <div className="text-gray-400 text-sm mb-4">Консултации</div>
                <div className="w-16 h-16 mb-6">
                  <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
                    <rect x="16" y="20" width="32" height="24" rx="4" stroke="white" strokeWidth="2" fill="none" />
                    <circle cx="26" cy="28" r="3" fill="white" />
                    <circle cx="38" cy="28" r="3" fill="white" />
                    <path d="M26 36c2 2 6 2 12 0" stroke="white" strokeWidth="2" fill="none" />
                  </svg>
                </div>
                <h3 className="text-white text-2xl md:text-3xl font-bold leading-tight mb-8">
                  Експертни
                  <br />
                  съвети.
                </h3>
              </div>
              <button className="absolute bottom-6 right-6 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors">
                <span className="text-white text-2xl">+</span>
              </button>
            </div>

            {/* Support Card */}
            <div className="bg-gray-900 rounded-3xl p-8 relative group hover:bg-gray-800 transition-colors cursor-pointer overflow-hidden">
              <Image
                src="/images/farm-academy/location-map.png"
                alt="Farm Academy location map"
                width={600}
                height={400}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="relative z-10 h-full flex flex-col justify-between min-h-[300px]">
                <div>
                  <div className="text-white text-sm mb-4">Локации</div>
                  <h3 className="text-white text-2xl md:text-3xl font-bold leading-tight mb-8">
                    Карта с
                    <br />
                    партньори.
                  </h3>
                </div>
                <button className="self-end w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors">
                  <span className="text-white text-2xl">+</span>
                </button>
              </div>
            </div>

            {/* Employee Experience Card */}
            <div className="bg-gray-900 rounded-3xl p-8 relative group hover:bg-gray-800 transition-colors cursor-pointer overflow-hidden md:col-span-2 lg:col-span-2">
              <Image
                src="/images/farm-academy/footer-section.png"
                alt="Farm Academy footer with contact information"
                width={800}
                height={400}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="relative z-10 h-full flex flex-col justify-between min-h-[300px]">
                <div>
                  <div className="text-white text-sm mb-4">Контакти</div>
                  <h3 className="text-white text-2xl md:text-3xl font-bold leading-tight mb-8">
                    Лесна комуникация
                    <br />с екипа.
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
                src="/images/farm-academy/benefits-grid.png"
                alt="Farm Academy agricultural benefits showcase"
                width={1200}
                height={600}
                className="w-full h-auto"
              />
            </div>
            <p className="text-gray-400 text-center text-lg">
              Системата обслужва всеки екип в Farm Academy — от производствени линии до администрация и финанси.
            </p>
          </div>

          {/* Results Header */}
          <div className="mb-16">
            <h2 className="text-gray-400 text-lg mb-8">Резултати</h2>
            <h3 className="text-4xl md:text-6xl font-bold text-white leading-tight">Готови за още по-голям успех.</h3>
          </div>

          {/* Success Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <h4 className="text-white text-2xl md:text-3xl font-bold mb-4">Уникален дизайн с анимации,</h4>
              <p className="text-gray-400 text-lg leading-relaxed">
                създаващ незабравимо потребителско изживяване и излъчващ свежест и иновация в земеделския сектор.
              </p>
            </div>
            <div>
              <h4 className="text-white text-2xl md:text-3xl font-bold mb-4">Интерактивна карта с местоположения —</h4>
              <p className="text-gray-400 text-lg leading-relaxed">
                улеснява фермерите да намерят био добавки и консултации в близост до тях.
              </p>
            </div>
            <div>
              <h4 className="text-white text-2xl md:text-3xl font-bold mb-4">
                Платформа, излъчваща страст към земеделието,
              </h4>
              <p className="text-gray-400 text-lg leading-relaxed">
                с модерен подход към иновативните решения и устойчивостта в селското стопанство.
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
                "Farm Academy трансформира начина, по който представяме био добавките за земеделието. Уникалният дизайн,
                свежите анимации и интуитивната навигация създават изживяване, което отразява нашата визия за иновативно
                и устойчиво земеделие в България."
              </blockquote>
            </div>
            <div className="text-right lg:text-left">
              <div className="text-white font-medium text-xl">Георги Димитров</div>
              <div className="text-gray-300 text-lg">Основател, Farm Academy</div>
              <a
                href="https://farm-academy.eu"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 hover:text-blue-400 text-sm transition-colors inline-flex items-center mt-2"
              >
                farm-academy.eu
                <span className="ml-1">↗</span>
              </a>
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
                    src="/images/farm-academy/product-page.png"
                    alt="iPhone showing business apps"
                    width={150}
                    height={300}
                    className="rounded-3xl"
                  />
                </div>

                {/* MacBook */}
                <div className="relative">
                  <Image
                    src="/images/farm-academy/location-map.png"
                    alt="MacBook with colorful desktop and business applications"
                    width={400}
                    height={250}
                    className="rounded-2xl"
                  />
                </div>

                {/* Apple Pencil */}
                <div className="relative">
                  <Image
                    src="/images/farm-academy/logo.png"
                    alt="Apple Pencil"
                    width={20}
                    height={200}
                    className="rounded-full"
                  />
                </div>

                {/* iPad */}
                <div className="relative">
                  <Image
                    src="/images/farm-academy/footer-section.png"
                    alt="iPad displaying business applications"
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
            <div className="bg-gray-900 rounded-3xl p-8 hover:bg-gray-800 transition-colors group cursor-pointer">
              <div className="mb-8">
                {/* Madiks Logo */}
                <div className="flex items-center mb-8">
                  <Image
                    src="/images/design-mode/new-madiks(1).png"
                    alt="Madiks Logo"
                    width={200}
                    height={80}
                    className="h-16 w-auto"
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

            <div className="bg-gray-900 rounded-3xl p-8 hover:bg-gray-800 transition-colors group cursor-pointer">
              <div className="mb-8">
                {/* Nasluka Logo */}
                <div className="mb-8">
                  <Image
                    src="/images/design-mode/nasluka-logo%20%281%29.webp"
                    alt="Nasluka Logo"
                    width={120}
                    height={40}
                    className="h-10 w-auto"
                  />
                </div>
              </div>

              <div className="mb-8">
                <h3 className="text-white text-2xl md:text-3xl font-bold leading-tight mb-8">
                  Дигитална
                  <br />
                  трансформация
                  <br />
                  на бизнеса.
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

            <div className="bg-gray-900 rounded-3xl p-8 hover:bg-gray-800 transition-colors group cursor-pointer">
              <div className="mb-8">
                {/* Hotel Logo/Icon */}
                <div className="mb-8">
                  <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="10" y="15" width="40" height="35" stroke="white" strokeWidth="2" fill="none" />
                    <path d="M10 25h40M10 35h40" stroke="white" strokeWidth="1" />
                    <rect x="20" y="40" width="8" height="10" fill="white" />
                    <circle cx="25" cy="10" r="5" stroke="white" strokeWidth="2" fill="none" />
                    <path d="M15 20h30" stroke="white" strokeWidth="2" />
                  </svg>
                </div>
              </div>

              <div className="mb-8">
                <h3 className="text-white text-2xl md:text-3xl font-bold leading-tight mb-8">
                  Система за
                  <br />
                  управление на
                  <br />
                  хотел.
                </h3>
              </div>

              <Link
                href="/success-stories-aunaturetroyanhotel"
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
