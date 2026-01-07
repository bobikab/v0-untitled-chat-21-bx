"use client"

import Image from "next/image"
import { ChevronDown, Circle } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function ProductComparisonGrid() {
  const products = [
    {
      id: "mbp-14-m4",
      name: "MacBook Pro 14-in. (M4)",
      image: "/placeholder.svg?height=200&width=200",
      colors: ["#000000", "#D3D3D3"], // Black, Light Gray
    },
    {
      id: "mbp-14-m4-pro",
      name: "MacBook Pro 14-in. (M4 Pro)",
      image: "/placeholder.svg?height=200&width=200",
      colors: ["#000000", "#D3D3D3"],
    },
    {
      id: "mbp-16-m4-pro",
      name: "MacBook Pro 16-in. (M4 Pro)",
      image: "/placeholder.svg?height=200&width=200",
      colors: ["#000000", "#D3D3D3"],
    },
  ]

  return (
    <section className="bg-white py-16 px-4 md:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {products.map((product) => (
          <div key={product.id} className="flex flex-col items-center">
            <Select>
              <SelectTrigger className="w-full max-w-xs mb-4 px-4 py-2 border rounded-md flex items-center justify-between bg-gray-100 text-black">
                <SelectValue placeholder={product.name} />
                <ChevronDown className="h-4 w-4 opacity-50" />
              </SelectTrigger>
              <SelectContent className="bg-white">
                <SelectItem value="option1">{product.name} - Option 1</SelectItem>
                <SelectItem value="option2">{product.name} - Option 2</SelectItem>
                <SelectItem value="option3">{product.name} - Option 3</SelectItem>
              </SelectContent>
            </Select>
            <div className="mb-4">
              <Image
                src={product.image || "/placeholder.svg"}
                alt={`Image of ${product.name}`}
                width={200}
                height={200}
                className="object-contain"
              />
            </div>
            <div className="flex space-x-2 mb-8">
              {product.colors.map((color, index) => (
                <div
                  key={index}
                  className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center"
                >
                  <Circle fill={color} className="w-4 h-4 rounded-full text-white" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
