import Image from 'next/image'

/**
 * InTheKitchenCards
 * - Full-width gradient background (top rosy, middle purple, bottom deep blue).
 * - Large rounded bottom corners to smoothly end the block.
 * - Three example cards with placeholder imagery.
 */
export default function BeInKitchenCards() {
  return (
    <section
      id="be-in-kitchen-cards"
      className="relative overflow-hidden bg-gradient-to-b from-rose-200 via-purple-700 to-indigo-900 text-zinc-900"
      aria-label="Kitchen examples"
    >
      {/* Rounded bottom to echo Apple's section treatment */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 rounded-b-[48px] bg-transparent" />

      <div className="mx-auto max-w-6xl px-6 py-10 md:py-14">
        {/* Top featured card */}
        <div className="mx-auto mb-8 rounded-3xl bg-white p-6 shadow-xl md:mb-12 md:p-8">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div>
              <div className="mb-3 text-2xl font-semibold leading-snug md:text-3xl">
                <span className="text-zinc-400">“</span>
                <span className="font-semibold">
                  Siri, set a pizza timer for 12 minutes
                </span>
              </div>
              <p className="text-zinc-600">
                Timers, conversions, and intercom — all hands‑free in your kitchen.
              </p>
            </div>
            <div className="relative">
              <Image
                src="/placeholder.svg?height=360&width=640"
                alt="Timer on a tablet"
                width={640}
                height={360}
                className="h-auto w-full rounded-2xl"
                sizes="(min-width: 1024px) 560px, 90vw"
              />
            </div>
          </div>
        </div>

        {/* Lower grid cards */}
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl bg-white p-6 shadow-xl md:p-8">
            <div className="mb-5 text-2xl font-semibold md:text-3xl">
              <span className="text-zinc-400">“</span>
              <span className="font-semibold">
                Siri, how many tablespoons are in one‑quarter cup?
              </span>
            </div>
            <Image
              src="/placeholder.svg?height=220&width=520"
              alt="Measurement conversion result"
              width={520}
              height={220}
              className="h-auto w-full rounded-xl"
              sizes="(min-width: 1024px) 460px, 90vw"
            />
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-xl md:p-8">
            <div className="mb-5 text-2xl font-semibold md:text-3xl">
              <span className="text-zinc-400">“</span>
              <span className="font-semibold">
                Siri, intercom to the dining room, “Dinner’s ready.”
              </span>
            </div>
            <Image
              src="/placeholder.svg?height=260&width=520"
              alt="Home speaker glowing"
              width={520}
              height={260}
              className="h-auto w-full rounded-xl"
              sizes="(min-width: 1024px) 460px, 90vw"
            />
          </div>
        </div>
      </div>

      {/* Bottom rounded shape to match Apple vibe */}
      <div className="pointer-events-none mx-auto mb-0 h-10 w-full rounded-b-[48px]" />
    </section>
  )
}
