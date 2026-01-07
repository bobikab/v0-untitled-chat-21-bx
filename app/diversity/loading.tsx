import Navigation from "@/components/navigation"
import BulgareFooter from "@/components/apple-footer"

export default function Loading() {
  return (
    <>
      <Navigation />
      <main className="flex-1">
        <section className="w-full py-16 md:py-24 lg:py-32 bg-white dark:bg-black animate-pulse">
          <div className="container px-4 md:px-6 text-center max-w-4xl mx-auto">
            <div className="h-10 bg-gray-300 dark:bg-gray-700 rounded w-3/4 mx-auto mb-6"></div>
            <div className="h-6 bg-gray-200 dark:bg-gray-800 rounded w-full max-w-2xl mx-auto"></div>
            <div className="h-6 bg-gray-200 dark:bg-gray-800 rounded w-full max-w-xl mx-auto mt-2"></div>
            <div className="h-6 bg-gray-200 dark:bg-gray-800 rounded w-full max-w-lg mx-auto mt-2"></div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-[#f5f5f7] dark:bg-[#1d1d1f] animate-pulse">
          <div className="container px-4 md:px-6">
            <div className="h-8 bg-gray-300 dark:bg-gray-700 rounded w-1/3 mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white dark:bg-[#1c1c1e] rounded-xl overflow-hidden shadow-sm h-96">
                  <div className="h-1/2 bg-gray-200 dark:bg-gray-800"></div>
                  <div className="p-6">
                    <div className="h-6 bg-gray-300 dark:bg-gray-700 rounded w-3/4 mb-2"></div>
                    <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-full"></div>
                    <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-5/6 mt-2"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <BulgareFooter />
    </>
  )
}
