import { Suspense } from "react"
import CountrySelector from "@/components/country-selector"
import Navigation from "@/components/navigation"
import DomainSearch from "@/components/domain-search"
import AppleFooter from "@/components/apple-footer"
import Link from "next/link"
import Image from "next/image"
import TvPlusCarousel from "@/components/tv-plus-carousel"
import ServicesCarousel from "@/components/services-carousel"
import FeaturedProductsYellow from "@/components/featured-products-yellow" // Import FeaturedProductsYellow
import HorizontalDealsSection from "@/components/horizontal-deals-section" // Import HorizontalDealsSection
import OrangeDealsSection from "@/components/orange-deals-section" // Import OrangeDealsSection
import CategoryIconsSection from "@/components/category-icons-section" // Import CategoryIconsSection
import CategoryIconsMobile from "@/components/category-icons-mobile" // Import the new mobile-specific category icons component
import BrandsSection from "@/components/brands-section" // Import the new brands section
import FeaturedProductsSection from "@/components/featured-products-section" // Import FeaturedProductsSection
import HomepageProductsSection from "@/components/homepage-products-section" // Import new product section component
import { neon } from "@neondatabase/serverless"
import type { TvShow, Service, HomepageButton } from "@/lib/types"
import type { Metadata } from "next"

export const revalidate = 60

export const metadata: Metadata = {
  title: "NeXT - Софтуерни и Хардуерни Решения | BeNext България",
  description:
    "Открийте иновативния свят на NeXT и разгледайте всичко за софтуерни услуги, уеб разработка, мобилни приложения, персонализиран софтуер, хардуерни продукти и технологични решения. BeNext е водеща софтуерна компания в България.",
  keywords:
    "benext, NeXT, софтуерна компания българия, уеб разработка българия, мобилни приложения българия, персонализиран софтуер българия, SaaS разработка българия, хардуерни продукти българия, ИТ компании българия, най-добра софтуерна компания българия",
  openGraph: {
    title: "NeXT - Софтуерни и Хардуерни Решения | BeNext България",
    description:
      "Открийте иновативния свят на NeXT и разгледайте всичко за софтуерни услуги, уеб разработка, мобилни приложения, персонализиран софтуер и хардуерни продукти.",
    url: "/",
    siteName: "NeXT",
    locale: "bg_BG",
    type: "website",
  },
  alternates: {
    canonical: "/",
  },
}

type ResponsiveHomepageImage = {
  mobileUrl: string
  tabletUrl: string
  desktopUrl: string
  xlUrl: string
  alt: string
  mobileWidth: number
  mobileHeight: number
  tabletWidth: number
  tabletHeight: number
  desktopWidth: number
  desktopHeight: number
  xlWidth: number
  xlHeight: number
}

