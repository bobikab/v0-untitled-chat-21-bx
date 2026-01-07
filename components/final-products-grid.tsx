import { ShoppingCart } from "lucide-react"

export default function FinalProductsGrid() {
  const products = [
    {
      id: 9,
      name: "Органичен Мед",
      image: "/placeholder.svg?height=200&width=200",
      savings: "Спести 2.50лв",
      originalPrice: "12.99",
      price: "10.49",
      euroPrice: "5.36",
      unit: "за 500г",
    },
    {
      id: 10,
      name: "Прясно Мляко 3.5%",
      image: "/placeholder.svg?height=200&width=200",
      savings: "Спести 0.80лв",
      originalPrice: "3.29",
      price: "2.49",
      euroPrice: "1.27",
      unit: "за 1л",
    },
    {
      id: 11,
      name: "Био Ябълки",
      image: "/placeholder.svg?height=200&width=200",
      savings: "Спести 1.20лв",
      originalPrice: "4.99",
      price: "3.79",
      euroPrice: "1.94",
      unit: "за кг",
    },
    {
      id: 12,
      name: "Цял Пилешки Бут",
      image: "/placeholder.svg?height=200&width=200",
      savings: "Спести 2.00лв",
      originalPrice: "8.99",
      price: "6.99",
      euroPrice: "3.57",
      unit: "за кг",
    },
    {
      id: 13,
      name: "Морска Сол",
      image: "/placeholder.svg?height=200&width=200",
      savings: "Спести 0.60лв",
      originalPrice: "2.89",
      price: "2.29",
      euroPrice: "1.17",
      unit: "за 1кг",
    },
    {
      id: 14,
      name: "Свежи Гъби",
      image: "/placeholder.svg?height=200&width=200",
      savings: "Спести 1.50лв",
      originalPrice: "5.49",
      price: "3.99",
      euroPrice: "2.04",
      unit: "за 500г",
    },
    {
      id: 15,
      name: "Натурален Йогурт",
      image: "/placeholder.svg?height=200&width=200",
      savings: "Спести 0.90лв",
      originalPrice: "3.89",
      price: "2.99",
      euroPrice: "1.53",
      unit: "за 500г",
    },
    {
      id: 16,
      name: "Пресни Круши",
      image: "/placeholder.svg?height=200&width=200",
      savings: "Спести 1.80лв",
      originalPrice: "6.79",
      price: "4.99",
      euroPrice: "2.55",
      unit: "за кг",
    },
  ]

  return (
    <section className="w-full py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-lg overflow-hidden transition-all duration-300 hover:border-2 hover:border-dashed hover:border-gray-400 flex flex-col"
            >
              {/* Savings Badge */}
              <div className="relative">
                <div className="absolute top-2 left-2 bg-red-600 text-white px-2 py-1 rounded text-xs font-bold z-10">
                  {product.savings}
                </div>
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-40 object-cover"
                />
              </div>

              {/* Product Info */}
              <div className="p-3 flex flex-col flex-grow">
                <h3 className="font-bold text-sm mb-2 text-gray-800 min-h-[2.5rem] flex items-center">
                  {product.name}
                </h3>

                {/* Price Section */}
                <div className="flex-grow">
                  <div className="bg-red-600 text-white p-2 rounded mb-2">
                    <div className="text-xs font-bold mb-1">ТОП ЦЕНА</div>
                    <div className="text-3xl font-black">{product.price}лв.</div>
                    <div className="text-2xl font-black">{product.euroPrice}€</div>
                  </div>
                  <div className="text-xs text-gray-600 mb-3">{product.unit}</div>
                </div>

                {/* Add to Cart Button */}
                <button className="w-full bg-white border-2 border-black rounded-full py-2 px-4 flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors mt-auto">
                  <ShoppingCart size={16} />
                  <span className="text-sm font-bold">Добави в количка</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
