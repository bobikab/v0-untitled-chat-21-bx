import Navigation from "@/components/navigation"

export default function NewsroomLoading() {
  return (
    <div className="min-h-screen bg-white text-[#1d1d1f]">
      <Navigation />
      <div className="bg-white py-4 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <div className="h-8 w-24 bg-gray-200 rounded animate-pulse"></div>
          <div className="flex items-center space-x-6">
            <div className="h-4 w-20 bg-gray-200 rounded animate-pulse"></div>
            <div className="h-4 w-20 bg-gray-200 rounded animate-pulse"></div>
            <div className="h-8 w-40 bg-gray-200 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="h-12 w-64 bg-gray-200 rounded animate-pulse mb-8"></div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Large card skeleton */}
          <div className="bg-gray-200 rounded-xl h-80 col-span-1 lg:col-span-2 animate-pulse"></div>

          {/* Smaller cards skeleton */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 col-span-1 lg:col-span-2">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-gray-200 rounded-xl h-80 animate-pulse"></div>
            ))}
          </div>

          {/* More cards skeleton */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 col-span-1 lg:col-span-2">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="bg-gray-200 rounded-xl h-80 animate-pulse"></div>
            ))}
          </div>

          {/* Additional cards skeleton */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 col-span-1 lg:col-span-2 mt-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-gray-200 rounded-xl h-80 animate-pulse"></div>
            ))}
          </div>
        </div>

        {/* In the Loop section skeleton */}
        <section className="mt-16">
          <div className="h-12 w-48 bg-gray-200 rounded animate-pulse mb-8"></div>
          <div className="flex space-x-6 overflow-x-auto pb-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex-shrink-0 w-80 h-80 bg-gray-200 rounded-xl animate-pulse"></div>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