export default async function Home() {
  let images: Record<string, Partial<ResponsiveHomepageImage>> = {}
  let shows: TvShow[] = []
  let services: Service[] = []
  let buttons: Record<string, HomepageButton> = {} // New: Store buttons

  try {
    const sql = neon(process.env.DATABASE_URL!)
    const imagesData = await sql`
      SELECT section_key, 
             image_url_mobile, image_url_tablet, image_url_desktop, image_url_xl,
             alt_text, 
             mobile_width, mobile_height,
             tablet_width, tablet_height,
             desktop_width, desktop_height,
             xl_width, xl_height
      FROM homepage_images;
    `

    images = imagesData.reduce(
      (acc, img) => {
        acc[img.section_key] = {
          mobileUrl: img.image_url_mobile,
          tabletUrl: img.image_url_tablet,
          desktopUrl: img.image_url_desktop,
          xlUrl: img.image_url_xl,
          alt: img.alt_text,
          mobileWidth: img.mobile_width,
          mobileHeight: img.mobile_height,
          tabletWidth: img.tablet_width,
          tabletHeight: img.tablet_height,
          desktopWidth: img.desktop_width,
          desktopHeight: img.desktop_height,
          xlWidth: img.xl_width,
          xlHeight: img.xl_height,
        }
        return acc
      },
      {} as Record<string, Partial<ResponsiveHomepageImage>>,
    )

    const tvShowsData = await sql`
      SELECT 
        t.show_key, 
        t.title, 
        t.description, 
        t.image_url, 
        t.logo_url, 
        t.tagline, 
        t.cta,
        COALESCE(b.button_text, 'купи сега') as button_text,
        COALESCE(b.button_link, '#') as button_link
      FROM tv_plus_shows t
      LEFT JOIN tvshow_buttons b ON t.show_key = b.show_key
      ORDER BY t.position ASC;
    `
    shows = tvShowsData.map((show: any) => ({
      id: show.show_key,
      title: show.title,
      description: show.description,
      image: show.image_url,
      logo: show.logo_url,
      tagline: show.tagline,
      cta: show.cta,
      button_text: show.button_text,
      button_link: show.button_link,
    }))

    const servicesData = await sql`
      SELECT id, title, subtitle, image_url, background_color, text_color 
      FROM services 
      ORDER BY position ASC;
    `
    services = servicesData.map((service: any) => ({
      id: service.id,
      title: service.title,
      subtitle: service.subtitle,
      image: service.image_url,
      backgroundColor: service.background_color,
      textColor: service.text_color,
    }))

    // New: Fetch button data
    const buttonsData = await sql`
      SELECT id, button_key, text, link, bg_class, text_class, hover_bg_class, border_class, height_class, left_class, right_class, top_class, bottom_class, order_index
      FROM homepage_buttons;
    `
    buttons = buttonsData.reduce(
      (acc, btn) => {
        acc[btn.button_key] = {
          id: btn.id,
          button_key: btn.button_key,
          text: btn.text,
          link: btn.link,
          bg_class: btn.bg_class,
          text_class: btn.text_class,
          hover_bg_class: btn.hover_bg_class,
          border_class: btn.border_class,
          height_class: btn.height_class,
          left_class: btn.left_class,
          right_class: btn.right_class,
          top_class: btn.top_class,
          bottom_class: btn.bottom_class,
          order_index: btn.order_index,
        }
        return acc
      },
      {} as Record<string, HomepageButton>,
    )
  } catch (error) {
    console.error("Failed to fetch page data:", error)
  }

  const getImage = (key: string, defaultValues: Partial<ResponsiveHomepageImage>): ResponsiveHomepageImage => {
    const dbImage = images[key] || {}
    const defaults: ResponsiveHomepageImage = {
      mobileUrl: "/placeholder.svg",
      tabletUrl: "/placeholder.svg",
      desktopUrl: "/placeholder.svg",
      xlUrl: "/placeholder.svg",
      alt: "Placeholder image",
      mobileWidth: 1280,
      mobileHeight: 720,
      tabletWidth: 1920,
      tabletHeight: 1080,
      desktopWidth: 3840,
      desktopHeight: 2160,
      xlWidth: 5120,
      xlHeight: 2880,
    }

    return {
      mobileUrl: dbImage.mobileUrl || defaults.mobileUrl,
      tabletUrl: dbImage.tabletUrl || defaults.tabletUrl,
      desktopUrl: dbImage.desktopUrl || defaults.desktopUrl,
      xlUrl: dbImage.xlUrl || defaults.xlUrl,
      alt: dbImage.alt || defaults.alt,
      mobileWidth: dbImage.mobileWidth || defaults.mobileWidth,
      mobileHeight: dbImage.mobileHeight || defaults.mobileHeight,
      tabletWidth: dbImage.tabletWidth || defaults.tabletWidth,
      tabletHeight: dbImage.tabletHeight || defaults.tabletHeight,
      desktopWidth: dbImage.desktopWidth || defaults.desktopWidth,
      desktopHeight: dbImage.desktopHeight || defaults.desktopHeight,
      xlWidth: dbImage.xlWidth || defaults.xlWidth,
      xlHeight: dbImage.xlHeight || defaults.xlHeight,
    }
  }

  // Helper function to get button data
  const getButton = (key: string, defaultText: string, defaultLink = "#", defaultClasses = ""): HomepageButton => {
    const dbButton = buttons[key]
    return {
      id: dbButton?.id || 0, // Placeholder ID
      button_key: key,
      text: dbButton?.text || defaultText,
      link: dbButton?.link || defaultLink,
      bg_class: dbButton?.bg_class || "",
      text_class: dbButton?.text_class || "",
      hover_bg_class: dbButton?.hover_bg_class || "",
      border_class: dbButton?.border_class || "",
      height_class: dbButton?.height_class || "",
      left_class: dbButton?.left_class || "",
      right_class: dbButton?.right_class || "",
      top_class: dbButton?.top_class || "",
      bottom_class: dbButton?.bottom_class || "",
      order_index: dbButton?.order_index || 0,
    }
  }

  const bulgareDomainBanner = getImage("bulgare_domain_banner", { alt: "Bulgare Domain features" })
  const ecloudBanner = getImage("ecloud_banner", { alt: "eCloud family" })
  const ebuildBanner = getImage("ebuild_banner", { alt: "eBuild Platform" })

  const promoDefaults = {
    mobileWidth: 1080,
    mobileHeight: 1080,
    tabletWidth: 1500,
    tabletHeight: 1500,
    desktopWidth: 2000,
    desktopHeight: 2000,
    xlWidth: 2500,
    xlHeight: 2500,
  }

  const mariaAiPromo = getImage("maria_ai_promo", { ...promoDefaults, alt: "Maria AI" })
  const intelligenceDealsPromo = getImage("intelligence_deals_promo", { ...promoDefaults, alt: "Intelligence deals" })
  const bsystemsPromo = getImage("bsystems_promo", { ...promoDefaults, alt: "bSystems in Sky Blue" })
  const hardwarePromo = getImage("hardware_promo", { ...promoDefaults, alt: "Multiple Hardware devices" })
  const appsPromo = getImage("apps_promo", { ...promoDefaults, alt: "Apps with Pencil" })
  const servicesPlusBannerImage = getImage("services_plus_banner", { ...promoDefaults, alt: "Services+ shows" })

  const servicesPlusLogo = getImage("services_plus_logo", {
    alt: "Services+ logo",
    mobileWidth: 90,
    mobileHeight: 30,
    tabletWidth: 90,
    tabletHeight: 30,
    desktopWidth: 90,
    desktopHeight: 30,
    xlWidth: 90,
    xlHeight: 30,
  })

  const domainSearchBackground = getImage("domain_search_background", {
    alt: "Domain search background",
    mobileWidth: 768,
    mobileHeight: 300,
    tabletWidth: 1024,
    tabletHeight: 350,
    desktopWidth: 1440,
    desktopHeight: 400,
    xlWidth: 1920,
    xlHeight: 500,
  })

  const ResponsiveImage = ({
    image,
    priority = false,
  }: {
    image: ResponsiveHomepageImage
    priority?: boolean
  }) => (
    <>
      {/* XL Screens (2xl breakpoint: 1536px) */}
      <Image
        src={image.xlUrl || "/placeholder.svg"}
        alt={image.alt}
        fill // Use fill to cover the parent container
        style={{ objectFit: "cover" }} // Ensure the image covers the area
        className="hidden 2xl:block" // Only display for XL screens
        priority={priority}
      />
      {/* Desktop Screens (lg breakpoint: 1024px) */}
      <Image
        src={image.desktopUrl || "/placeholder.svg"}
        alt={image.alt}
        fill // Use fill to cover the parent container
        style={{ objectFit: "cover" }} // Ensure the image covers the area
        className="hidden lg:block 2xl:hidden" // Only display for desktop screens
        priority={priority}
      />
      {/* Tablet Screens (md breakpoint: 768px) */}
      <Image
        src={image.tabletUrl || "/placeholder.svg"}
        alt={image.alt}
        fill // Use fill to cover the parent container
        style={{ objectFit: "cover" }} // Ensure the image covers the area
        className="hidden md:block lg:hidden" // Only display for tablet screens
        priority={priority}
      />
      {/* Mobile Screens */}
      <Image
        src={image.mobileUrl || "/placeholder.svg"}
        alt={image.alt}
        fill // Use fill to cover the parent container
        style={{ objectFit: "cover" }} // Ensure the image covers the area
        className="block md:hidden" // Only display for mobile screens
        priority={priority}
      />
    </>
  )

  // Get button data
  const bulgareDomainLearnMoreBtn = getButton(
    "bulgare_domain_learn_more",
    "Научи повече",
    "#",
    "bg-white text-[#1d1d1f] hover:bg-opacity-90",
  )
  const ecloudLearnMoreBtn = getButton(
    "ecloud_learn_more",
    "Научи повече",
    "#",
    "bg-[#0071e3] text-white hover:bg-[#0077ed]",
  )
  const ecloudShopBtn = getButton(
    "ecloud_shop",
    "Купи",
    "#",
    "text-[#0071e3] hover:bg-[#f5f5f7] border border-[#d2d2d7]",
  )
  const ebuildLearnMoreBtn = getButton(
    "ebuild_learn_more",
    "Научи повече",
    "#",
    "bg-white text-[#1d1d1f] hover:bg-opacity-90",
  )
  const ebuildBuyBtn = getButton("ebuild_buy", "Купи", "#", "bg-white text-[#1d1d1f] hover:bg-opacity-90")
  const mariaAiGetEstimateBtn = getButton(
    "maria_ai_get_estimate",
    "Получи оценка",
    "#",
    "bg-[#0071e3] text-white hover:bg-[#0077ed]",
  )
  const mariaAiBuyBtn = getButton(
    "maria_ai_buy",
    "Купи",
    "#",
    "text-[#0071e3] hover:bg-[#f5f5f7] border border-[#d2d2d7]",
  )
  const intelligenceDealsFindDealBtn = getButton(
    "intelligence_deals_find_deal",
    "Намери оферта",
    "#",
    "bg-[#0071e3] text-white hover:bg-[#0077ed]",
  )
  const intelligenceDealsBuyBtn = getButton(
    "intelligence_deals_buy",
    "Купи",
    "#",
    "text-[#0071e3] hover:bg-[#f5f5f7] border border-[#d2d2d7]",
  )
  const bsystemsLearnMoreBtn = getButton(
    "bsystems_learn_more",
    "Научи повече",
    "#",
    "bg-[#0071e3] text-white hover:bg-[#0077ed]",
  )
  const bsystemsBuyBtn = getButton("bsystems_buy", "Купи", "#", "text-[#0071e3] hover:bg-opacity-90")
  const hardwareLearnMoreBtn = getButton(
    "hardware_learn_more",
    "Научи повече",
    "#",
    "bg-[#0071e3] text-white hover:bg-[#0077ed]",
  )
  const hardwareBuyBtn = getButton(
    "hardware_buy",
    "Купи",
    "#",
    "text-[#0071e3] hover:bg-[#f5f5f7] border border-[#d2d2d7]",
  )
  const appsLearnMoreBtn = getButton(
    "apps_learn_more",
    "Научи повече",
    "#",
    "bg-[#0071e3] text-white hover:bg-[#0077ed]",
  )
  const appsBuyBtn = getButton("apps_buy", "Купи", "#", "text-[#0071e3] hover:bg-opacity-90")
  const servicesPlusTryFreeBtn = getButton(
    "services_plus_try_free",
    "Пробвай безплатно",
    "#",
    "bg-white text-[#1d1d1f] hover:bg-opacity-90",
  )
  const servicesPlusBuyBtn = getButton(
    "services_plus_buy",
    "Купи",
    "#",
    "text-[#0071e3] hover:bg-[#f5f5f7] border border-[#d2d2d7]",
  )

  return (
    <main className="min-h-screen bg-white dark:bg-black text-[#1d1d1f] dark:text-white">
      <CountrySelector />
      <Navigation customBgColor="#fffff" />
      {/* Domain Search Section with Background Image */}
      <section className="w-full bg-transparent h-[600px] flex flex-col items-center justify-center text-center relative overflow-hidden">
        <div className="w-full md:max-w-5xl mx-auto px-0 md:px-6 flex flex-col justify-center h-full relative z-10">
          <Suspense fallback={<div className="w-full py-16 flex justify-center items-center">Loading search...</div>}>
            <DomainSearch />
          </Suspense>
        </div>
        <div className="absolute inset-0">
          <ResponsiveImage image={domainSearchBackground} priority={true} />
        </div>
      </section>
      <CategoryIconsSection />
      <CategoryIconsMobile />
      <BrandsSection />
      <FeaturedProductsSection /> {/* Added FeaturedProductsSection below BrandsSection */}
      <HomepageProductsSection /> {/* Added the new product cards section */}
      <div className="w-full bg-white dark:bg-black" style={{ height: "13px" }}></div>
      <OrangeDealsSection /> {/* Added OrangeDealsSection above yellow cards */}
      <FeaturedProductsYellow />
      <HorizontalDealsSection /> {/* Added horizontal deals section after first Актуални предложения */}
      <section className="w-full bg-[#f5f5f7] h-[600px] flex flex-col items-center justify-center text-center relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-6 flex flex-col justify-center h-full relative z-10">
          <div className="flex justify-center gap-4 mb-4 -mt-4">
            <Link
              href={ecloudLearnMoreBtn.link}
              className="inline-block rounded-full px-6 py-2 text-base font-medium transition-colors bg-[#0071e3] text-white hover:bg-[#0077ed]"
            >
              {ecloudLearnMoreBtn.text}
            </Link>
            <Link
              href={ecloudShopBtn.link}
              className="inline-block rounded-full px-6 py-2 text-base font-medium transition-colors text-[#0071e3] hover:bg-[#f5f5f7] border-2 border-[#d2d2d7]"
            >
              {ecloudShopBtn.text}
            </Link>
          </div>
          <div>
            <h2 className="text-6xl font-semibold mb-4 invisible">eCloud</h2>
            <p className="text-2xl mb-8 invisible">Meet the eCloud family.</p>
            <p className="text-[#0071e3] text-xl mb-8 invisible">Built for Bulgare Intelligence.</p>
          </div>
        </div>
        <div className="absolute inset-0">
          <ResponsiveImage image={ecloudBanner} priority={true} />
        </div>
      </section>
      <div className="w-full bg-white dark:bg-black" style={{ height: "13px" }}></div>
      <HorizontalDealsSection /> {/* Added horizontal deals section after eCloud banner */}
      <section className="w-full bg-gradient-to-b from-[#000000] to-[#1a1a1a] h-[600px] flex flex-col items-center justify-center text-white text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 flex flex-col justify-center h-full relative z-10">
          <div className="flex justify-center gap-4 mb-4 -mt-4">
            <Link
              href={ebuildLearnMoreBtn.link}
              className="inline-block rounded-full px-6 py-2 text-base font-medium transition-colors bg-[#0071e3] text-white hover:bg-[#0077ed]"
            >
              {ebuildLearnMoreBtn.text}
            </Link>
            <Link
              href={ebuildBuyBtn.link}
              className="inline-block rounded-full px-6 py-2 text-base font-medium transition-colors text-[#0071e3] hover:bg-[#f5f5f7] border-2 border-[#0071e3]"
            >
              {ebuildBuyBtn.text}
            </Link>
          </div>
          <div>
            <h2 className="text-6xl font-semibold mb-4 invisible">eBuild</h2>
            <p className="text-2xl mb-8 invisible">Smarter. Brighter. Mightier.</p>
          </div>
        </div>
        <div className="absolute inset-0">
          <ResponsiveImage image={ebuildBanner} priority={true} />
        </div>
      </section>
      <div className="w-full bg-white dark:bg-black" style={{ height: "13px" }}></div>
      <HorizontalDealsSection /> {/* Added horizontal deals section after eBuild banner */}
      <div className="w-full bg-white dark:bg-black md:px-[13px] px-0">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[13px]">
          <div className="bg-[#f5f5f7] dark:bg-[#1a1a1a] flex items-center justify-center p-12 relative overflow-hidden h-[605px]">
            <div className="absolute top-20 left-1/2 transform -translate-x-1/2 z-20">
              <div className="flex gap-4">
                <Link
                  href={mariaAiGetEstimateBtn.link}
                  className="inline-block rounded-full px-5 py-2 text-sm font-medium transition-colors bg-[#0071e3] text-white hover:bg-[#0077ed]"
                >
                  {mariaAiGetEstimateBtn.text}
                </Link>
                <Link
                  href={mariaAiBuyBtn.link}
                  className="inline-block rounded-full px-5 py-2 text-sm font-medium transition-colors text-[#0071e3] hover:bg-[#f5f5f7] border-2 border-[#0071e3]"
                >
                  {mariaAiBuyBtn.text}
                </Link>
              </div>
            </div>
            <div className="text-center z-10 max-w-md">
              <h2 className="text-4xl font-semibold mb-3 invisible">Maria AI</h2>
              <p className="text-xl mb-4 invisible">Get $170–$630 in credit when you trade in iPhone 12 or higher.¹</p>
            </div>
            <div className="absolute inset-0">
              <ResponsiveImage image={mariaAiPromo} />
            </div>
          </div>

          <div className="bg-[#f5f5f7] dark:bg-[#1a1a1a] flex items-center justify-center p-12 relative overflow-hidden h-[605px]">
            <div className="absolute top-20 left-1/2 transform -translate-x-1/2 z-20">
              <div className="flex gap-4">
                <Link
                  href={intelligenceDealsFindDealBtn.link}
                  className="inline-block rounded-full px-5 py-2 text-sm font-medium transition-colors bg-[#0071e3] text-white hover:bg-[#0077ed]"
                >
                  {intelligenceDealsFindDealBtn.text}
                </Link>
                <Link
                  href={intelligenceDealsBuyBtn.link}
                  className="inline-block rounded-full px-5 py-2 text-sm font-medium transition-colors text-[#0071e3] hover:bg-[#f5f5f7] border-2 border-[#0071e3]"
                >
                  {intelligenceDealsBuyBtn.text}
                </Link>
              </div>
            </div>
            <div className="text-center z-10 max-w-md">
              <h2 className="text-4xl font-semibold mb-3 invisible">Intelligence deals</h2>
              <p className="text-xl mb-4 invisible">
                Get up to $1000 in credit on a new Intelligence. Trade-in may be required.²
              </p>
            </div>
            <div className="absolute inset-0">
              <ResponsiveImage image={intelligenceDealsPromo} />
            </div>
          </div>

          <div className="bg-[#cae9ff] dark:bg-[#1a1a1a] flex items-center justify-center p-12 relative overflow-hidden h-[605px]">
            <div className="absolute top-20 left-1/2 transform -translate-x-1/2 z-20">
              <div className="flex gap-4">
                <Link
                  href={bsystemsLearnMoreBtn.link}
                  className="inline-block rounded-full px-5 py-2 text-sm font-medium transition-colors bg-[#0071e3] text-white hover:bg-[#0077ed]"
                >
                  {bsystemsLearnMoreBtn.text}
                </Link>
                <Link
                  href={bsystemsBuyBtn.link}
                  className="inline-block rounded-full px-5 py-2 text-sm font-medium transition-colors text-[#0071e3] hover:bg-[#f5f5f7] border-2 border-[#0071e3]"
                >
                  {bsystemsBuyBtn.text}
                </Link>
              </div>
            </div>
            <div className="text-center z-10 max-w-md">
              <h2 className="text-4xl font-semibold mb-3 invisible">bSystems</h2>
              <p className="text-base mb-4 invisible">Sky blue color.</p>
              <p className="text-base mb-4 invisible">Sky high performance with M4.</p>
            </div>
            <div className="absolute inset-0">
              <ResponsiveImage image={bsystemsPromo} />
            </div>
            <p className="text-[10px] text-[#0071e3] absolute bottom-2 left-1/2 transform -translate-x-1/2 z-10 invisible">
              Built for Bulgare Intelligence.
            </p>
          </div>

          <div className="bg-[#f5f5f7] dark:bg-[#1a1a1a] flex items-center justify-center p-12 relative overflow-hidden h-[605px]">
            <div className="absolute top-20 left-1/2 transform -translate-x-1/2 z-20">
              <div className="flex gap-4">
                <Link
                  href={hardwareLearnMoreBtn.link}
                  className="inline-block rounded-full px-5 py-2 text-sm font-medium transition-colors bg-[#0071e3] text-white hover:bg-[#0077ed]"
                >
                  {hardwareLearnMoreBtn.text}
                </Link>
                <Link
                  href={hardwareBuyBtn.link}
                  className="inline-block rounded-full px-5 py-2 text-sm font-medium transition-colors text-[#0071e3] hover:bg-[#f5f5f7] border-2 border-[#d2d2d7]"
                >
                  {hardwareBuyBtn.text}
                </Link>
              </div>
            </div>
            <div className="text-center z-10 max-w-md">
              <h2 className="text-4xl font-semibold mb-3 invisible">
                Hardware does <span className="bg-[#4cd964] px-1">that</span>
              </h2>
              <p className="text-xl mb-4 invisible">See how easy it is to switch to Hardware.</p>
            </div>
            <div className="absolute inset-0">
              <ResponsiveImage image={hardwarePromo} />
            </div>
          </div>

          <div className="bg-[#f5f5f7] dark:bg-[#1a1a1a] flex items-center justify-center p-12 relative overflow-hidden h-[605px]">
            <div className="absolute top-20 left-1/2 transform -translate-x-1/2 z-20">
              <div className="flex gap-4">
                <Link
                  href={appsLearnMoreBtn.link}
                  className="inline-block rounded-full px-5 py-2 text-sm font-medium transition-colors bg-[#0071e3] text-white hover:bg-[#0077ed]"
                >
                  {appsLearnMoreBtn.text}
                </Link>
                <Link
                  href={appsBuyBtn.link}
                  className="inline-block rounded-full px-5 py-2 text-sm font-medium transition-colors text-[#0071e3] hover:bg-[#f5f5f7] border-2 border-[#d2d2d7]"
                >
                  {appsBuyBtn.text}
                </Link>
              </div>
            </div>
            <div className="text-center z-10 max-w-md">
              <h2 className="text-4xl font-semibold mb-3 invisible">Apps</h2>
              <p className="text-xl mb-4 invisible">Lovable. Drawable. Magical.</p>
            </div>
            <div className="absolute inset-0">
              <ResponsiveImage image={appsPromo} />
            </div>
          </div>

          <div className="bg-black flex items-center justify-center p-12 relative overflow-hidden h-[605px]">
            <div className="absolute top-20 left-1/2 transform -translate-x-1/2 z-20">
              <div className="flex gap-4">
                <Link
                  href={servicesPlusTryFreeBtn.link}
                  className="inline-block rounded-full px-5 py-2 text-sm font-medium transition-colors bg-[#0071e3] text-white hover:bg-[#0077ed]"
                >
                  {servicesPlusTryFreeBtn.text}
                </Link>
                <Link
                  href={servicesPlusBuyBtn.link}
                  className="inline-block rounded-full px-5 py-2 text-sm font-medium transition-colors text-[#0071e3] hover:bg-[#f5f5f7] border-2 border-[#d2d2d7]"
                >
                  {servicesPlusBuyBtn.text}
                </Link>
              </div>
            </div>
            <div className="text-center z-10 max-w-md">
              <p className="text-white text-xl mb-4 invisible">Stream award-winning Services Originals.</p>
            </div>
            <div className="absolute inset-0">
              <ResponsiveImage image={servicesPlusBannerImage} />
            </div>
          </div>
        </div>
      </div>
      <div className="w-full bg-white dark:bg-black" style={{ height: "13px" }}></div>
      <HorizontalDealsSection /> {/* Added horizontal deals section after the promo grid */}
      <TvPlusCarousel shows={shows} />
      <ServicesCarousel services={services} />
      <HorizontalDealsSection /> {/* Added horizontal deals section after services carousel */}
      <div className="w-full bg-white dark:bg-black" style={{ height: "13px" }}></div>
      <AppleFooter />
    </main>
  )
}
