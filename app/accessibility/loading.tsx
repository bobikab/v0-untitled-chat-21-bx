import { Skeleton } from "@/components/ui/skeleton"

export default function Loading() {
  return (
    <div className="bg-black text-white min-h-screen">
      {/* Navigation Skeleton */}
      <div className="h-[44px] bg-gray-900 flex items-center justify-between px-4">
        <Skeleton className="h-6 w-24 bg-gray-700" />
        <div className="flex gap-4">
          <Skeleton className="h-6 w-16 bg-gray-700" />
          <Skeleton className="h-6 w-16 bg-gray-700" />
          <Skeleton className="h-6 w-16 bg-gray-700" />
        </div>
      </div>

      {/* Secondary Navigation Skeleton */}
      <div className="h-12 bg-gray-900 flex items-center justify-center border-b border-gray-800">
        <Skeleton className="h-6 w-20 bg-gray-700 mx-2" />
        <Skeleton className="h-6 w-20 bg-gray-700 mx-2" />
      </div>

      {/* Hero Section Skeleton */}
      <section className="relative w-full h-[calc(100vh-44px-44px-48px)] flex items-center justify-center text-center overflow-hidden bg-gray-900">
        <div className="relative z-20 flex flex-col items-center justify-center px-4">
          <Skeleton className="h-16 w-16 rounded-full bg-gray-700 mb-8" />
          <Skeleton className="h-20 w-3/4 bg-gray-700 mb-4" />
        </div>
      </section>

      {/* Must-know features section Skeleton */}
      <section className="py-20 bg-black text-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <Skeleton className="h-12 w-2/3 bg-gray-700 mb-12" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <Skeleton key={i} className="h-48 w-full rounded-xl bg-gray-800" />
            ))}
          </div>
        </div>
      </section>

      {/* Discover how accessible design makes all the difference section Skeleton */}
      <section className="py-20 bg-black text-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <Skeleton className="h-12 w-2/3 bg-gray-700 mb-12" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(3)].map((_, i) => (
              <Skeleton key={i} className="h-[400px] w-full rounded-xl bg-gray-800" />
            ))}
          </div>
        </div>
      </section>

      {/* Explore our accessibility resources section Skeleton */}
      <section className="py-20 bg-[#f5f5f7] dark:bg-[#1d1d1f] text-[#1d1d1f] dark:text-[#f5f5f7]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <Skeleton className="h-12 w-2/3 bg-gray-300 mb-12 mx-auto" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <Skeleton key={i} className="h-48 w-full rounded-xl bg-gray-300" />
            ))}
          </div>
        </div>
      </section>

      {/* More from Bulgare on accessibility section Skeleton */}
      <section className="py-20 bg-black text-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <Skeleton className="h-12 w-2/3 bg-gray-700 mb-12" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="flex items-center gap-4">
                <Skeleton className="w-24 h-24 rounded-lg bg-gray-800" />
                <div className="flex-grow">
                  <Skeleton className="h-4 w-1/3 bg-gray-800 mb-2" />
                  <Skeleton className="h-6 w-full bg-gray-800 mb-1" />
                  <Skeleton className="h-4 w-1/4 bg-gray-800" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Skeleton */}
      <div className="h-48 bg-gray-900 flex items-center justify-center">
        <Skeleton className="h-6 w-1/2 bg-gray-700" />
      </div>
    </div>
  )
}
