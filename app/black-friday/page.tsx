'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Monitor, Smartphone, Heart, Plug, Home, Laptop, Cable, Camera, Car, Dumbbell, Fan } from 'lucide-react'

export default function BlackFridayPage() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0,
  })
  const [isSticky, setIsSticky] = useState(false)

  useEffect(() => {
    document.body.style.paddingTop = '0'
    document.body.style.overflow = 'visible'
    return () => {
      document.body.style.paddingTop = ''
      document.body.style.overflow = ''
    }
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY
      const bannerHeight = window.innerHeight // full screen banner
      const timerSection = document.getElementById('timer-section')
      const timerHeight = timerSection?.offsetHeight || 0
      
      // Categories should become sticky after banner and timer
      setIsSticky(scrollPosition > bannerHeight + timerHeight)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const products = [
    {
      id: 1,
      name: 'Dell 15 DC15250',
      image: '/dell-laptop.png',
      discount: '-26%',
      specs: [
        'Intel Core 3 100U (0.9/4.7GHz, 10M)',
        'Intel UHD Graphics',
        '16 GB DDR4 2666 MHz',
        '512GB M.2 NVMe SSD',
        '15.6" (39.62 см) Full HD WVA матов с LED подсветка',
        '120 Hz'
      ],
      originalPrice: '999.00',
      discountedPrice: '739.00',
      priceEuro: '377.84',
      hasAccessory: true,
      hasInstallment: true,
    },
    {
      id: 2,
      name: 'Dell Latitude 5450',
      image: '/dell-latitude-laptop.jpg',
      discount: '-26%',
      specs: [
        'Intel Core Ultra 7 155U (1.7/4.8GHz, 12M)',
        'Intel Graphics 4 Core',
        '16 GB DDR5 5600',
        '512GB M.2 NVMe SSD',
        '14" (35.56 см) Full HD+ матов с LED подсветка',
        '36 месеца Dell PS'
      ],
      originalPrice: '2499.00',
      discountedPrice: '1849.00',
      priceEuro: '945.38',
      hasAccessory: true,
      hasInstallment: true,
    },
    {
      id: 3,
      name: 'Dell 15 DC15250',
      image: '/dell-laptop-blue.jpg',
      discount: '-26%',
      specs: [
        'Intel Core i5-1334U (0.9/4.6GHz, 12M)',
        'Intel Iris Xe Graphics',
        '16 GB DDR4 2666 MHz',
        '1TB M.2 NVMe SSD',
        '15.6" (39.62 см) Full HD WVA матов с LED подсветка',
        '120 Hz'
      ],
      originalPrice: '1549.00',
      discountedPrice: '1149.00',
      priceEuro: '587.47',
      hasAccessory: true,
      hasInstallment: true,
    },
    {
      id: 4,
      name: 'Apple MacBook Air 15 2024, Midnight',
      image: '/macbook-air-laptop.jpg',
      discount: '-26%',
      specs: [
        'Apple M3 8C (3.5/4.05GHz, 20M)',
        '10 ядра GPU Metal M3',
        '8 GB LPDDR5',
        '512GB SSD',
        '15.3" (38.86 см) 2880 x 1864 IPS Liquid Retina лъскав с LED подсветка',
        '24 месеца гаранция'
      ],
      originalPrice: '3299.00',
      discountedPrice: '2449.00',
      priceEuro: '1252.15',
      hasAccessory: false,
      hasInstallment: true,
    },
    {
      id: 5,
      name: 'Dell 15 DC15250',
      image: '/dell-laptop-silver.jpg',
      discount: '-25%',
      specs: [
        'Intel Core 3 100U (0.9/4.7GHz, 10M)',
        'Intel UHD Graphics',
        '16 GB DDR4 2666 MHz',
        '512GB M.2 NVMe SSD',
        '15.6" (39.62 см) Full HD WVA матов с LED подсветка',
        '120 Hz'
      ],
      originalPrice: '1299.00',
      discountedPrice: '969.00',
      priceEuro: '495.44',
      hasAccessory: true,
      hasInstallment: true,
    },
    {
      id: 6,
      name: 'HP 15-fc0000nu',
      image: '/hp-laptop.png',
      discount: '-24%',
      specs: [
        'AMD Ryzen 5 7520U (2.8/4.3GHz, 4M)',
        'AMD Radeon 610M',
        '8 GB LPDDR5 5500',
        '1TB M.2 NVMe SSD',
        '15.6" (39.62 см) Full HD матов с WLED подсветка',
        '24 месеца гаранция'
      ],
      originalPrice: '1649.00',
      discountedPrice: '1249.00',
      priceEuro: '638.60',
      hasAccessory: false,
      hasInstallment: true,
    },
  ]

  return (
    <main className="bg-black overflow-visible">
      {/* Banner Section */}
      <section className="w-full h-screen relative">
        <Link
          href="/"
          className="absolute top-4 left-4 z-50 bg-black hover:bg-gray-800 text-white px-3 py-1.5 rounded-md text-sm font-medium transition-colors shadow-lg border border-gray-700"
        >
          ← Към началото
        </Link>

        <Image
          src="/black-friday-banner.png"
          alt="Black Friday Banner"
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
      </section>

      {/* Timer Section with Background */}
      <section
        id="timer-section"
        className="relative w-full pb-12"
        style={{
          backgroundImage: 'url(/timer-bg.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-red-900/60"></div>

        {/* Timer Content */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center px-4">
          {/* Title */}
          <div className="bg-red-600 text-white px-6 py-3 rounded-lg mt-8 mb-8 inline-block shadow-lg">
            <h2 className="text-2xl md:text-3xl font-bold">ОФЕРТИТЕ ИЗТИЧАТ СЛЕД:</h2>
          </div>

          {/* Timer Display */}
          <div className="flex gap-3 md:gap-6 items-center justify-center">
            {/* Hours */}
            <div className="flex flex-col items-center">
              <div className="flex gap-2">
                <div className="bg-red-600 text-white text-3xl md:text-5xl font-bold w-12 md:w-20 h-16 md:h-24 flex items-center justify-center rounded-lg tabular-nums shadow-xl">
                  {String(timeLeft.hours).padStart(2, '0')[0]}
                </div>
                <div className="bg-red-600 text-white text-3xl md:text-5xl font-bold w-12 md:w-20 h-16 md:h-24 flex items-center justify-center rounded-lg tabular-nums shadow-xl">
                  {String(timeLeft.hours).padStart(2, '0')[1]}
                </div>
              </div>
              <span className="text-white text-sm md:text-base font-medium mt-2">часове</span>
            </div>

            {/* Minutes */}
            <div className="flex flex-col items-center">
              <div className="flex gap-2">
                <div className="bg-red-600 text-white text-3xl md:text-5xl font-bold w-12 md:w-20 h-16 md:h-24 flex items-center justify-center rounded-lg tabular-nums shadow-xl">
                  {String(timeLeft.minutes).padStart(2, '0')[0]}
                </div>
                <div className="bg-red-600 text-white text-3xl md:text-5xl font-bold w-12 md:w-20 h-16 md:h-24 flex items-center justify-center rounded-lg tabular-nums shadow-xl">
                  {String(timeLeft.minutes).padStart(2, '0')[1]}
                </div>
              </div>
              <span className="text-white text-sm md:text-base font-medium mt-2">минути</span>
            </div>

            {/* Seconds */}
            <div className="flex flex-col items-center">
              <div className="flex gap-2">
                <div className="bg-red-600 text-white text-3xl md:text-5xl font-bold w-12 md:w-20 h-16 md:h-24 flex items-center justify-center rounded-lg tabular-nums shadow-xl">
                  {String(timeLeft.seconds).padStart(2, '0')[0]}
                </div>
                <div className="bg-red-600 text-white text-3xl md:text-5xl font-bold w-12 md:w-20 h-16 md:h-24 flex items-center justify-center rounded-lg tabular-nums shadow-xl">
                  {String(timeLeft.seconds).padStart(2, '0')[1]}
                </div>
              </div>
              <span className="text-white text-sm md:text-base font-medium mt-2">секунди</span>
            </div>
          </div>
        </div>
      </section>

      {/* Category Navigation Section */}
      <section 
        className={`w-full bg-black shadow-lg transition-all duration-200 ${
          isSticky ? 'fixed top-0 left-0 right-0 z-50' : 'relative z-40'
        }`}
      >
        <div className={isSticky ? 'px-1' : 'px-1 py-4'}>
          {/* Main Categories */}
          <div className="bg-red-600 overflow-x-auto scrollbar-hide">
            <div className="flex items-stretch min-w-max">
              <Link href="/category/tv-gaming" className="flex flex-col items-center justify-center px-6 py-4 hover:bg-red-700 transition-colors border-r border-red-700 min-w-[140px]">
                <Monitor className="w-8 h-8 text-white mb-2" />
                <span className="text-white text-xs md:text-sm font-medium text-center leading-tight">TV, Видео и<br />Gaming</span>
              </Link>
              <Link href="/category/mobile" className="flex flex-col items-center justify-center px-6 py-4 hover:bg-red-700 transition-colors border-r border-red-700 min-w-[140px]">
                <Smartphone className="w-8 h-8 text-white mb-2" />
                <span className="text-white text-xs md:text-sm font-medium text-center leading-tight">Мобилни<br />телефони и...</span>
              </Link>
              <Link href="/category/health-beauty" className="flex flex-col items-center justify-center px-6 py-4 hover:bg-red-700 transition-colors border-r border-red-700 min-w-[140px]">
                <Heart className="w-8 h-8 text-white mb-2" />
                <span className="text-white text-xs md:text-sm font-medium text-center leading-tight">Здраве и<br />красота</span>
              </Link>
              <Link href="/category/small-appliances" className="flex flex-col items-center justify-center px-6 py-4 hover:bg-red-700 transition-colors border-r border-red-700 min-w-[140px]">
                <Plug className="w-8 h-8 text-white mb-2" />
                <span className="text-white text-xs md:text-sm font-medium text-center leading-tight">Малки<br />електроуреди</span>
              </Link>
              <Link href="/category/home-appliances" className="flex flex-col items-center justify-center px-6 py-4 hover:bg-red-700 transition-colors border-r border-red-700 min-w-[140px]">
                <Home className="w-8 h-8 text-white mb-2" />
                <span className="text-white text-xs md:text-sm font-medium text-center leading-tight">Домакински<br />електроуреди</span>
              </Link>
              <Link href="/category/computers" className="flex flex-col items-center justify-center px-6 py-4 hover:bg-red-700 transition-colors border-r border-red-700 min-w-[140px]">
                <Laptop className="w-8 h-8 text-white mb-2" />
                <span className="text-white text-xs md:text-sm font-medium text-center leading-tight">Компютри и<br />периферия</span>
              </Link>
              <Link href="/category/computer-accessories" className="flex flex-col items-center justify-center px-6 py-4 hover:bg-red-700 transition-colors border-r border-red-700 min-w-[140px]">
                <Cable className="w-8 h-8 text-white mb-2" />
                <span className="text-white text-xs md:text-sm font-medium text-center leading-tight">Компютърни<br />аксесоари</span>
              </Link>
              <Link href="/category/photo-video" className="flex flex-col items-center justify-center px-6 py-4 hover:bg-red-700 transition-colors border-r border-red-700 min-w-[140px]">
                <Camera className="w-8 h-8 text-white mb-2" />
                <span className="text-white text-xs md:text-sm font-medium text-center leading-tight">Фото и<br />видеокамери</span>
              </Link>
              <Link href="/category/auto-smart-home" className="flex flex-col items-center justify-center px-6 py-4 hover:bg-red-700 transition-colors border-r border-red-700 min-w-[140px]">
                <Car className="w-8 h-8 text-white mb-2" />
                <span className="text-white text-xs md:text-sm font-medium text-center leading-tight">Авто и Smart<br />home</span>
              </Link>
              <Link href="/category/sports" className="flex flex-col items-center justify-center px-6 py-4 hover:bg-red-700 transition-colors border-r border-red-700 min-w-[140px]">
                <Dumbbell className="w-8 h-8 text-white mb-2" />
                <span className="text-white text-xs md:text-sm font-medium text-center leading-tight">Спорт и<br />свободно време</span>
              </Link>
              <Link href="/category/climate" className="flex flex-col items-center justify-center px-6 py-4 hover:bg-red-700 transition-colors min-w-[140px] rounded-tr-lg">
                <Fan className="w-8 h-8 text-white mb-2" />
                <span className="text-white text-xs md:text-sm font-medium text-center leading-tight">Климатици и<br />отоплители</span>
              </Link>
            </div>
          </div>

          {/* Subcategories */}
          <div className="bg-white border-t border-gray-200">
            <div className="flex items-center">
              <button className="flex-shrink-0 text-gray-400 hover:text-gray-600 px-3 py-4 bg-white z-10">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              
              <div className="flex-1 overflow-x-auto scrollbar-hide">
                <div className="flex items-center min-w-max">
                  <Link href="/category/smartphones" className="px-6 py-4 hover:bg-gray-50 transition-colors border-r border-gray-200">
                    <span className="text-sm font-medium text-gray-900 whitespace-nowrap">Смартфони и мобилни телефони</span>
                  </Link>
                  <Link href="/category/tablets" className="px-6 py-4 hover:bg-gray-50 transition-colors border-r border-gray-200">
                    <span className="text-sm font-medium text-gray-900 whitespace-nowrap">Таблети</span>
                  </Link>
                  <Link href="/category/smartwatches" className="px-6 py-4 hover:bg-gray-50 transition-colors border-r border-gray-200">
                    <span className="text-sm font-medium text-gray-900 whitespace-nowrap">Смарт часовници и фитнес гривни</span>
                  </Link>
                  <Link href="/category/true-wireless" className="px-6 py-4 hover:bg-gray-50 transition-colors border-r border-gray-200">
                    <span className="text-sm font-medium text-gray-900 whitespace-nowrap">True Wireless слушалки</span>
                  </Link>
                  <Link href="/category/audio" className="px-6 py-4 hover:bg-gray-50 transition-colors border-r border-gray-200">
                    <span className="text-sm font-medium text-gray-900 whitespace-nowrap">Аудио слушалки и Bluetooth колонки</span>
                  </Link>
                  <Link href="/category/accessories" className="px-6 py-4 hover:bg-gray-50 transition-colors">
                    <span className="text-sm font-medium text-gray-900 whitespace-nowrap">Аксесоари</span>
                  </Link>
                </div>
              </div>

              <button className="flex-shrink-0 text-gray-400 hover:text-gray-600 px-3 py-4 bg-white z-10">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className={isSticky ? 'h-[152px]' : ''} />

      {/* Product Grid Section */}
      <section 
        className="w-full px-4 py-8"
        style={{
          backgroundImage: 'url(https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-11-16%20at%2002.12.48-NYRIs5nGQ2zoblxthzpIJR2tYVdgzs.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'repeat',
        }}
      >
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 2xl:grid-cols-8 gap-4">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-lg overflow-hidden flex flex-col border-2 border-red-600">
              {/* Discount Badge and Icons */}
              <div className="relative">
                <div className="absolute top-2 left-2 bg-red-600 text-white px-3 py-1 rounded font-bold text-lg z-10">
                  {product.discount}
                  <div className="absolute -bottom-2 left-0 w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-t-[8px] border-t-red-800"></div>
                  <div className="bg-red-800 text-white text-xs px-2 py-0.5 mt-1 text-center">
                    ОТСТЪПКА
                  </div>
                </div>
                
                <div className="absolute top-2 right-2 flex gap-2 z-10">
                  {product.hasInstallment && (
                    <div className="bg-white/90 rounded px-2 py-1 text-xs font-bold flex items-center gap-1">
                      <span className="text-2xl">0%</span>
                      <Image src="/b-logo.jpg" alt="B" width={20} height={20} />
                    </div>
                  )}
                </div>

                {product.hasInstallment && (
                  <div className="absolute top-12 right-2 bg-blue-600 text-white text-xs px-2 py-1 rounded font-medium z-10">
                    купи<br />без лихва
                  </div>
                )}

                {/* Product Image */}
                <div className="relative h-48 bg-white flex items-center justify-center p-4 mt-12">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    width={180}
                    height={180}
                    className="object-contain"
                  />
                </div>

                {/* Accessory Badge */}
                {product.hasAccessory && (
                  <div className="absolute bottom-2 right-2 bg-red-600 text-white text-xs px-3 py-1 rounded font-bold">
                    +АКСЕСОАР
                  </div>
                )}
                
                {/* Accessory Image */}
                {product.hasAccessory && (
                  <div className="absolute bottom-2 left-2 bg-white border-2 border-red-600 rounded p-1">
                    <Image
                      src="/colorful-backpack-on-wooden-table.png"
                      alt="Accessory"
                      width={60}
                      height={60}
                      className="object-contain"
                    />
                  </div>
                )}
              </div>

              {/* Product Info */}
              <div className="p-3 flex-1 flex flex-col">
                <h3 className="font-bold text-sm mb-2">{product.name}</h3>
                
                {/* Specs */}
                <ul className="text-xs space-y-1 mb-3 flex-1">
                  {product.specs.map((spec, index) => (
                    <li key={index} className="flex items-start">
                      <span className="mr-1">•</span>
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>

                {/* Pricing */}
                <div className="border-t pt-3">
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="text-xs line-through text-gray-500">{product.originalPrice} лв</span>
                    <span className="text-xs text-gray-400">|</span>
                    <span className="text-xs line-through text-gray-500">{product.priceEuro} €</span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-red-600">{product.discountedPrice}</span>
                    <span className="text-sm">лв</span>
                    <span className="text-gray-400">|</span>
                    <span className="text-lg font-bold text-red-600">{product.priceEuro}</span>
                    <span className="text-sm">€</span>
                  </div>
                </div>
              </div>

              {/* Buy Button */}
              <button className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 text-lg transition-colors">
                КУПИ СЕГА
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Leasing Banner Section */}
      <section className="w-full px-1 py-8 bg-black">
        <div className="max-w-7xl mx-auto">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/leasing-banner-1-W3WMMlAFAgGQbz6Rt3g2V6AntBNYKw.jpg"
            alt="Black Friday Leasing - Купи на изплащане с карта от ПБ Лични финанси"
            width={1920}
            height={200}
            className="w-full h-auto rounded-lg"
          />
        </div>
      </section>

      {/* Store Locator Section */}
      <section className="w-full bg-black py-12 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <Link href="/stores" className="text-white text-2xl md:text-3xl font-bold hover:underline inline-block">
              Виж Общите условия на кампания "Черен петък" в BeNeXT.bg! 2025 г. &gt;&gt;
            </Link>
          </div>

          {/* Store Locations */}
          <div className="bg-gradient-to-b from-gray-900 to-black rounded-lg p-8">
            <div className="grid md:grid-cols-5 gap-8 items-center">
              {/* Map with Logo */}
              <div className="md:col-span-1 flex items-center justify-center">
                <div className="relative">
                  <svg className="w-48 h-48" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M100 20 L180 60 L180 140 L100 180 L20 140 L20 60 Z" stroke="#666" strokeWidth="2" fill="none"/>
                    <circle cx="100" cy="100" r="30" fill="white"/>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-white font-bold text-xl">BeNeXT.bg</div>
                  </div>
                </div>
              </div>

              {/* Store List */}
              <div className="md:col-span-4">
                <h3 className="text-white text-xl font-bold mb-6">
                  Поръчай онлайн или ела в магазините на BeNeXT.bg:
                </h3>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {/* Store 1 - Varna */}
                  <div className="flex flex-col">
                    <div className="flex items-start gap-2 mb-3">
                      <svg className="w-6 h-6 text-white flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                      </svg>
                      <div>
                        <div className="text-white font-bold">Магазин Варна</div>
                        <div className="text-gray-400 text-sm">Сливница</div>
                      </div>
                    </div>
                    <button className="border-2 border-white text-white px-4 py-2 rounded hover:bg-white hover:text-black transition-colors font-medium">
                      ВИЖ ОЩЕ
                    </button>
                  </div>

                  {/* Store 2 - Sofia */}
                  <div className="flex flex-col">
                    <div className="flex items-start gap-2 mb-3">
                      <svg className="w-6 h-6 text-white flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                      </svg>
                      <div>
                        <div className="text-white font-bold">Магазин София</div>
                        <div className="text-gray-400 text-sm">Мусагеница</div>
                      </div>
                    </div>
                    <button className="border-2 border-white text-white px-4 py-2 rounded hover:bg-white hover:text-black transition-colors font-medium">
                      ВИЖ ОЩЕ
                    </button>
                  </div>

                  {/* Store 3 - Plovdiv */}
                  <div className="flex flex-col">
                    <div className="flex items-start gap-2 mb-3">
                      <svg className="w-6 h-6 text-white flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                      </svg>
                      <div>
                        <div className="text-white font-bold">Магазин Пловдив8</div>
                        <div className="text-gray-400 text-sm">Княгиня Мария Луиза</div>
                      </div>
                    </div>
                    <button className="border-2 border-white text-white px-4 py-2 rounded hover:bg-white hover:text-black transition-colors font-medium">
                      ВИЖ ОЩЕ
                    </button>
                  </div>

                  {/* Store 4 - Burgas */}
                  <div className="flex flex-col">
                    <div className="flex items-start gap-2 mb-3">
                      <svg className="w-6 h-6 text-white flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                      </svg>
                      <div>
                        <div className="text-white font-bold">Магазин Бургас</div>
                        <div className="text-gray-400 text-sm">Братя Миладинови</div>
                      </div>
                    </div>
                    <button className="border-2 border-white text-white px-4 py-2 rounded hover:bg-white hover:text-black transition-colors font-medium">
                      ВИЖ ОЩЕ
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="w-full bg-blue-700 py-4">
        <div className="max-w-7xl mx-auto px-4">
          {/* Footer Navigation */}
          <nav className="flex flex-wrap items-center justify-center gap-4 md:gap-6 mb-3">
            <Link href="/" className="text-white text-sm hover:underline">
              Начало
            </Link>
            <Link href="/stores" className="text-white text-sm hover:underline">
              Магазини
            </Link>
            <Link href="/services" className="text-white text-sm hover:underline">
              Сервизи
            </Link>
            <Link href="/contact" className="text-white text-sm hover:underline">
              Контакти
            </Link>
            <Link href="/reviews" className="text-white text-sm hover:underline">
              Мнения на клиенти
            </Link>
            <Link href="/corporate" className="text-white text-sm hover:underline">
              Корпоративна отговорност
            </Link>
            <Link href="/sitemap" className="text-white text-sm hover:underline">
              Карта на сайта
            </Link>
            <Link href="/blog" className="text-white text-sm hover:underline">
              Блог
            </Link>
          </nav>

          {/* Copyright */}
          <div className="text-center text-white text-sm">
            © Copyright 2025 BeNeXT.bg All Rights Reserved!
          </div>
        </div>
      </footer>
    </main>
  )
}
