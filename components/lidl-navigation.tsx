import Link from "next/link"
import Image from "next/image"
import { Search, User, Truck, ShoppingCart, ChevronDown, RotateCcw } from "lucide-react"

export default function BeyouNavigation() {
  return (
    <div className="w-full">
      {/* Main Header */}
      <div className="bg-[#8fd3f6] px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo and Pickup/Delivery Section */}
          <div className="flex items-center space-x-6">
            <Link href="/grocery-and-beverage" className="flex items-center">
              <Image
                src="/images/beyou-logo.png"
                alt="BeYou Лого"
                width={160}
                height={100}
                className="object-contain"
              />
            </Link>

            {/* Pickup or Delivery Section */}
            <div className="hidden lg:flex items-center bg-[#1253a6] rounded-full px-4 py-3 text-white cursor-pointer hover:bg-[#1051a5] transition-colors">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mr-3">
                <Truck className="w-5 h-5 text-[#1253a6]" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center">
                  <span className="font-semibold text-sm mr-1">Вземане или доставка?</span>
                  <ChevronDown className="w-4 h-4" />
                </div>
                <span className="text-xs opacity-90">София, 1000 • София Център...</span>
              </div>
            </div>
          </div>

          {/* Right Side - Search, Cart, Store Locator, Sign In */}
          <div className="flex items-center space-x-4">
            {/* Search Bar */}
            <div className="hidden md:flex items-center bg-[#f9f9de] rounded-full px-4 py-2 min-w-[300px]">
              <input
                type="text"
                placeholder="Търсене на продукти и рецепти"
                className="bg-transparent flex-1 text-sm text-gray-700 placeholder-gray-500 outline-none"
              />
              <Search className="w-5 h-5 text-gray-600 ml-2" />
            </div>

            {/* Reorder/My Items */}
            <div className="hidden lg:flex items-center text-[#1051a5] hover:text-[#1d5ead] transition-colors cursor-pointer">
              <RotateCcw className="w-5 h-5 mr-1" />
              <span className="text-sm font-medium">Повторна поръчка/Моите артикули</span>
            </div>

            {/* Cart with item count and price */}
            <div className="flex items-center text-[#1051a5] hover:text-[#1d5ead] transition-colors cursor-pointer">
              <div className="relative">
                <ShoppingCart className="w-6 h-6" />
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  3
                </span>
              </div>
              <div className="hidden sm:block ml-2">
                <div className="text-xs font-semibold">Количка</div>
                <div className="text-xs">48.99 лв</div>
              </div>
            </div>

            <Link href="/grocery-and-beverage/sign-in">
              <button className="bg-[#1253a6] text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-[#1051a5] transition-colors flex items-center space-x-2">
                <User className="w-4 h-4" />
                <span>ВХОД</span>
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Lower Navigation Bar */}
      <div className="bg-[#1253a6] px-4 py-3">
        <div className="max-w-7xl mx-auto">
          <nav className="flex items-center justify-center lg:justify-start space-x-8">
            <Link href="#" className="text-white font-medium text-sm hover:text-[#8fd3f6] transition-colors">
              Рецепти
            </Link>
            <Link href="#" className="text-white font-medium text-sm hover:text-[#8fd3f6] transition-colors">
              Седмична реклама
            </Link>
            <Link href="#" className="text-white font-medium text-sm hover:text-[#8fd3f6] transition-colors">
              Големи отваряния
            </Link>
            <Link href="#" className="text-white font-medium text-sm hover:text-[#8fd3f6] transition-colors">
              Доставка до дома
            </Link>
            <Link href="#" className="text-white font-medium text-sm hover:text-[#8fd3f6] transition-colors">
              Разгледай
            </Link>
          </nav>
        </div>
      </div>

      {/* Mobile Search Bar (shown on smaller screens) */}
      <div className="md:hidden bg-[#8fd3f6] px-4 py-2 border-t border-[#87cbf1]">
        <div className="flex items-center bg-[#f9f9de] rounded-full px-4 py-2">
          <input
            type="text"
            placeholder="Търсене на продукти и рецепти"
            className="bg-transparent flex-1 text-sm text-gray-700 placeholder-gray-500 outline-none"
          />
          <Search className="w-5 h-5 text-gray-600 ml-2" />
        </div>
      </div>
    </div>
  )
}
