import Image from "next/image"
import { Plus } from "lucide-react"

type CardProps = {
  eyebrow: string
  title: string
  imageSrc: string
  imageAlt: string
}

function FeatureCard({ eyebrow, title, imageSrc, imageAlt }: CardProps) {
  return (
    <div className="relative rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5 md:p-8">
      <div className="space-y-3">
        <p className="text-sm font-medium text-neutral-500">{eyebrow}</p>
        <h3 className="text-2xl font-semibold leading-snug text-neutral-900">{title}</h3>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl">
        <Image
          src={imageSrc || "/placeholder.svg"}
          alt={imageAlt}
          width={960}
          height={720}
          className="h-auto w-full object-cover"
          priority={false}
        />
      </div>

      <button
        type="button"
        aria-label="Learn more"
        className="absolute bottom-4 right-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-neutral-800 text-white transition hover:bg-neutral-700"
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  )
}

/**
 * Full-bleed green gradient section:
 * - The gradient spans the entire page width (w-screen) using the "full-bleed" technique with ±50vw margins.
 * - Content remains centered and constrained with max-w-7xl.
 * - Nothing else on the page is changed.
 */
export default function SharingParentalControlsCards() {
  return (
    <section aria-labelledby="parental-controls-cards" className="relative my-16">
      {/* Full-width gradient background wrapper */}
      <div className="relative left-1/2 right-1/2 ml-[-50vw] mr-[-50vw] w-screen">
        <div className="bg-gradient-to-b from-white via-emerald-100/40 to-emerald-300/60 md:rounded-b-[48px]">
          {/* Content container */}
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            {/* Header */}
            <div className="px-2 py-12 md:py-16">
              <h2
                id="parental-controls-cards"
                className="text-3xl font-semibold leading-tight text-emerald-600 sm:text-5xl"
              >
                <span className="block">Better than eyes in</span>
                <span className="block">the back of your head.</span>
              </h2>
              <p className="mt-4 max-w-3xl text-base text-neutral-800">
                Keep track of your family with Location Sharing. Customize notifications to stay up to date with
                everyone’s locations — online and off. And use built‑in features like Ask to Buy and Screen Time to
                manage what your kids do and see online.
              </p>
            </div>

            {/* Cards */}
            <div className="grid gap-6 pb-10 md:grid-cols-2 lg:gap-8">
              <FeatureCard
                eyebrow="Ask to Buy"
                title="Protection from surprise purchases."
                imageSrc="/placeholder.svg?height=540&width=960"
                imageAlt="Ask to Buy notifications on device"
              />
              <FeatureCard
                eyebrow="Location Sharing"
                title="They’re all over the map? You’re all over it."
                imageSrc="/placeholder.svg?height=540&width=960"
                imageAlt="Location sharing concentric circles with avatars"
              />
              <FeatureCard
                eyebrow="Screen Time"
                title="Keep an eye on what they’re eyeing."
                imageSrc="/placeholder.svg?height=540&width=960"
                imageAlt="Screen Time weekly usage bar chart"
              />
              <FeatureCard
                eyebrow="Notifications"
                title="Now you know if they’re coming or going."
                imageSrc="/placeholder.svg?height=540&width=960"
                imageAlt="iPhone showing arrival notification"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
