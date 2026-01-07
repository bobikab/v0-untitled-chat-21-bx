import Image from "next/image"
import Link from "next/link"
import NextLogo from "@/components/next-logo"
import type { SubscriptionsContentSection } from "@/lib/subscriptions-data"

interface MusicNewSectionTwoProps {
  data: SubscriptionsContentSection
}

export default function MusicNewSectionTwo({ data }: MusicNewSectionTwoProps) {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 overflow-hidden bg-gray-100 rounded-3xl border-2 border-white">
        <div className="relative w-full h-[500px] md:h-[600px] lg:h-[700px]">
          <Image
            src="/images/design-mode/Paris_servers_DSC00190.jpg"
            alt="Rack сървъри"
            fill
            style={{ objectFit: "cover" }}
            className="absolute inset-0"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4 bg-black/30">
            <div className="flex items-center justify-center gap-2 mb-4">
              <NextLogo className="w-6 h-6" />
              <span className="text-xl font-medium text-white">NeXT Enterprise</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
              Корпоративни решения за бизнеса
            </h2>
            <p className="text-lg md:text-xl text-white max-w-2xl mx-auto opacity-90 mb-8">
              Мощни rack сървъри оптимизирани за високи натоварвания.
            </p>
            <Link href="#" className="text-white text-lg font-medium hover:underline">
              Свържете се с нас ›
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
