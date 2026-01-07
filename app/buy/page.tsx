"use client"

import { useState, useEffect } from "react"
import Navigation from "@/components/navigation"
import Image from "next/image"
import BulgareFooter from "@/components/apple-footer"

export default function BuyPage() {
  const [scrollY, setScrollY] = useState(0)
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({})

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const getBackgroundColor = () => {
    if (scrollY < 10) return "from-orange-100 to-orange-50"
    if (scrollY < 2000) return "from-blue-400 to-blue-500"
    if (scrollY < 4000) return "from-yellow-400 to-yellow-500"
    if (scrollY < 6000) return "from-green-400 to-green-500"
    return "from-orange-400 to-orange-500"
  }

  const toggleCardFlip = (cardId: string) => {
    setFlippedCards((prev) => ({
      ...prev,
      [cardId]: !prev[cardId],
    }))
  }

  return (
    <div className={`min-h-screen bg-gradient-to-br ${getBackgroundColor()} transition-all duration-1000`}>
      {/* Navigation with black background */}
      <div className="bg-black">
        <Navigation />
      </div>

      {/* Wallet subheader */}
      <div className="bg-black border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-12">
            <h1 className="text-white text-lg font-medium">Wallet</h1>
          </div>
        </div>
      </div>

      {/* Announcement bar */}
      <div className="bg-black text-center py-3 border-b border-neutral-800">
        <p className="text-white text-sm">
          Now send and receive money with Apple Cash right in Wallet.{" "}
          <a href="#" className="text-blue-400 hover:text-blue-300">
            Learn more →
          </a>
        </p>
      </div>

      {/* Hero Section */}
      <div className="relative min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-lg text-neutral-600 mb-4">Wallet</p>
          <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold text-black mb-8">
            Carry one thing.
            <br />
            Everything.
          </h1>
        </div>

        <div className="relative">
          <Image
            src="/placeholder.svg?height=600&width=300"
            alt="iPhone showing Wallet app"
            width={300}
            height={600}
            className="mx-auto"
          />
        </div>
      </div>

      {/* Blue Section - Payments and Rewards */}
      <div className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <p className="text-lg text-white/80 mb-8 max-w-4xl mx-auto leading-relaxed">
            The Wallet app lives right on your iPhone. It's where you securely keep your credit and debit cards,
            eligible driver's license or state ID, transit cards, event tickets, keys, and more — all in one place. And
            it all works with iPhone or Apple Watch, so you can take less with you but always bring more.
          </p>
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-4">
            Payments
            <br />
            and Rewards
          </h2>
          <p className="text-4xl sm:text-5xl font-bold text-white/60">
            Start here.
            <br />
            Pay anywhere.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Add Credit Card - Flippable */}
          <div className="flip-card h-96">
            <div className={`flip-card-inner ${flippedCards["credit-card"] ? "flipped" : ""}`}>
              {/* Front */}
              <div className="flip-card-front bg-white rounded-3xl p-8 flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="text-3xl font-bold text-black mb-4">
                    Add a credit
                    <br />
                    or debit card.
                  </h3>
                  <p className="text-2xl font-bold text-blue-500">
                    With no
                    <br />
                    added effort.
                  </p>
                </div>
                <div className="flex-1 flex justify-center">
                  <Image
                    src="/placeholder.svg?height=400&width=200"
                    alt="iPhone with Wallet cards"
                    width={200}
                    height={400}
                  />
                </div>
                <button
                  onClick={() => toggleCardFlip("credit-card")}
                  aria-label="More"
                  className="mt-6 lg:mt-0 inline-flex h-9 w-9 items-center justify-center rounded-full border border-neutral-300 text-neutral-500 hover:bg-neutral-50"
                >
                  +
                </button>
              </div>
              {/* Back */}
              <div className="flip-card-back bg-white rounded-3xl p-8 flex flex-col justify-center">
                <button
                  onClick={() => toggleCardFlip("credit-card")}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/10 flex items-center justify-center text-black hover:bg-black/20"
                >
                  ×
                </button>
                <h3 className="text-2xl font-bold text-black mb-4">Add a Credit or Debit Card</h3>
                <p className="text-neutral-600 mb-6 leading-relaxed">
                  Adding a card to Wallet is simple — just open the Wallet app and tap the back of your iPhone with your
                  eligible credit or debit card and follow the steps on your screen. You'll have the option to add it to
                  your other devices at the same time.
                </p>
                <a href="#" className="text-blue-500 font-medium hover:text-blue-600">
                  How to add a card →
                </a>
              </div>
            </div>
          </div>

          {/* Check Balances and Apple Pay Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="bg-black rounded-3xl p-8 text-white">
              <h3 className="text-2xl font-bold text-blue-400 mb-2">Check balances.</h3>
              <p className="text-xl font-bold mb-6">
                Tap it there,
                <br />
                see it here.
              </p>
              <Image
                src="/placeholder.svg?height=300&width=150"
                alt="iPhone showing balance"
                width={150}
                height={300}
                className="mx-auto"
              />
            </div>

            <div className="bg-white rounded-3xl p-8">
              <h3 className="text-2xl font-bold text-blue-500 mb-2">Apple Pay.</h3>
              <p className="text-xl font-bold text-black mb-4">
                Buy all the ☕️ 🛍️
                <br />🎵 🗑️ ☕️ 🧮 🎁 🌸 🔧
                <br />📷 🎨 👢 👟 🎁 🧸 🎨
                <br />💻 🧸 📚 and more.
              </p>
              <p className="text-lg text-black mb-4">
                Anywhere you
                <br />
                see 📱 or 📶
              </p>
            </div>
          </div>
        </div>

        {/* Rewards Card - Flippable */}
        <div className="max-w-7xl mx-auto mb-16">
          <div className="flip-card h-96">
            <div className={`flip-card-inner ${flippedCards["rewards"] ? "flipped" : ""}`}>
              {/* Front */}
              <div className="flip-card-front bg-black rounded-3xl p-8 flex items-center justify-between">
                <div className="grid grid-cols-3 gap-4 flex-1">
                  {/* Brand icons placeholder */}
                  <div className="w-16 h-16 bg-blue-500 rounded-2xl"></div>
                  <div className="w-16 h-16 bg-green-500 rounded-2xl"></div>
                  <div className="w-16 h-16 bg-red-500 rounded-2xl"></div>
                  <div className="w-16 h-16 bg-orange-500 rounded-2xl"></div>
                  <div className="w-16 h-16 bg-yellow-500 rounded-2xl"></div>
                  <div className="w-16 h-16 bg-purple-500 rounded-2xl"></div>
                </div>
                <div className="flex-1 text-right">
                  <h3 className="text-3xl font-bold text-blue-400 mb-2">
                    Rewards
                    <br />
                    and loyalty.
                  </h3>
                  <p className="text-2xl font-bold text-white">
                    You reap
                    <br />
                    what you
                    <br />
                    store.
                  </p>
                  <button
                    onClick={() => toggleCardFlip("rewards")}
                    aria-label="Learn more about rewards"
                    className="mt-6 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/80 hover:bg-white/10"
                  >
                    +
                  </button>
                </div>
              </div>
              {/* Back */}
              <div className="flip-card-back bg-black rounded-3xl p-8 flex flex-col justify-center text-white">
                <button
                  onClick={() => toggleCardFlip("rewards")}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20"
                >
                  ×
                </button>
                <h3 className="text-2xl font-bold text-blue-400 mb-4">Rewards and Loyalty</h3>
                <p className="text-white/80 mb-6 leading-relaxed">
                  Store your favorite loyalty cards and rewards programs right in Wallet. Earn points, get discounts,
                  and never miss out on rewards from your favorite brands and retailers.
                </p>
                <a href="#" className="text-blue-400 font-medium hover:text-blue-300">
                  Learn more about rewards →
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Apple Cash Card - Flippable */}
        <div className="max-w-7xl mx-auto">
          <div className="flip-card h-96">
            <div className={`flip-card-inner ${flippedCards["apple-cash"] ? "flipped" : ""}`}>
              {/* Front */}
              <div className="flip-card-front bg-black rounded-3xl p-8 flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="text-3xl font-bold text-blue-400 mb-2">Apple Cash.</h3>
                  <p className="text-2xl font-bold text-white mb-6">
                    Send cash with
                    <br />a text or a tap.
                  </p>
                </div>
                <div className="flex-1 flex justify-center">
                  <Image
                    src="/placeholder.svg?height=300&width=400"
                    alt="Apple Cash transfer"
                    width={400}
                    height={300}
                  />
                </div>
                <button
                  onClick={() => toggleCardFlip("apple-cash")}
                  aria-label="More on Apple Cash"
                  className="mt-6 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/80 hover:bg-white/10"
                >
                  +
                </button>
              </div>
              {/* Back */}
              <div className="flip-card-back bg-black rounded-3xl p-8 flex flex-col justify-center text-white">
                <button
                  onClick={() => toggleCardFlip("apple-cash")}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20"
                >
                  ×
                </button>
                <h3 className="text-2xl font-bold text-blue-400 mb-4">Apple Cash</h3>
                <p className="text-white/80 mb-6 leading-relaxed">
                  Send and receive money instantly with Apple Cash. Use it to pay friends, split bills, or make
                  purchases anywhere Apple Pay is accepted. It's secure, private, and works seamlessly with Messages and
                  Wallet.
                </p>
                <a href="#" className="text-blue-400 font-medium hover:text-blue-300">
                  Learn more about Apple Cash →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Yellow Section - Identity Cards */}
      <div className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-8">Identity Cards</h2>
          <p className="text-4xl sm:text-5xl font-bold text-yellow-200">
            Always on hand.
            <br />
            Or wrist.
          </p>
        </div>

        {/* Employee Badge and Student ID Cards */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Employee Badge - Flippable */}
          <div className="flip-card h-96">
            <div className={`flip-card-inner ${flippedCards["employee-badge"] ? "flipped" : ""}`}>
              {/* Front */}
              <div className="flip-card-front bg-black rounded-3xl p-8 relative">
                <div className="text-left">
                  <h3 className="text-2xl font-bold text-yellow-400 mb-2">Employee badge.</h3>
                  <p className="text-xl font-bold text-white mb-6">
                    Works wonders
                    <br />
                    at work.
                  </p>
                </div>
                <div className="absolute bottom-8 left-8">
                  <Image
                    src="/placeholder.svg?height=300&width=150"
                    alt="Employee badge on iPhone"
                    width={150}
                    height={300}
                  />
                </div>
                <button
                  onClick={() => toggleCardFlip("employee-badge")}
                  aria-label="More about employee badges"
                  className="absolute bottom-8 right-8 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/80 hover:bg-white/10"
                >
                  +
                </button>
              </div>
              {/* Back */}
              <div className="flip-card-back bg-black rounded-3xl p-8 flex flex-col justify-center text-white">
                <button
                  onClick={() => toggleCardFlip("employee-badge")}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20"
                >
                  ×
                </button>
                <h3 className="text-2xl font-bold text-yellow-400 mb-4">Employee Badge</h3>
                <p className="text-white/80 mb-6 leading-relaxed">
                  Add your employee badge to Wallet for secure, contactless access to your workplace. Tap your iPhone or
                  Apple Watch to unlock doors, access restricted areas, and streamline your workday.
                </p>
                <a href="#" className="text-yellow-400 font-medium hover:text-yellow-300">
                  Learn more about employee badges →
                </a>
              </div>
            </div>
          </div>

          {/* Student ID - Flippable */}
          <div className="flip-card h-96">
            <div className={`flip-card-inner ${flippedCards["student-id"] ? "flipped" : ""}`}>
              {/* Front */}
              <div className="flip-card-front bg-black rounded-3xl p-8 relative">
                <div className="text-left">
                  <h3 className="text-2xl font-bold text-yellow-400 mb-2">Student ID.</h3>
                  <p className="text-xl font-bold text-white mb-6">
                    Big app on
                    <br />
                    campus.
                  </p>
                </div>
                <div className="absolute bottom-8 left-8">
                  <Image
                    src="/placeholder.svg?height=200&width=200"
                    alt="Student ID on Apple Watch"
                    width={200}
                    height={200}
                  />
                </div>
                <button
                  onClick={() => toggleCardFlip("student-id")}
                  aria-label="More about student IDs"
                  className="absolute bottom-8 right-8 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/80 hover:bg-white/10"
                >
                  +
                </button>
              </div>
              {/* Back */}
              <div className="flip-card-back bg-black rounded-3xl p-8 flex flex-col justify-center text-white">
                <button
                  onClick={() => toggleCardFlip("student-id")}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20"
                >
                  ×
                </button>
                <h3 className="text-2xl font-bold text-yellow-400 mb-4">Student ID</h3>
                <p className="text-white/80 mb-6 leading-relaxed">
                  Store your student ID in Wallet for easy access around campus. Use it for dining, library access, dorm
                  entry, and more. Works with both iPhone and Apple Watch for ultimate convenience.
                </p>
                <a href="#" className="text-yellow-400 font-medium hover:text-yellow-300">
                  Learn more about student IDs →
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Driver's License Card */}
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-3xl p-8 flex items-center justify-between">
            <div className="flex-1">
              <h3 className="text-3xl font-bold text-yellow-500 mb-4">
                Driver's
                <br />
                license
                <br />
                and state ID.
              </h3>
              <p className="text-2xl font-bold text-black">
                Now on
                <br />
                iPhone.
              </p>
            </div>
            <div className="flex-1 flex justify-center">
              <Image
                src="/placeholder.svg?height=400&width=200"
                alt="Driver's license on iPhone"
                width={200}
                height={400}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Green Section - Transit and Tickets */}
      <div className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-8">Transit and Tickets</h2>
          <p className="text-4xl sm:text-5xl font-bold text-green-200">
            Your even more
            <br />
            mobile device.
          </p>
        </div>

        {/* Theme Parks and Sports Cards */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Theme Parks - Flippable */}
          <div className="flip-card h-96">
            <div className={`flip-card-inner ${flippedCards["theme-parks"] ? "flipped" : ""}`}>
              <div className="flip-card-front bg-white rounded-3xl p-8 flex items-center justify-between relative">
                <div className="flex-1">
                  <h3 className="text-green-500 text-2xl font-bold mb-4">Theme parks.</h3>
                  <p className="text-black text-3xl font-bold leading-tight">
                    Your ticket to ride, enter, eat, and smile.
                  </p>
                </div>
                <div className="flex-1 flex justify-center">
                  <Image
                    src="/placeholder.svg?height=300&width=200"
                    alt="iPhone with Disney ticket"
                    width={200}
                    height={300}
                    className="object-contain"
                  />
                </div>
                <button
                  onClick={() => toggleCardFlip("theme-parks")}
                  className="absolute bottom-6 right-6 w-12 h-12 bg-gray-600 rounded-full flex items-center justify-center text-white text-2xl hover:bg-gray-700 transition-colors"
                >
                  +
                </button>
              </div>
              <div className="flip-card-back bg-white rounded-3xl p-8 flex flex-col justify-center relative">
                <h3 className="text-2xl font-bold mb-4">Theme Park Tickets</h3>
                <p className="text-gray-600 mb-6">
                  Store your theme park tickets, season passes, and event tickets right in Wallet. Skip the lines and
                  tap to enter with your iPhone or Apple Watch.
                </p>
                <div className="space-y-2">
                  <p className="text-sm text-gray-500">• Disney World & Disneyland</p>
                  <p className="text-sm text-gray-500">• Universal Studios</p>
                  <p className="text-sm text-gray-500">• Six Flags & Cedar Fair parks</p>
                  <p className="text-sm text-gray-500">• Local attractions & events</p>
                </div>
                <button
                  onClick={() => toggleCardFlip("theme-parks")}
                  className="absolute top-6 right-6 w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white text-lg hover:bg-gray-700 transition-colors"
                >
                  ×
                </button>
              </div>
            </div>
          </div>

          {/* Sports Events - Flippable */}
          <div className="flip-card h-96">
            <div className={`flip-card-inner ${flippedCards["sports-events"] ? "flipped" : ""}`}>
              <div className="flip-card-front bg-gray-900 rounded-3xl p-8 flex items-center justify-between relative">
                <div className="flex-1">
                  <h3 className="text-green-400 text-2xl font-bold mb-4">Sports and live events.</h3>
                </div>
                <div className="flex-1 flex justify-center">
                  <Image
                    src="/placeholder.svg?height=300&width=200"
                    alt="iPhone with sports ticket"
                    width={200}
                    height={300}
                    className="object-contain"
                  />
                </div>
                <button
                  onClick={() => toggleCardFlip("sports-events")}
                  className="absolute bottom-6 right-6 w-12 h-12 bg-gray-600 rounded-full flex items-center justify-center text-white text-2xl hover:bg-gray-700 transition-colors"
                >
                  +
                </button>
              </div>
              <div className="flip-card-back bg-gray-900 rounded-3xl p-8 flex flex-col justify-center relative">
                <h3 className="text-white text-2xl font-bold mb-4">Sports & Live Events</h3>
                <p className="text-gray-300 mb-6">
                  Never miss the action with digital tickets for sports games, concerts, and live events stored securely
                  in your Wallet.
                </p>
                <div className="space-y-2">
                  <p className="text-sm text-gray-400">• MLB, NBA, NFL, NHL games</p>
                  <p className="text-sm text-gray-400">• Concerts & music festivals</p>
                  <p className="text-sm text-gray-400">• Theater & comedy shows</p>
                  <p className="text-sm text-gray-400">• Conference & event tickets</p>
                </div>
                <button
                  onClick={() => toggleCardFlip("sports-events")}
                  className="absolute top-6 right-6 w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white text-lg hover:bg-gray-700 transition-colors"
                >
                  ×
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Express Mode and Boarding Passes Cards */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Express Mode - Flippable */}
          <div className="flip-card h-96">
            <div className={`flip-card-inner ${flippedCards["express-mode"] ? "flipped" : ""}`}>
              <div className="flip-card-front bg-gray-900 rounded-3xl p-8 flex items-center justify-between relative overflow-hidden">
                {/* Transit Map Background */}
                <div className="absolute inset-0 opacity-20">
                  <div className="w-full h-full relative">
                    <div className="absolute top-4 left-4 w-32 h-1 bg-orange-400 rounded-full"></div>
                    <div className="absolute top-8 left-8 w-1 h-16 bg-green-400 rounded-full"></div>
                    <div className="absolute top-16 right-8 w-24 h-1 bg-blue-400 rounded-full"></div>
                    <div className="absolute bottom-8 left-12 w-20 h-1 bg-red-400 rounded-full"></div>
                  </div>
                </div>
                <div className="flex-1 relative z-10">
                  <h3 className="text-green-400 text-2xl font-bold mb-4">Express Mode.</h3>
                  <p className="text-white text-3xl font-bold leading-tight">
                    Tap. Ride.
                    <br />
                    Done.
                  </p>
                </div>
                <div className="flex-1 flex justify-center relative z-10">
                  <Image
                    src="/placeholder.svg?height=300&width=200"
                    alt="iPhone with transit card"
                    width={200}
                    height={300}
                    className="object-contain"
                  />
                </div>
                <button
                  onClick={() => toggleCardFlip("express-mode")}
                  className="absolute bottom-6 right-6 w-12 h-12 bg-gray-600 rounded-full flex items-center justify-center text-white text-2xl hover:bg-gray-700 transition-colors z-10"
                >
                  +
                </button>
              </div>
              <div className="flip-card-back bg-gray-900 rounded-3xl p-8 flex flex-col justify-center relative">
                <h3 className="text-white text-2xl font-bold mb-4">Express Mode</h3>
                <p className="text-gray-300 mb-6">
                  With Express Mode, you can use transit cards without waking or unlocking your iPhone. Just hold your
                  device near the reader and go.
                </p>
                <div className="space-y-2">
                  <p className="text-sm text-gray-400">• No Face ID or Touch ID required</p>
                  <p className="text-sm text-gray-400">• Works even with low battery</p>
                  <p className="text-sm text-gray-400">• Supported in major cities worldwide</p>
                  <p className="text-sm text-gray-400">• Compatible with Apple Watch</p>
                </div>
                <button
                  onClick={() => toggleCardFlip("express-mode")}
                  className="absolute top-6 right-6 w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white text-lg hover:bg-gray-700 transition-colors"
                >
                  ×
                </button>
              </div>
            </div>
          </div>

          {/* Boarding Passes - Flippable */}
          <div className="flip-card h-96">
            <div className={`flip-card-inner ${flippedCards["boarding-passes"] ? "flipped" : ""}`}>
              <div className="flip-card-front bg-white rounded-3xl p-8 flex items-center justify-between relative">
                <div className="flex-1">
                  <h3 className="text-green-500 text-2xl font-bold mb-4">Boarding passes.</h3>
                </div>
                <div className="flex-1 flex justify-center">
                  <Image
                    src="/placeholder.svg?height=300&width=200"
                    alt="iPhone with boarding pass"
                    width={200}
                    height={300}
                    className="object-contain"
                  />
                </div>
                <button
                  onClick={() => toggleCardFlip("boarding-passes")}
                  className="absolute bottom-6 right-6 w-12 h-12 bg-gray-600 rounded-full flex items-center justify-center text-white text-2xl hover:bg-gray-700 transition-colors"
                >
                  +
                </button>
              </div>
              <div className="flip-card-back bg-white rounded-3xl p-8 flex flex-col justify-center relative">
                <h3 className="text-2xl font-bold mb-4">Boarding Passes</h3>
                <p className="text-gray-600 mb-6">
                  Get your boarding passes delivered straight to Wallet. Check in, get gate updates, and board your
                  flight with just a tap.
                </p>
                <div className="space-y-2">
                  <p className="text-sm text-gray-500">• Automatic check-in reminders</p>
                  <p className="text-sm text-gray-500">• Real-time gate & delay updates</p>
                  <p className="text-sm text-gray-500">• Works with all major airlines</p>
                  <p className="text-sm text-gray-500">• Share passes with family</p>
                </div>
                <button
                  onClick={() => toggleCardFlip("boarding-passes")}
                  className="absolute top-6 right-6 w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white text-lg hover:bg-gray-700 transition-colors"
                >
                  ×
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Yellow Section - Keys */}
      <div className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <p className="text-lg text-white/80 mb-4">Keys</p>
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-yellow-200 mb-8">Now with less key.</h2>
        </div>

        {/* Home Key Card */}
        <div className="max-w-7xl mx-auto mb-16">
          <div className="flip-card h-96">
            <div className={`flip-card-inner ${flippedCards["home-key"] ? "flipped" : ""}`}>
              <div className="flip-card-front bg-white rounded-3xl p-8 flex items-center justify-between relative">
                <div className="flex-1">
                  <h3 className="text-yellow-500 text-2xl font-bold mb-4">Home key.</h3>
                  <p className="text-black text-3xl font-bold leading-tight">
                    So nice
                    <br />
                    to come
                    <br />
                    home to.
                  </p>
                </div>
                <div className="flex-1 flex justify-center">
                  <Image
                    src="/placeholder.svg?height=300&width=250"
                    alt="Apple Watch with home key"
                    width={250}
                    height={300}
                    className="object-contain"
                  />
                </div>
                <button
                  onClick={() => toggleCardFlip("home-key")}
                  className="absolute bottom-6 right-6 w-12 h-12 bg-gray-600 rounded-full flex items-center justify-center text-white text-2xl hover:bg-gray-700 transition-colors"
                >
                  +
                </button>
              </div>
              <div className="flip-card-back bg-white rounded-3xl p-8 flex flex-col justify-center relative">
                <h3 className="text-2xl font-bold mb-4">Home Key</h3>
                <p className="text-gray-600 mb-6">
                  Turn your iPhone and Apple Watch into your house key. Unlock your door with just a tap, and never
                  worry about being locked out again.
                </p>
                <div className="space-y-2">
                  <p className="text-sm text-gray-500">• Works with compatible smart locks</p>
                  <p className="text-sm text-gray-500">• Share keys with family & friends</p>
                  <p className="text-sm text-gray-500">• Set time-based access</p>
                  <p className="text-sm text-gray-500">• Ultra Wideband for hands-free unlock</p>
                </div>
                <button
                  onClick={() => toggleCardFlip("home-key")}
                  className="absolute top-6 right-6 w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white text-lg hover:bg-gray-700 transition-colors"
                >
                  ×
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Hotel Key and Car Key Cards */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Hotel Key - Flippable */}
          <div className="flip-card h-96">
            <div className={`flip-card-inner ${flippedCards["hotel-key"] ? "flipped" : ""}`}>
              <div className="flip-card-front bg-gray-900 rounded-3xl p-8 flex items-center justify-between relative">
                <div className="flex-1">
                  <h3 className="text-yellow-400 text-2xl font-bold mb-4">Hotel key.</h3>
                  <p className="text-white text-3xl font-bold leading-tight">
                    A new level of
                    <br />
                    room service.
                  </p>
                </div>
                <div className="flex-1 flex justify-center">
                  <Image
                    src="/placeholder.svg?height=300&width=200"
                    alt="iPhone with hotel key"
                    width={200}
                    height={300}
                    className="object-contain"
                  />
                </div>
                <button
                  onClick={() => toggleCardFlip("hotel-key")}
                  className="absolute bottom-6 right-6 w-12 h-12 bg-gray-600 rounded-full flex items-center justify-center text-white text-2xl hover:bg-gray-700 transition-colors"
                >
                  +
                </button>
              </div>
              <div className="flip-card-back bg-gray-900 rounded-3xl p-8 flex flex-col justify-center relative">
                <h3 className="text-white text-2xl font-bold mb-4">Hotel Key</h3>
                <p className="text-gray-300 mb-6">
                  Skip the front desk and go straight to your room. Many hotels now offer digital keys that work with
                  your iPhone and Apple Watch.
                </p>
                <div className="space-y-2">
                  <p className="text-sm text-gray-400">• Major hotel chains supported</p>
                  <p className="text-sm text-gray-400">• Check-in from your phone</p>
                  <p className="text-sm text-gray-400">• Access elevators & amenities</p>
                  <p className="text-sm text-gray-400">• Automatic checkout</p>
                </div>
                <button
                  onClick={() => toggleCardFlip("hotel-key")}
                  className="absolute top-6 right-6 w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white text-lg hover:bg-gray-700 transition-colors"
                >
                  ×
                </button>
              </div>
            </div>
          </div>

          {/* Car Key - Flippable */}
          <div className="flip-card h-96">
            <div className={`flip-card-inner ${flippedCards["car-key"] ? "flipped" : ""}`}>
              <div className="flip-card-front bg-white rounded-3xl p-8 flex items-center justify-between relative">
                <div className="flex-1">
                  <h3 className="text-yellow-500 text-2xl font-bold mb-4">Car key.</h3>
                  <p className="text-black text-3xl font-bold leading-tight">
                    Leave the keys.
                    <br />
                    Take the wheel.
                  </p>
                </div>
                <div className="flex-1 flex justify-center">
                  <Image
                    src="/placeholder.svg?height=300&width=200"
                    alt="iPhone with car key"
                    width={200}
                    height={300}
                    className="object-contain"
                  />
                </div>
                <button
                  onClick={() => toggleCardFlip("car-key")}
                  className="absolute bottom-6 right-6 w-12 h-12 bg-gray-600 rounded-full flex items-center justify-center text-white text-2xl hover:bg-gray-700 transition-colors"
                >
                  +
                </button>
              </div>
              <div className="flip-card-back bg-white rounded-3xl p-8 flex flex-col justify-center relative">
                <h3 className="text-2xl font-bold mb-4">Car Key</h3>
                <p className="text-gray-600 mb-6">
                  Use your iPhone as your car key. Unlock, lock, and start compatible vehicles with just a tap or by
                  keeping your phone in your pocket.
                </p>
                <div className="space-y-2">
                  <p className="text-sm text-gray-500">• BMW, Genesis, Hyundai & more</p>
                  <p className="text-sm text-gray-500">• Share keys with family</p>
                  <p className="text-sm text-gray-500">• Remote start & climate control</p>
                  <p className="text-sm text-gray-500">• Works with Apple Watch</p>
                </div>
                <button
                  onClick={() => toggleCardFlip("car-key")}
                  className="absolute top-6 right-6 w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white text-lg hover:bg-gray-700 transition-colors"
                >
                  ×
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* The Gym Card */}
        <div className="max-w-7xl mx-auto">
          <div className="flip-card h-96">
            <div className={`flip-card-inner ${flippedCards["gym-key"] ? "flipped" : ""}`}>
              <div className="flip-card-front bg-white rounded-3xl p-8 flex flex-col items-center justify-center relative">
                <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mb-6">
                  <div className="w-8 h-8 bg-white rounded-full"></div>
                </div>
                <h3 className="text-black text-3xl font-bold text-center">The Gym</h3>
                <button
                  onClick={() => toggleCardFlip("gym-key")}
                  className="absolute bottom-6 right-6 w-12 h-12 bg-gray-600 rounded-full flex items-center justify-center text-white text-2xl hover:bg-gray-700 transition-colors"
                >
                  +
                </button>
              </div>
              <div className="flip-card-back bg-white rounded-3xl p-8 flex flex-col justify-center relative">
                <h3 className="text-2xl font-bold mb-4">Gym & Fitness Access</h3>
                <p className="text-gray-600 mb-6">
                  Store your gym membership, fitness class passes, and wellness center access cards in Wallet for easy
                  entry to your favorite fitness facilities.
                </p>
                <div className="space-y-2">
                  <p className="text-sm text-gray-500">• Gym & fitness center access</p>
                  <p className="text-sm text-gray-500">• Class reservations & check-ins</p>
                  <p className="text-sm text-gray-500">• Locker assignments</p>
                  <p className="text-sm text-gray-500">• Member benefits & rewards</p>
                </div>
                <button
                  onClick={() => toggleCardFlip("gym-key")}
                  className="absolute top-6 right-6 w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white text-lg hover:bg-gray-700 transition-colors"
                >
                  ×
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Apple Wallet Security Section */}
      <div className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-amber-100 to-amber-50">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl p-12 text-center">
            {/* Apple Logo */}
            <div className="mb-8">
              <svg className="w-12 h-12 mx-auto text-black" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
            </div>

            {/* Main Heading */}
            <h2 className="text-5xl sm:text-6xl font-bold text-black mb-8 leading-tight">
              The wall
              <br />
              around Wallet.
            </h2>

            {/* Description Text */}
            <p className="text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto">
              Wallet takes full advantage of the privacy and security built into iPhone, which is designed to protect
              your identity and keep what's yours yours. When you make a purchase, Apple Pay uses a unique transaction
              code, so your card number is never shared with a merchant or put on Apple servers. And there's no need to
              carry physical cards or touch buttons in stores. So it's safe to say you'll feel safer.
            </p>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-black mb-16 text-center">
            Questions? Answers.
          </h2>

          <div className="space-y-0">
            <div className="border-b border-gray-200 py-6">
              <button className="flex items-center justify-between w-full text-left">
                <span className="text-xl font-medium text-black">What is Apple Wallet?</span>
                <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>

            <div className="border-b border-gray-200 py-6">
              <button className="flex items-center justify-between w-full text-left">
                <span className="text-xl font-medium text-black">How safe is Apple Wallet?</span>
                <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>

            <div className="border-b border-gray-200 py-6">
              <button className="flex items-center justify-between w-full text-left">
                <span className="text-xl font-medium text-black">How do I use Apple Wallet?</span>
                <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>

            <div className="border-b border-gray-200 py-6">
              <button className="flex items-center justify-between w-full text-left">
                <span className="text-xl font-medium text-black">
                  How do I connect a card and view my card balance?
                </span>
                <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>

            <div className="border-b border-gray-200 py-6">
              <button className="flex items-center justify-between w-full text-left">
                <span className="text-xl font-medium text-black">
                  What is the difference between Apple Pay and Apple Wallet?
                </span>
                <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <BulgareFooter />

      <style jsx>{`
        .flip-card {
          background-color: transparent;
          perspective: 1000px;
        }

        .flip-card-inner {
          position: relative;
          width: 100%;
          height: 100%;
          text-align: center;
          transition: transform 0.8s;
          transform-style: preserve-3d;
        }

        .flip-card-inner.flipped {
          transform: rotateX(180deg);
        }

        .flip-card-front, .flip-card-back {
          position: absolute;
          width: 100%;
          height: 100%;
          -webkit-backface-visibility: hidden;
          backface-visibility: hidden;
        }

        .flip-card-back {
          transform: rotateX(180deg);
        }
      `}</style>
    </div>
  )
}
