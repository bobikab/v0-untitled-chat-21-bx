import Image from "next/image"
import { Button } from "@/components/ui/button"
import Navigation from "@/components/navigation"

export default function MapsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation forceBlack={false} sticky={true} />

      {/* Secondary Navigation */}
      <div className="fixed top-[88px] left-0 right-0 z-40 bg-[#1d1d1f]/95 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="flex items-center justify-between h-12">
            <h1 className="text-white text-lg font-semibold">Maps</h1>
            <Button className="bg-[#0071e3] hover:bg-[#0077ed] text-white rounded-full px-5 py-2 text-sm font-medium transition-colors">
              Open Maps
            </Button>
          </div>
        </div>
      </div>

      {/* Hero Section with Map Background */}
      <section className="relative w-full h-screen pt-[136px] overflow-hidden">
        {/* Map Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/3d-illustrated-map-of-golden-gate-bridge-san-franc.jpg"
            alt="3D illustrated map of Golden Gate Bridge"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </div>

        {/* Gradient Overlay for better text visibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/10" />

        {/* Large Maps Text Overlay */}
        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-white text-[12rem] md:text-[16rem] lg:text-[20rem] font-bold leading-none tracking-tight drop-shadow-2xl">
              Maps
            </h2>
          </div>
        </div>
      </section>

      {/* Better Ways Ahead Section */}
      <section className="py-24 bg-white">
        <div className="max-w-[980px] mx-auto px-6 text-center">
          {/* Maps App Icon */}
          <div className="flex justify-center mb-12">
            <div className="w-32 h-32 relative">
              <Image
                src="/maps-app-icon-colorful.jpg"
                alt="Maps app icon"
                width={128}
                height={128}
                className="rounded-3xl"
              />
            </div>
          </div>

          {/* Headline */}
          <h2 className="text-6xl md:text-7xl lg:text-8xl font-bold text-black leading-tight mb-32">
            Better ways ahead.
          </h2>

          {/* Navigation Feature */}
          <div className="mb-32">
            {/* Map Icon */}
            <div className="flex justify-center mb-8">
              <div className="w-24 h-24 bg-[#007aff] rounded-full flex items-center justify-center relative">
                <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.5 3l-.16.03L15 5.1 9 3 3.36 4.9c-.21.07-.36.25-.36.48V20.5c0 .28.22.5.5.5l.16-.03L9 18.9l6 2.1 5.64-1.9c.21-.07.36-.25.36-.48V3.5c0-.28-.22-.5-.5-.5zM15 19l-6-2.11V5l6 2.11V19z" />
                </svg>
                {/* Pin tail */}
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-3 bg-[#007aff] rounded-full" />
              </div>
            </div>
            <h3 className="text-5xl md:text-6xl lg:text-7xl font-bold text-black leading-tight">
              Navigation.
              <br />
              Clean and simple.
            </h3>
          </div>
        </div>
      </section>

      {/* Explore the World Section */}
      <section className="py-24 bg-white">
        <div className="max-w-[980px] mx-auto px-6 text-center">
          {/* Binoculars Icon */}
          <div className="flex justify-center mb-8">
            <div className="w-24 h-24 bg-[#007aff] rounded-full flex items-center justify-center relative">
              <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M10 8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3zm0 4c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1zm4-4c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3zm0 4c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zM7 6c-2.21 0-4 1.79-4 4v4c0 2.21 1.79 4 4 4h1v-2H7c-1.1 0-2-.9-2-2v-4c0-1.1.9-2 2-2h1V6H7zm10 0h-1v2h1c1.1 0 2 .9 2 2v4c0 1.1-.9 2-2 2h-1v2h1c2.21 0 4-1.79 4-4v-4c0-2.21-1.79-4-4-4zm-5 2h2v2h-2V8z" />
              </svg>
              {/* Pin tail */}
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-3 bg-[#007aff] rounded-full" />
            </div>
          </div>

          {/* Headline */}
          <h3 className="text-5xl md:text-6xl lg:text-7xl font-bold text-black leading-tight mb-32">
            A world of ways to
            <br />
            explore the world.
          </h3>

          {/* Guides Feature */}
          <div className="mb-24">
            {/* Book/Guide Icon */}
            <div className="flex justify-center mb-8">
              <div className="w-24 h-24 bg-[#007aff] rounded-full flex items-center justify-center relative">
                <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M21 5c-1.11-.35-2.33-.5-3.5-.5-1.95 0-4.05.4-5.5 1.5-1.45-1.1-3.55-1.5-5.5-1.5S2.45 4.9 1 6v14.65c0 .25.25.5.5.5.1 0 .15-.05.25-.05C3.1 20.45 5.05 20 6.5 20c1.95 0 4.05.4 5.5 1.5 1.35-.85 3.8-1.5 5.5-1.5 1.65 0 3.35.3 4.75 1.05.1.05.15.05.25.05.25 0 .5-.25.5-.5V6c-.6-.45-1.25-.75-2-1zm0 13.5c-1.1-.35-2.3-.5-3.5-.5-1.7 0-4.15.65-5.5 1.5V8c1.35-.85 3.8-1.5 5.5-1.5 1.2 0 2.4.15 3.5.5v11.5z" />
                </svg>
                {/* Pin tail */}
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-3 bg-[#007aff] rounded-full" />
              </div>
            </div>
            <h3 className="text-5xl md:text-6xl lg:text-7xl font-bold text-black leading-tight">
              Guides to all the
              <br />
              right places.
            </h3>
          </div>
        </div>
      </section>

      <section className="relative w-full min-h-screen py-24 overflow-hidden">
        {/* Map Background */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/3d-illustrated-map-of-golden-gate-bridge-san-franc.jpg"
            alt="San Francisco Bay Area map"
            fill
            className="object-cover opacity-90"
            sizes="100vw"
          />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-[1440px] mx-auto px-6">
          {/* Exploration Heading */}
          <h2 className="text-7xl md:text-8xl lg:text-9xl font-bold text-black mb-24">Exploration</h2>

          {/* Split Screen Content */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left: 3D City View with Phone Mockup */}
            <div className="relative">
              <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md mx-auto">
                <Image
                  src="/placeholder.svg?height=600&width=400"
                  alt="3D city exploration view"
                  width={400}
                  height={600}
                  className="rounded-2xl"
                />
              </div>
            </div>

            {/* Right: Text Content */}
            <div className="bg-black/90 backdrop-blur-sm rounded-3xl p-12">
              <h3 className="text-5xl md:text-6xl font-bold text-white leading-tight">
                Detailed city
                <br />
                experiences.
                <br />A better way
                <br />
                to get your
                <br />
                bearings.
              </h3>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation Section */}
      <section className="relative w-full min-h-screen py-24 overflow-hidden">
        {/* Map Background */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/3d-illustrated-map-of-golden-gate-bridge-san-franc.jpg"
            alt="San Francisco Bay Area map"
            fill
            className="object-cover opacity-90"
            sizes="100vw"
          />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-[1440px] mx-auto px-6">
          {/* Navigation Heading */}
          <h2 className="text-7xl md:text-8xl lg:text-9xl font-bold text-black mb-24">Navigation</h2>

          {/* Content Card */}
          <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Left: Phone Mockup with Navigation */}
              <div className="relative">
                <Image
                  src="/placeholder.svg?height=700&width=350"
                  alt="Turn-by-turn navigation interface"
                  width={350}
                  height={700}
                  className="rounded-3xl shadow-xl mx-auto"
                />
              </div>

              {/* Right: Text Content */}
              <div>
                <h3 className="text-5xl md:text-6xl font-bold text-black leading-tight">
                  Driving.
                  <br />
                  Your ultimate
                  <br />
                  get-around.
                </h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Get Moving CTA Section */}
      <section className="relative w-full h-screen overflow-hidden">
        {/* Dark Map Background */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/dark-satellite-map-view-of-california-central-vall.jpg"
            alt="Dark map background"
            fill
            className="object-cover brightness-75"
            sizes="100vw"
            priority
          />
        </div>

        {/* Centered Content */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center px-6">
          {/* Maps App Icon */}
          <div className="mb-8">
            <Image
              src="/maps-app-icon-colorful.jpg"
              alt="Maps app icon"
              width={120}
              height={120}
              className="rounded-3xl"
            />
          </div>

          {/* Headline */}
          <h2 className="text-7xl md:text-8xl lg:text-9xl font-bold text-white mb-12 text-center">Get moving.</h2>

          {/* CTA Button */}
          <Button className="bg-white hover:bg-gray-100 text-black rounded-full px-8 py-6 text-lg font-medium transition-colors shadow-lg">
            Open Maps
          </Button>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-[#1d1d1f] py-24">
        <div className="max-w-[980px] mx-auto px-6">
          {/* Headline */}
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white text-center mb-20 leading-tight">
            In case you
            <br />
            missed anything.
          </h2>

          {/* FAQ Accordion */}
          <div className="space-y-0">
            {[
              "Where is Maps available?",
              "How does Maps keep my information private?",
              "What are curated Guides?",
              "How can I integrate Maps into my app or website?",
              "How can I get the latest Maps features?",
              "How does Apple collect data?",
            ].map((question, index) => (
              <details key={index} className="group border-t border-white/20 last:border-b">
                <summary className="flex items-center justify-between py-6 cursor-pointer list-none">
                  <span className="text-xl md:text-2xl font-medium text-white">{question}</span>
                  <svg
                    className="w-6 h-6 text-white/60 transition-transform group-open:rotate-180"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="pb-6 text-white/70 text-lg leading-relaxed">
                  <p>
                    This is placeholder content for the FAQ answer. Replace with actual content about{" "}
                    {question.toLowerCase()}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
