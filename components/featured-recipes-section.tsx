import Image from "next/image"

export default function FeaturedRecipesSection() {
  const recipes = [
    {
      id: 1,
      title: "Ултимативен Багет Сандвич",
      image: "/placeholder.svg?height=300&width=400",
      readyTime: "готов за: 10 мин",
      bgColor: "bg-blue-600",
    },
    {
      id: 2,
      title: "Ягодово Киви Сладолед",
      image: "/placeholder.svg?height=300&width=400",
      readyTime: "готов за: 8 ч 15 мин",
      bgColor: "bg-red-400",
    },
    {
      id: 3,
      title: "Краставично Суши",
      image: "/placeholder.svg?height=300&width=400",
      readyTime: "готов за: 15 мин",
      bgColor: "bg-blue-200",
    },
  ]

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black text-gray-900 mb-2">Препоръчани Рецепти</h2>
          <p className="text-lg text-gray-600 font-bold">Опитайте Нещо Ново (И Вкусно)</p>
        </div>

        {/* Recipe Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {recipes.map((recipe) => (
            <div key={recipe.id} className="group cursor-pointer">
              {/* Recipe Image */}
              <div className={`relative overflow-hidden rounded-lg ${recipe.bgColor} aspect-[4/3] mb-4`}>
                <Image
                  src={recipe.image || "/placeholder.svg"}
                  alt={recipe.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Recipe Info */}
              <div className="space-y-2">
                <h3 className="text-xl font-black text-blue-600 group-hover:text-blue-800 transition-colors">
                  {recipe.title}
                </h3>
                <p className="text-gray-500 font-bold text-sm">{recipe.readyTime}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
