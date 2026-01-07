import BeyouNavigation from "@/components/lidl-navigation"
import BeyouFooter from "@/components/lidl-footer"
import Image from "next/image"

export default function ProductPage() {
  return (
    <div
      className="min-h-screen bg-gray-100"
      style={{ fontFamily: "Arial Black, Arial, sans-serif", fontWeight: "bold" }}
    >
      <BeyouNavigation />

      <main className="py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-white shadow-sm p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Product Image */}
              <div className="flex justify-center">
                <div className="w-full max-w-md">
                  <Image
                    src="/images/turkish-pizza-product.png"
                    alt="1001 Delights Замразена Пиде Турски Стил Пица със Сирене"
                    width={400}
                    height={400}
                    className="w-full h-auto object-contain"
                  />
                </div>
              </div>

              {/* Product Information */}
              <div className="space-y-6">
                {/* Product Title */}
                <div>
                  <div className="w-8 h-1 bg-red-600 mb-4"></div>
                  <h1 className="text-3xl font-bold text-black mb-4">
                    1001 Delights Замразена Пиде Турски Стил Пица със Сирене
                  </h1>
                </div>

                {/* Price */}
                <div className="space-y-2">
                  <div className="text-4xl font-bold text-blue-600">5.99лв*</div>
                  <div className="text-gray-600">42.5 ст за 100г</div>
                </div>

                {/* Product Details */}
                <div className="space-y-2 text-black">
                  <div className="flex items-center">
                    <span className="w-2 h-2 bg-black rounded-full mr-3"></span>
                    <span>две броя</span>
                  </div>
                  <div className="flex items-center">
                    <span className="w-2 h-2 bg-black rounded-full mr-3"></span>
                    <span>400г</span>
                  </div>
                </div>

                <hr className="border-gray-300" />

                {/* Stock Status */}
                <div className="text-green-600 font-bold">в наличност</div>

                {/* Store Information */}
                <div className="space-y-2 text-gray-600">
                  <div>магазин: София - Витоша</div>
                  <div>коридор: 1</div>
                  <div>секция: Замразени</div>
                </div>

                {/* Add to List Button */}
                <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded transition-colors duration-200">
                  добави в списък
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <BeyouFooter />
    </div>
  )
}
