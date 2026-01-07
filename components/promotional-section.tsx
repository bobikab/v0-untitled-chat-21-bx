import Image from "next/image"

export default function PromotionalSection() {
  return (
    <section className="py-8 px-4 bg-white">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Summer Coupon Banner */}
        <div className="w-full">
          <Image
            src="/images/summer-coupon.webp"
            alt="Супер лятна купон - 10€ отстъпка"
            width={1200}
            height={200}
            className="w-full h-auto rounded-lg"
          />
        </div>

        {/* Product Promotions Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Aperol Promotion */}
          <div className="w-full">
            <Image
              src="/images/aperol-promo.webp"
              alt="Aperol Aperitivo - Ексклузивно с Kaufland Card"
              width={600}
              height={300}
              className="w-full h-auto rounded-lg"
            />
          </div>

          {/* Rob's Chips Promotion */}
          <div className="w-full">
            <Image
              src="/images/robs-chips-promo.webp"
              alt="Rob's Chips Hot Honey - Ограничена серия"
              width={600}
              height={300}
              className="w-full h-auto rounded-lg"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
