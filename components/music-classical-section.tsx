import Image from "next/image"
import { Button } from "@/components/ui/button"
import NextLogo from "@/components/next-logo"
import type { SubscriptionsContentSection } from "@/lib/subscriptions-data"

interface MusicClassicalSectionProps {
  data: SubscriptionsContentSection
}

export default function MusicClassicalSection({ data }: MusicClassicalSectionProps) {
  return (
    <section className="py-20 bg-white flex justify-center">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full">
        <div className="relative w-full h-[500px] md:h-[600px] rounded-3xl overflow-hidden">
          <Image
            src="/images/design-mode/web-hosting-company.jpeg"
            alt="Dedicated сървъри"
            fill
            style={{ objectFit: "cover" }}
            className="absolute inset-0"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-8 text-white">
            <div className="flex items-center gap-2 mb-2">
              <NextLogo className="text-white w-5 h-5" />
              <span className="text-sm font-medium">NeXT Dedicated</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Пълен контрол
              <br />
              над сървъра
            </h2>
            <p className="text-lg md:text-xl mb-6 max-w-md">Dedicated сървъри с максимална производителност.</p>
            <Button className="bg-white text-black hover:bg-gray-100 rounded-full px-6 py-2 font-medium w-fit">
              Разгледайте плановете
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
