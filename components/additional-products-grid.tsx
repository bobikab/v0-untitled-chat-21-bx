import Image from "next/image"
import { ShoppingCart } from "lucide-react"

const additionalProducts = [
  {
    id: 9,
    name: "Био Домати Черри",
    image: "/placeholder.svg?height=300&width=250",
    savings: "Спести 0.60лв",
    topPrice: "4.99 ЛВ.",
    euroPrice: "2.55 €",
    unit: "за kg",
    expires: "изтича 19/08/2025",
  },
  {
    id: 10,
    name: "Прясна Моцарела",
    image: "/placeholder.svg?height=300&width=250",
    savings: "Спести 1.20лв",
    topPrice: "6.79 ЛВ.",
    euroPrice: "3.47 €",
    unit: "за опаковка",
    expires: "изтича 25/08/2025",
  },
  {
    id: 11,
    name: "Оливково Масло Extra Virgin",
    image: "/placeholder.svg?height=300&width=250",
    savings: "Спести 3.00лв",
    topPrice: "18.99 ЛВ.",
    euroPrice: "9.71 €",
    unit: "за бутилка",
    expires: "изтича 15/12/2025",
  },
  {
    id: 12,
    name: "Авокадо Хас",
    image: "/placeholder.svg?height=300&width=250",
    savings: "Спести 0.80лв",
    topPrice: "2.99 ЛВ.",
    euroPrice: "1.53 €",
    unit: "за брой",
    expires: "изтича 21/08/2025",
  },
  {
    id: 13,
    name: "Пармезан Реджано",
    image: "/placeholder.svg?height=300&width=250",
    savings: "Спести 4.50лв",
    topPrice: "24.99 ЛВ.",
    euroPrice: "12.77 €",
    unit: "за kg",
    expires: "изтича 30/09/2025",
  },
  {
    id: 14,
    name: "Био Спанак Бебе",
    image: "/placeholder.svg?height=300&width=250",
    savings: "Спести 0.70лв",
    topPrice: "3.29 ЛВ.",
    euroPrice: "1.68 €",
    unit: "за опаковка",
    expires: "изтича 17/08/2025",
  },
  {
    id: 15,
    name: "Прясна Паста Талиатели",
    image: "/placeholder.svg?height=300&width=250",
    savings: "Спести 1.10лв",
    topPrice: "5.89 ЛВ.",
    euroPrice: "3.01 €",
    unit: "за опаковка",
    expires: "изтича 23/08/2025",
  },
  {
    id: 16,
    name: "Крем Сирене Филаделфия",
    image: "/placeholder.svg?height=300&width=250",
    savings: "Спести 0.90лв",
    topPrice: "4.49 ЛВ.",
    euroPrice: "2.30 €",
    unit: "за опаковка",
    expires: "изтича 27/08/2025",
  },
]

export default function AdditionalProductsGrid() {
  return (
    <section className="py-8 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-6">
          {additionalProducts.map((product) => (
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
