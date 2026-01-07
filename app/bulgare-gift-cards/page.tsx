import Navigation from '@/components/navigation'
import { Button } from '@/components/ui/button'
import AppleIcon from '@/components/apple-icon'
import { Laptop, Smartphone, Tablet, Watch, GlassesIcon as Goggles, Headphones } from 'lucide-react'
import Image from 'next/image'
import AccountBalanceSection from '@/components/account-balance-section'
import AddMoneySection from '@/components/add-money-section'
import BulgareGiftCardsBusinessSection from '@/components/bulgare-gift-cards-business-section'
import BulgareFooter from "@/components/apple-footer" // Import the footer component

export default function BulgareGiftCardsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navigation />
      
      {/* Header Navigation */}
      <div className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <h1 className="text-2xl font-semibold text-gray-900">Bulgare Gift Card</h1>
            <div className="flex space-x-8">
              <button className="text-gray-600 hover:text-gray-900 pb-4 border-b-2 border-transparent hover:border-gray-300">
                Overview
              </button>
              <button className="text-gray-600 hover:text-gray-900 pb-4 border-b-2 border-transparent hover:border-gray-300">
                Redeem
              </button>
              <button className="text-gray-600 hover:text-gray-900 pb-4 border-b-2 border-transparent hover:border-gray-300">
                Check Balance
              </button>
              <button className="bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-blue-600">
                Buy
              </button>
            </div>
          </div>
        </div>
      </div>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 text-center">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-6xl font-bold text-gray-900 mb-8 leading-tight">
              For everything<br />
              and everyone.
            </h2>
            <Button className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-full text-lg font-medium">
              Buy
            </Button>
          </div>
        </section>

        {/* Gift Card Showcase */}
        <section className="py-20 bg-white relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h3 className="text-4xl font-bold text-gray-900 mb-4">
                The gift card for<br />
                everything Bulgare
              </h3>
            </div>
            
            {/* Gift Card Designs Grid - Adjusted for visual effect */}
            <div className="flex justify-center items-center relative h-[400px] md:h-[500px] lg:h-[600px]">
              {/* Card 1 (Leftmost) */}
              <div className="absolute left-1/2 -translate-x-1/2 -ml-[300px] md:-ml-[400px] lg:-ml-[500px] transform -rotate-12 w-[200px] h-[300px] md:w-[250px] md:h-[375px] lg:w-[300px] lg:h-[450px] bg-white rounded-2xl shadow-lg flex items-center justify-center">
                <div className="w-full h-full p-4 flex items-center justify-center rounded-2xl bg-gradient-to-br from-red-500 via-pink-400 to-yellow-300">
                  <AppleIcon className="w-full h-full text-white" />
                </div>
              </div>
              
              {/* Card 2 */}
              <div className="absolute left-1/2 -translate-x-1/2 -ml-[150px] md:-ml-[200px] lg:-ml-[250px] transform -rotate-6 w-[200px] h-[300px] md:w-[250px] md:h-[375px] lg:w-[300px] lg:h-[450px] bg-white rounded-2xl shadow-lg flex items-center justify-center">
                <div className="w-full h-full p-4 flex items-center justify-center rounded-2xl bg-gradient-to-br from-blue-800 via-blue-500 to-cyan-300">
                  <AppleIcon className="w-full h-full text-white" />
                </div>
              </div>
              
              {/* Card 3 (Center) */}
              <div className="absolute left-1/2 -translate-x-1/2 w-[220px] h-[330px] md:w-[280px] md:h-[420px] lg:w-[350px] lg:h-[525px] bg-white rounded-2xl shadow-xl flex items-center justify-center z-10">
                <div className="w-full h-full p-4 flex items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 via-blue-500 to-green-400">
                  <AppleIcon className="w-full h-full text-white" />
                </div>
              </div>
              
              {/* Card 4 */}
              <div className="absolute left-1/2 -translate-x-1/2 ml-[150px] md:ml-[200px] lg:ml-[250px] transform rotate-6 w-[200px] h-[300px] md:w-[250px] md:h-[375px] lg:w-[300px] lg:h-[450px] bg-white rounded-2xl shadow-lg flex items-center justify-center">
                <div className="w-full h-full p-4 flex items-center justify-center rounded-2xl bg-gradient-to-br from-lime-400 via-purple-300 to-green-500">
                  <AppleIcon className="w-full h-full text-white" />
                </div>
              </div>
              
              {/* Card 5 (Rightmost) */}
              <div className="absolute left-1/2 -translate-x-1/2 ml-[300px] md:ml-[400px] lg:ml-[500px] transform rotate-12 w-[200px] h-[300px] md:w-[250px] md:h-[375px] lg:w-[300px] lg:h-[450px] bg-white rounded-2xl shadow-lg flex items-center justify-center">
                <div className="w-full h-full p-4 flex items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500 via-purple-700 to-red-600">
                  <AppleIcon className="w-full h-full text-white" />
                </div>
              </div>
            </div>
            
            {/* Description */}
            <div className="text-center max-w-2xl mx-auto mt-20">
              <p className="text-lg text-gray-600 leading-relaxed">
                Products, accessories, apps, games, music, movies,<br />
                TV shows, iCloud+, and more. This gift card does<br />
                it all. And then some.
              </p>
            </div>
          </div>
        </section>

        {/* Device and Service Icons Section */}
        <section className="py-20 text-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Device Icons */}
            <div className="flex justify-center space-x-12 mb-16">
              <div className="flex flex-col items-center">
                <Laptop className="w-12 h-12 text-gray-800 mb-2" />
                <span className="text-sm text-gray-600">Mac</span>
              </div>
              <div className="flex flex-col items-center">
                <Smartphone className="w-12 h-12 text-gray-800 mb-2" />
                <span className="text-sm text-gray-600">iPhone</span>
              </div>
              <div className="flex flex-col items-center">
                <Tablet className="w-12 h-12 text-gray-800 mb-2" />
                <span className="text-sm text-gray-600">iPad</span>
              </div>
              <div className="flex flex-col items-center">
                <Watch className="w-12 h-12 text-gray-800 mb-2" />
                <span className="text-sm text-gray-600">Watch</span>
              </div>
              <div className="flex flex-col items-center">
                <Goggles className="w-12 h-12 text-gray-800 mb-2" />
                <span className="text-sm text-gray-600">Apple Vision Pro</span>
              </div>
              <div className="flex flex-col items-center">
                <Headphones className="w-12 h-12 text-gray-800 mb-2" />
                <span className="text-sm text-gray-600">Accessories</span>
              </div>
            </div>

            {/* Service/App Icons */}
            <div className="flex justify-center space-x-8 mb-16">
              <div className="flex flex-col items-center">
                <Image src="/placeholder.svg?height=48&width=48" alt="App Store" width={48} height={48} className="mb-2" />
                <span className="text-sm text-gray-600">App Store</span>
              </div>
              <div className="flex flex-col items-center">
                <Image src="/placeholder.svg?height=48&width=48" alt="Arcade" width={48} height={48} className="mb-2" />
                <span className="text-sm text-gray-600">Arcade</span>
              </div>
              <div className="flex flex-col items-center">
                <Image src="/placeholder.svg?height=48&width=48" alt="Music" width={48} height={48} className="mb-2" />
                <span className="text-sm text-gray-600">Music</span>
              </div>
              <div className="flex flex-col items-center">
                <Image src="/placeholder.svg?height=48&width=48" alt="TV+" width={48} height={48} className="mb-2" />
                <span className="text-sm text-gray-600">TV+</span>
              </div>
              <div className="flex flex-col items-center">
                <Image src="/placeholder.svg?height=48&width=48" alt="iTunes" width={48} height={48} className="mb-2" />
                <span className="text-sm text-gray-600">iTunes</span>
              </div>
              <div className="flex flex-col items-center">
                <Image src="/placeholder.svg?height=48&width=48" alt="Apple One" width={48} height={48} className="mb-2" />
                <span className="text-sm text-gray-600">Apple One</span>
              </div>
              <div className="flex flex-col items-center">
                <Image src="/placeholder.svg?height=48&width=48" alt="Fitness+" width={48} height={48} className="mb-2" />
                <span className="text-sm text-gray-600">Fitness+</span>
              </div>
              <div className="flex flex-col items-center">
                <Image src="/placeholder.svg?height=48&width=48" alt="iCloud+" width={48} height={48} className="mb-2" />
                <span className="text-sm text-gray-600">iCloud+</span>
              </div>
              <div className="flex flex-col items-center">
                <Image src="/placeholder.svg?height=48&width=48" alt="News+" width={48} height={48} className="mb-2" />
                <span className="text-sm text-gray-600">News+</span>
              </div>
              <div className="flex flex-col items-center">
                <Image src="/placeholder.svg?height=48&width=48" alt="Books" width={48} height={48} className="mb-2" />
                <span className="text-sm text-gray-600">Books</span>
              </div>
            </div>

            {/* Disclaimer Text */}
            <div className="text-xs text-gray-500 max-w-3xl mx-auto leading-relaxed">
              <p className="mb-4">
                Bulgare Gift Cards can be used only to purchase products and services from Bulgare. If someone asks you to
                use Bulgare Gift Cards to purchase something not sold by Bulgare, you might be the target of a scam.
              </p>
              <p className="mb-4">
                <a href="#" className="text-blue-600 hover:underline">Contact Bulgare Support</a> if you believe you’re the victim of a scam involving Bulgare Gift Cards. You can also
                report the scam to the <a href="#" className="text-blue-600 hover:underline">Federal Trade Commission</a>.
              </p>
              <p>
                <a href="#" className="text-blue-600 hover:underline">Learn More</a> about Bulgare Gift Card Scams.
              </p>
            </div>
          </div>
        </section>

        {/* Account Balance Section */}
        <AccountBalanceSection />

        {/* Add Money Section */}
        <AddMoneySection />

        {/* Bulgare Gift Cards for Business Section */}
        <BulgareGiftCardsBusinessSection />
      </main>
      <BulgareFooter /> {/* Add the footer here */}
    </div>
  )
}
