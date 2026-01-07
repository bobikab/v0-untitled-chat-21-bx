"use client"

import { useRef, useState } from "react"
import Navigation from "@/components/navigation"
import AppleFooter from "@/components/apple-footer"
import { ChevronDown, Pause, Play } from "lucide-react"
import { motion, useScroll, useTransform } from "framer-motion"
import Image from "next/image"

export default function AugmentedRealityPage() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(true)
  const heroRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  })

  const scale = useTransform(scrollYProgress, [0, 0.5], [0.85, 1])
  const borderRadius = useTransform(scrollYProgress, [0, 0.5], [24, 0])

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play()
        setIsPlaying(true)
      } else {
        videoRef.current.pause()
        setIsPlaying(false)
      }
    }
  }

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      <section ref={heroRef} className="relative h-[150vh] bg-black">
        <div className="sticky top-0 h-screen overflow-hidden px-4 py-4 md:px-8 md:py-8">
          <motion.div style={{ scale, borderRadius }} className="relative h-full w-full overflow-hidden">
            {/* Video background */}
            <video
              ref={videoRef}
              className="absolute inset-0 h-full w-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              poster="/augmented-reality-ar-experience-with-particles.jpg"
            >
              <source src="/placeholder.mp4" type="video/mp4" />
            </video>

            {/* Dark overlay for better text readability */}
            <div className="absolute inset-0 bg-black/20" />

            {/* Content overlay */}
            <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
              {/* AR Cube Icon */}
              <div className="mb-8">
                <svg
                  width="80"
                  height="80"
                  viewBox="0 0 80 80"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="drop-shadow-lg"
                >
                  {/* Cube wireframe */}
                  <path d="M40 10L65 25V55L40 70L15 55V25L40 10Z" stroke="white" strokeWidth="2" fill="none" />
                  <path d="M40 10V40M40 40L15 55M40 40L65 55M40 40L65 25M40 40L15 25" stroke="white" strokeWidth="2" />
                  {/* Corner nodes */}
                  <circle cx="40" cy="10" r="3" fill="white" />
                  <circle cx="65" cy="25" r="3" fill="white" />
                  <circle cx="65" cy="55" r="3" fill="white" />
                  <circle cx="40" cy="70" r="3" fill="white" />
                  <circle cx="15" cy="55" r="3" fill="white" />
                  <circle cx="15" cy="25" r="3" fill="white" />
                  <circle cx="40" cy="40" r="3" fill="white" />
                </svg>
              </div>

              {/* Creator label */}
              <p className="mb-4 text-sm font-medium tracking-wider text-white/80">Creator</p>

              {/* Main heading */}
              <h1 className="text-5xl font-semibold tracking-tight text-white md:text-7xl lg:text-8xl">
                Augmented Reality
              </h1>

              {/* Scroll indicator */}
              <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce">
                <ChevronDown className="h-8 w-8 text-white" strokeWidth={2} />
              </div>
            </div>

            {/* Pause/Play button */}
            <button
              onClick={togglePlayPause}
              className="absolute bottom-8 right-8 z-20 flex h-12 w-12 items-center justify-center rounded-full border-2 border-white/30 bg-black/20 backdrop-blur-sm transition-all hover:bg-black/40"
              aria-label={isPlaying ? "Pause video" : "Play video"}
            >
              {isPlaying ? (
                <Pause className="h-5 w-5 text-white" fill="white" />
              ) : (
                <Play className="h-5 w-5 text-white" fill="white" />
              )}
            </button>
          </motion.div>
        </div>
      </section>

      <section className="bg-[#f5f5f7] px-6 py-20 md:py-32">
        <div className="mx-auto max-w-4xl">
          <p className="mb-8 text-3xl font-semibold leading-tight tracking-tight text-gray-900 md:text-4xl lg:text-5xl">
            What if the line between your imagination and the real world didn't exist? With augmented reality, not only
            is that possible, it's here.
          </p>

          <p className="mb-8 text-xl leading-relaxed text-gray-900 md:text-2xl">
            AR transforms how you work, learn, play, shop, and connect with the world around you. It's the perfect way
            to visualize things that would be impossible or impractical to see otherwise.
          </p>

          <p className="mb-8 text-xl leading-relaxed text-gray-900 md:text-2xl">
            Apple has the world's largest AR platform, with hundreds of millions of AR-enabled devices, as well as
            thousands of AR apps on the App Store. And because Apple hardware and software are designed from the ground
            up for AR, there is no better way to experience AR.
          </p>

          <a
            href="#"
            className="inline-flex items-center gap-2 text-xl font-medium text-[#0066cc] hover:underline md:text-2xl"
          >
            Watch the film
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
              <path d="M10 8L14 12L10 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </a>
        </div>
      </section>

      <section className="bg-[#f5f5f7] px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-16 text-center text-4xl font-semibold tracking-tight text-gray-900 md:text-5xl lg:text-6xl">
            Here are just a few great ways to experience AR.
          </h2>

          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Left column - Text content */}
            <div className="flex flex-col justify-center">
              {/* Video icon */}
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-blue-600">
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 32 32"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="text-white"
                >
                  <path
                    d="M6 4H18C19.1046 4 20 4.89543 20 6V18C20 19.1046 19.1046 20 18 20H6C4.89543 20 4 19.1046 4 18V6C4 4.89543 4.89543 4 6 4Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                  />
                  <path
                    d="M20 10L26 7V17L20 14"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </svg>
              </div>

              <h3 className="mb-4 text-3xl font-semibold text-gray-900">Clips.</h3>

              <p className="mb-6 text-lg leading-relaxed text-gray-700">
                AR Spaces enhance your real-world environment with playful, immersive effects. Using LiDAR to sense
                depth,¹ AR Spaces let you set off explosions of confetti, create a virtual dance floor in your room, or
                leave a trail of stars in your wake. Record a fun message or announcement — or a video just because — in
                ready-for-social vertical or horizontal orientation, then share your newly augmented world.
              </p>

              <a href="#" className="inline-flex items-center gap-1 text-lg font-medium text-[#0066cc] hover:underline">
                View on the App Store
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M7 4L13 10L7 16"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>

            {/* Right column - Image */}
            <div className="relative">
              <Image
                src="/woman-celebrating-with-ar-confetti-effects.jpg"
                alt="Woman celebrating with AR confetti effects in Clips app"
                width={700}
                height={800}
                className="h-auto w-full rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Apollo's Moon Shot AR section */}
      <section className="bg-[#f5f5f7] px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Left column - Image */}
            <div className="relative flex items-center justify-center">
              <Image
                src="/iphone-showing-apollo-saturn-v-rocket-launching-in.jpg"
                alt="iPhone showing Apollo's Moon Shot AR with Saturn V rocket launching"
                width={400}
                height={800}
                className="h-auto w-full max-w-md rounded-3xl shadow-2xl"
              />
            </div>

            {/* Right column - Text content */}
            <div className="flex flex-col justify-center">
              {/* App icon */}
              <div className="mb-6">
                <Image
                  src="/apollo-moon-shot-app-icon-with-astronaut.jpg"
                  alt="Apollo's Moon Shot AR app icon"
                  width={80}
                  height={80}
                  className="rounded-2xl shadow-lg"
                />
              </div>

              <h3 className="mb-4 text-3xl font-semibold text-gray-900">
                Apollo's Moon Shot AR.{" "}
                <span className="font-normal">
                  Relive the daring NASA Apollo space missions in captivating detail and deepen your knowledge with an
                  AR educational experience from the earth to the moon.
                </span>
              </h3>

              <a href="#" className="inline-flex items-center gap-1 text-lg font-medium text-[#0066cc] hover:underline">
                View on the App Store
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M7 4L13 10L7 16"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* IKEA Place AR section */}
      <section className="bg-[#f5f5f7] px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Left column - Image */}
            <div className="relative flex items-center justify-center">
              <Image
                src="/ipad-showing-ikea-place-ar-with-orange-chair-in-vi.jpg"
                alt="iPad showing IKEA Place AR with furniture placement"
                width={900}
                height={700}
                className="h-auto w-full rounded-2xl shadow-2xl"
              />
            </div>

            {/* Right column - Text content */}
            <div className="flex flex-col justify-center">
              {/* App icon */}
              <div className="mb-6">
                <Image
                  src="/ikea-place-app-icon-blue-and-yellow.jpg"
                  alt="IKEA Place app icon"
                  width={80}
                  height={80}
                  className="rounded-2xl shadow-lg"
                />
              </div>

              <h3 className="mb-4 text-3xl font-semibold text-gray-900">
                IKEA Place.{" "}
                <span className="font-normal">
                  IKEA Place lets you imagine how products will look, feel, and fit in your home, without ever having to
                  open your front door. With the LiDAR Scanner,¹ you'll be able to furnish your room with smart
                  suggestions for products that both go with your existing furniture and fit in your space.
                </span>
              </h3>

              <a href="#" className="inline-flex items-center gap-1 text-lg font-medium text-[#0066cc] hover:underline">
                View on the App Store
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M7 4L16 12L9 19"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* For All Mankind: Time Capsule AR section */}
      <section className="bg-[#f5f5f7] px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Left column - Text content */}
            <div className="flex flex-col justify-center">
              {/* App icon */}
              <div className="mb-6">
                <Image
                  src="/for-all-mankind-time-capsule-app-icon-blue-moon.jpg"
                  alt="For All Mankind: Time Capsule app icon"
                  width={80}
                  height={80}
                  className="rounded-2xl shadow-lg"
                />
              </div>

              <h3 className="mb-4 text-3xl font-semibold text-gray-900">For All Mankind: Time Capsule.</h3>

              <p className="mb-6 text-lg leading-relaxed text-gray-700 md:text-2xl">
                Bring the world of the popular Apple TV+ series <em>For All Mankind</em> right into your home. Join
                Danny Stevens — son of astronauts Gordo and Tracy Stevens — in an interactive AR experience as he
                uncovers memories from the decade between seasons 1 and 2. Examine keepsakes full of details about their
                offscreen lives, where every object tells a story.
              </p>

              <a href="#" className="inline-flex items-center gap-1 text-lg font-medium text-[#0066cc] hover:underline">
                View on the App Store
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M7 4L16 12L9 19"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>

            {/* Right column - Images */}
            <div className="relative space-y-6">
              <Image
                src="/ipad-showing-for-all-mankind-ar-time-capsule-with-.jpg"
                alt="iPad showing For All Mankind Time Capsule AR experience"
                width={900}
                height={600}
                className="h-auto w-full rounded-2xl shadow-2xl"
              />
              <div className="flex items-center justify-center">
                <Image
                  src="/iphone-showing-time-out-text-in-ar.jpg"
                  alt="iPhone showing For All Mankind AR text overlay"
                  width={200}
                  height={400}
                  className="h-auto w-auto max-w-xs rounded-3xl shadow-xl"
                />
              </div>
              <button className="flex items-center gap-2 text-lg font-medium text-[#0066cc] hover:underline">
                Pause
                <div className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#0066cc]">
                  <Pause className="h-3 w-3" fill="#0066cc" />
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* App Store discovery section with blue gradient */}
      <section className="bg-gradient-to-b from-[#4db8ff] to-[#0066cc] px-6 py-24 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
            {/* Left column - App Store icon */}
            <div className="flex justify-center lg:justify-end">
              <svg
                width="120"
                height="120"
                viewBox="0 0 120 120"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-white"
              >
                <path
                  d="M60 0C26.8629 0 0 26.8629 0 60C0 93.1371 26.8629 120 60 120C93.1371 120 120 93.1371 120 60C120 26.8629 93.1371 0 60 0Z"
                  fill="currentColor"
                />
                <path
                  d="M48.5 35L35 55H45L32.5 80L60 50H48L62.5 25L48.5 35Z"
                  fill="#4db8ff"
                  stroke="#4db8ff"
                  strokeWidth="2"
                />
                <path
                  d="M75 45C75 45 72 42 68 42C64 42 61 45 61 45L75 65L89 45C89 45 86 42 82 42C78 42 75 45 75 45Z"
                  fill="#4db8ff"
                />
                <path d="M75 55L61 75H89L75 55Z" fill="#4db8ff" />
              </svg>
            </div>

            {/* Right column - Text content */}
            <div className="text-white">
              <h2 className="mb-6 text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
                Discover more AR experiences on the App Store.
              </h2>

              <p className="mb-8 text-xl leading-relaxed md:text-2xl">
                New apps that take advantage of the power of AR are being developed all the time. And many of your
                favorite apps are adding new AR features. Find them all now on the App Store.
              </p>

              <a
                href="#"
                className="inline-flex items-center gap-2 text-xl font-medium text-white hover:underline md:text-2xl"
              >
                View augmented reality apps on the App Store
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M9 5L16 12L9 19"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ARKit 5 developer section with dark gradient */}
      <section className="bg-gradient-to-b from-[#424242] to-[#1a1a1a] px-6 py-24 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
            {/* Left column - ARKit icon */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                {/* 3D cube base */}
                <svg width="160" height="160" viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Cube shape */}
                  <path d="M80 40L120 60V100L80 120L40 100V60L80 40Z" fill="#6b6b6b" stroke="#8a8a8a" strokeWidth="2" />
                  <path d="M80 40V80M80 80L40 100M80 80L120 100" stroke="#8a8a8a" strokeWidth="2" />

                  {/* Yellow arrows pointing outward */}
                  <g className="text-[#ffd60a]">
                    {/* Top arrow */}
                    <path d="M80 25L75 35L85 35L80 25Z" fill="currentColor" />
                    <path d="M80 20L80 35" stroke="currentColor" strokeWidth="2" />

                    {/* Top-right arrow */}
                    <path d="M115 45L110 50L115 55L120 50L115 45Z" fill="currentColor" />
                    <path d="M105 50L120 50" stroke="currentColor" strokeWidth="2" />

                    {/* Bottom-right arrow */}
                    <path d="M115 105L110 100L115 95L120 100L115 105Z" fill="currentColor" />
                    <path d="M105 100L120 100" stroke="currentColor" strokeWidth="2" />

                    {/* Bottom arrow */}
                    <path d="M80 135L75 125L85 125L80 135Z" fill="currentColor" />
                    <path d="M80 120L80 135" stroke="currentColor" strokeWidth="2" />

                    {/* Bottom-left arrow */}
                    <path d="M45 105L40 100L45 95L50 100L45 105Z" fill="currentColor" />
                    <path d="M40 100L55 100" stroke="currentColor" strokeWidth="2" />

                    {/* Top-left arrow */}
                    <path d="M45 55L40 50L45 45L50 50L45 55Z" fill="currentColor" />
                    <path d="M40 50L55 50" stroke="currentColor" strokeWidth="2" />
                  </g>
                </svg>
              </div>
            </div>

            {/* Right column - Text content */}
            <div className="text-white">
              <h2 className="mb-6 text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
                Bring some wonder to the world with ARKit 5.
              </h2>

              <p className="mb-8 text-xl leading-relaxed text-gray-300 md:text-2xl">
                ARKit 5 and RealityKit are cutting-edge frameworks that make it easy for developers to create
                captivating augmented reality experiences for iPhone and iPad. Start making something to marvel at
                today.
              </p>

              <a
                href="#"
                className="inline-flex items-center gap-2 text-xl font-medium text-white hover:underline md:text-2xl"
              >
                Learn more about developing for AR
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M9 5L16 12L9 19"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Hardware and software section with image background */}
      <section className="relative overflow-hidden bg-[#f5f5f7] px-6 py-24 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Left column - Image */}
            <div className="relative">
              <Image
                src="/person-using-ipad-with-ar-jet-engine-visualization.jpg"
                alt="Person using iPad to view AR jet engine"
                width={700}
                height={800}
                className="h-auto w-full rounded-2xl shadow-2xl"
              />
            </div>

            {/* Right column - Text content */}
            <div className="flex flex-col justify-center">
              <h2 className="mb-8 text-4xl font-semibold leading-tight tracking-tight text-gray-900 md:text-5xl lg:text-6xl">
                Hardware and software designed for AR.
              </h2>

              <p className="text-xl leading-relaxed text-gray-700 md:text-2xl">
                Apple hardware and software are designed together for the best AR experience possible. Advanced cameras,
                amazing displays, motion sensors, and powerful graphics processors combine with custom machine learning
                and cutting-edge developer tools to enable realistic and engaging AR experiences. And support for AR is
                built directly into iOS and iPadOS, so you can experience AR not only from an app, but also within
                Safari, Mail, Messages, Files, and more using AR Quick Look.
              </p>
            </div>
          </div>
        </div>
      </section>

      <AppleFooter />
    </div>
  )
}
