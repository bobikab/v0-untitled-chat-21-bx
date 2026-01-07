"use client"

import BeyouNavigation from "@/components/lidl-navigation"
import BeyouFooter from "@/components/lidl-footer"
import { useState } from "react"
import { Plus } from "lucide-react"

export default function GroceryCategoryPage() {
  const [selectedCategory, setSelectedCategory] = useState("Донъти")

  const categories = [
    "Всички Хлебарски",
    "Торти",
    "Закуска",
    "Хляб",
    "Бисквити",
    "Донъти",
    "Кифли и Багети",
    "Други Хлебарски",
  ]

  const products = [
    {
      id: 1,
      name: "шоколадов покрит донът",
      price: "1.99",
      image: "/placeholder.svg?height=200&width=200",
    },
    {
      id: 2,
      name: "шоколадов мая донът",
      price: "1.99",
      image: "/placeholder.svg?height=200&width=200",
    },
    {
      id: 3,
      name: "канелен рол донът",
      price: "1.99",
      image: "/placeholder.svg?height=200&width=200",
    },
    {
      id: 4,
      name: "кронъти",
      price: "1.99",
      image: "/placeholder.svg?height=200&width=200",
    },
  ]

  return (
    <div
      className="w-full font-black"
      style={{ paddingTop: "0", fontFamily: "'Arial Black', 'Helvetica Bold', sans-serif" }}
    >
      <style jsx global>{`
        body {
          padding-top: 0 !important;
        }
        .grocery-page * {
          font-family: 'Arial Black', 'Helvetica Bold', sans-serif !important;
          font-weight: 900 !important;
        }
      `}</style>
      <main className="min-h-screen bg-white m-0 p-0 grocery-page">
        <BeyouNavigation />

        {/* Header Section */}
        <div className="px-8 py-12 bg-white">
          <h1 className="text-6xl font-black text-black mb-2">Продукти</h1>
          <p className="text-lg text-gray-600 font-normal">високо качество. ниски цени.</p>
        </div>

        {/* Main Content */}
        <div className="flex px-8 pb-12">
          {/* Sidebar */}
          <div className="w-64 pr-8">
            <div className="mb-4">
              <span className="text-sm text-gray-500 font-normal">‹ Хлебарница</span>
            </div>
            <h2 className="text-2xl font-black text-black mb-6">Пазарувай За</h2>
            <nav className="space-y-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`block w-full text-left py-2 px-3 rounded font-bold transition-colors ${
                    selectedCategory === category ? "bg-red-500 text-white" : "text-black hover:bg-gray-100"
                  }`}
                >
                  {category}
                </button>
              ))}
            </nav>
          </div>

          {/* Product Grid */}
          <div className="flex-1">
            <h2 className="text-4xl font-black text-black mb-8">{selectedCategory}</h2>
            <div className="grid grid-cols-4 gap-6">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-lg p-4 relative group hover:shadow-lg transition-shadow"
                >
                  {/* Add Button */}
                  <button className="absolute top-4 right-4 w-8 h-8 bg-blue-500 hover:bg-blue-600 text-white rounded-full flex items-center justify-center transition-colors z-10">
                    <Plus size={16} />
                  </button>

                  {/* Product Image */}
                  <div className="aspect-square mb-4 overflow-hidden rounded-lg">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Price */}
                  <div className="text-2xl font-black text-blue-600 mb-2">{product.price} лв*</div>

                  {/* Product Name */}
                  <div className="text-sm text-gray-700 font-normal">{product.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <BeyouFooter />
      </main>
    </div>
  )
}
