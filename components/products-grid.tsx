import Image from "next/image"
import { ShoppingCart } from "lucide-react"

const products = [
  {
    id: 1,
    name: "Duc De Coeur Бели Нуга с Бадеми",
    image: "/images/white-nougat.png",
    savings: "Спести 1.99лв",
    topPrice: "27.99 ЛВ.",
    euroPrice: "14.31 €",
    unit: "за kg",
    expires: "изтича 26/08/2025",
  },
  {
    id: 2,
    name: "El Tequito Авокадо Хрупкави",
    image: "/placeholder.svg?height=300&width=250",
    savings: "Спести 0.99лв",
    topPrice: "8.99 ЛВ.",
    euroPrice: "4.60 €",
    unit: "за опаковка",
    expires: "изтича 26/08/2025",
  },
  {
    id: 3,
    name: "Coffee Mate® Ванилия Карамел Заместител",
    image: "/placeholder.svg?height=300&width=250",
    savings: "Спести 1.99лв",
    topPrice: "12.99 ЛВ.",
    euroPrice: "6.64 €",
    unit: "за бутилка",
    expires: "изтича 26/08/2025",
  },
  {
    id: 4,
    name: "Органични Банани",
    image: "/placeholder.svg?height=300&width=250",
    savings: "Спести 0.50лв",
    topPrice: "3.49 ЛВ.",
    euroPrice: "1.78 €",
    unit: "за kg",
    expires: "изтича 20/08/2025",
  },
  {
    id: 5,
    name: "Прясно Мляко 3.5%",
    image: "/placeholder.svg?height=300&width=250",
    savings: "Спести 0.30лв",
    topPrice: "2.19 ЛВ.",
    euroPrice: "1.12 €",
    unit: "за литър",
    expires: "изтича 18/08/2025",
  },
  {
    id: 6,
    name: "Хляб Пълнозърнест",
    image: "/placeholder.svg?height=300&width=250",
    savings: "Спести 0.40лв",
    topPrice: "1.89 ЛВ.",
    euroPrice: "0.97 €",
    unit: "за хляб",
    expires: "изтича 16/08/2025",
  },
  {
    id: 7,
    name: "Гръцки Йогурт с Мед",
    image: "/placeholder.svg?height=300&width=250",
    savings: "Спести 0.80лв",
    topPrice: "4.99 ЛВ.",
    euroPrice: "2.55 €",
    unit: "за опаковка",
    expires: "изтича 22/08/2025",
  },
  {
    id: 8,
    name: "Италиански Сирена Микс",
    image: "/placeholder.svg?height=300&width=250",
    savings: "Спести 2.50лв",
    topPrice: "15.99 ЛВ.",
    euroPrice: "8.18 €",
    unit: "за опаковка",
    expires: "изтича 28/08/2025",
  },
]

export default function ProductsGrid() {
  return (
    <section className="py-8 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-lg shadow-sm overflow-hidden transition-all duration-300 hover:shadow-lg group relative hover:border-2 hover:border-dashed hover:border-gray-300 flex flex-col h-full"
            >
              {/* Product Image */}
              <div className="relative h-48 bg-white">
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  fill
                  className="object-contain p-4"
                />
                {/* Savings Badge */}
                <div className="absolute top-2 left-2 bg-red-600 text-white px-2 py-1 text-xs font-black rounded">
                  {product.savings}
                </div>
              </div>

              {/* Product Info */}
              <div className="p-3 flex flex-col flex-grow">
                <h3 className="text-sm font-black text-gray-900 mb-2 line-clamp-2">{product.name}</h3>
                <p className="text-xs text-gray-600 mb-3">{product.expires}</p>

                {/* Price Section */}
                <div className="mb-4 flex-grow">
                  <div className="bg-red-600 text-white px-2 py-1 inline-block text-xs font-black mb-2 rounded">
                    ТОП ЦЕНА
                  </div>
                  <div className="space-y-1">
                    <div className="text-3xl font-black text-red-600">
                      {product.topPrice}
                      <span className="text-lg">*</span>
                    </div>
                    <div className="text-2xl font-black text-red-600">
                      {product.euroPrice}
                      <span className="text-lg">*</span>
                    </div>
                    <div className="text-sm text-gray-700 font-black">{product.unit}</div>
                  </div>
                </div>

                {/* Add to Cart Button */}
                <button className="w-full border-2 border-gray-900 rounded-full py-2 px-4 flex items-center justify-center gap-2 hover:bg-gray-900 hover:text-white transition-colors font-black text-sm mt-auto">
                  <ShoppingCart size={16} />
                  <span>Добави в количка</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
