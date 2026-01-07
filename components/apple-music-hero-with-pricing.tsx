import Link from "next/link"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import NextLogo from "@/components/next-logo"
import type { SubscriptionsHero, SubscriptionsPricingPlan } from "@/lib/subscriptions-data"

interface AppleMusicHeroWithPricingProps {
  hero: SubscriptionsHero
  pricingPlans: SubscriptionsPricingPlan[]
}

export default function AppleMusicHeroWithPricing({ hero, pricingPlans }: AppleMusicHeroWithPricingProps) {
  return (
    <div className="relative min-h-[900px] flex flex-col items-center justify-center text-center text-white overflow-hidden">
      <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover z-0">
        <source src={hero.video_url} type="video/mp4" />
        <Image
          alt="Абстрактен музикален фон"
          className="absolute inset-0 w-full h-full object-cover z-0"
          src="/images/design-mode/best-dedicated-server-hosting-1300x620-1.jpg"
          fill
          priority
        />
      </video>

      <div className="relative z-20 max-w-4xl mx-auto px-4 sm:px-6 pt-20 pb-12">
        <div className="mb-8">
          <div className="flex items-center justify-center gap-2 mb-12">
            <NextLogo className="w-6 h-6" />
            <span className="text-4xl font-medium">Хостинг</span>
          </div>
        </div>

        <h1 className="text-7xl md:text-8xl font-bold mb-8 leading-tight">
          Най-мощният
          <br />
          хостинг
        </h1>

        <p className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto leading-relaxed opacity-90">
          <strong>Супер бърз сървър. Неограничен трафик и пространство. Технически поддръжка 24/7.</strong>
        </p>

        <Link href="/tell-us-business">
          <Button className="bg-white text-black hover:bg-gray-100 rounded-full px-6 py-4 text-lg font-medium inline-block">
            Изпробвайте безплатно
          </Button>
        </Link>
      </div>

      {/* Pricing Plans Section */}
      <div className="relative z-20 w-full max-w-[1200px] mx-auto px-4 sm:px-6 pb-20 mt-32">
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="text-white text-center">
            <h3 className="text-3xl font-bold mb-2">Споделен</h3>
            <p className="text-2xl mb-6">9,99 лв./месец</p>
            <p className="text-xl mb-8 opacity-90">
              <strong>Перфектен за малки сайтове и блогове. Неограничен трафик.</strong>
            </p>
            <Link href="/tell-us-business">
              <Button className="bg-white text-black hover:bg-gray-100 rounded-full px-6 py-3 font-medium inline-block">
                Поръчай сега
              </Button>
            </Link>
          </div>
          <div className="text-white text-center">
            <h3 className="text-3xl font-bold mb-2">VPS</h3>
            <p className="text-2xl mb-6">29,99 лв./месец</p>
            <p className="text-xl mb-8 opacity-90">
              <strong>Виртуален частен сървър с пълен контрол и гъвкавост.</strong>
            </p>
            <Link href="/tell-us-business">
              <Button className="bg-white text-black hover:bg-gray-100 rounded-full px-6 py-3 font-medium inline-block">
                Поръчай сега
              </Button>
            </Link>
          </div>
          <div className="text-white text-center">
            <h3 className="text-3xl font-bold mb-2">Dedicated</h3>
            <p className="text-2xl mb-6">99,99 лв./месец</p>
            <p className="text-xl mb-8 opacity-90">
              <strong>Целият сървър е ваш. Максимална производителност и сигурност.</strong>
            </p>
            <Link href="/tell-us-business">
              <Button className="bg-white text-black hover:bg-gray-100 rounded-full px-6 py-3 font-medium inline-block">
                Поръчай сега
              </Button>
            </Link>
          </div>
        </div>

        <div className="text-center">
          <Link href="#" className="text-white underline text-xl font-bold hover:no-underline">
            Сравни всички планове
          </Link>
        </div>
      </div>

      {/* Promotional Banner Section */}
      <div className="relative z-20 w-full py-12 text-center">
        <div className="absolute inset-0 bg-black/30 backdrop-blur-sm z-10"></div>
        <div className="relative z-20 max-w-[1200px] mx-auto px-4 sm:px-6">
          <p className="text-lg">
            Вземете 3 месеца NeXT Хостинг безплатно с нов договор.{" "}
            <Link href="#" className="underline hover:no-underline">
              Научете повече
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
