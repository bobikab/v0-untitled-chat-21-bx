import Image from "next/image"
import Link from "next/link"

export default function BeIntelligenceSection() {
  return (
    <section
      aria-label="Apple Intelligence overview"
      className="bg-black text-white rounded-b-[48px] overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-6 pt-20 md:pt-28">
        <p className="text-lg md:text-xl text-zinc-300">Apple Intelligence</p>

        <h2 className="mt-3 text-[44px] leading-[0.95] font-extrabold tracking-tight md:text-7xl lg:text-8xl">
          <span className="bg-gradient-to-r from-sky-500 via-fuchsia-500 to-orange-400 bg-clip-text text-transparent">
            {"All‑new powers."}
          </span>
        </h2>

        <p className="mt-6 max-w-2xl text-base md:text-lg text-zinc-300">
          {"With the capabilities provided by Apple Intelligence, this year marks the start of a new era for Siri. Get things done effortlessly with built‑in intelligence features that make Siri more helpful every day."}
        </p>

        <div className="mt-4">
          <Link
            href="#"
            className="text-sky-400 hover:text-sky-300 font-medium"
          >
            {"Learn more about Apple Intelligence >"}
          </Link>
        </div>

        {/* Devices mockups */}
        <div className="mt-16 md:mt-20 pb-20 md:pb-28 grid grid-cols-1 gap-10 sm:grid-cols-2 justify-items-center">
          <div className="relative h-[520px] w-[300px] md:h-[560px] md:w-[320px]">
            <Image
              src="/placeholder.svg?height=1120&width=640"
              alt="Placeholder phone showing Apple Intelligence features"
              fill
              sizes="(max-width: 768px) 300px, 320px"
              className="rounded-[32px] object-cover shadow-2xl"
              priority
            />
          </div>
          <div className="relative h-[520px] w-[300px] md:h-[560px] md:w-[320px]">
            <Image
              src="/placeholder.svg?height=1120&width=640"
              alt="Another placeholder phone showing Apple Intelligence features"
              fill
              sizes="(max-width: 768px) 300px, 320px"
              className="rounded-[32px] object-cover shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
