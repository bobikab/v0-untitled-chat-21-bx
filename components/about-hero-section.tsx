import Image from "next/image"

export function AboutHeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-orange-500 via-red-500 to-orange-600 overflow-hidden">
      <div className="container mx-auto px-6 py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Mission Statement */}
          <div className="text-white">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif leading-tight text-balance">
              Our mission is to help people see data in new ways, discover insights, unlock endless possibilities.
            </h1>
          </div>

          {/* Decorative Bird Illustration */}
          <div className="relative h-96 lg:h-[500px]">
            <Image
              src="/about-hero-bird-illustration.jpg"
              alt="Artistic bird illustration"
              fill
              className="object-contain object-right"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}
