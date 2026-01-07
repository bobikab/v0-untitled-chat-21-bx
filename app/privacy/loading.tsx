import { Skeleton } from "@/components/ui/skeleton"

export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      {/* Navigation Skeleton */}
      <div className="h-[88px] w-full bg-gray-900 flex items-center justify-between px-4 sm:px-6 lg:px-8">
        <Skeleton className="h-6 w-24 bg-gray-700" />
        <div className="flex space-x-4">
          <Skeleton className="h-6 w-16 bg-gray-700" />
          <Skeleton className="h-6 w-16 bg-gray-700" />
          <Skeleton className="h-6 w-16 bg-gray-700" />
        </div>
      </div>

      {/* Hero Section Skeleton */}
      <section className="relative w-full h-[calc(100vh-88px)] flex items-center justify-center bg-gray-950">
        <Skeleton className="w-3/4 h-20 bg-gray-700" />
      </section>

      {/* Secondary Navigation Skeleton */}
      <nav className="sticky top-[88px] z-20 w-full bg-gray-900 border-b border-gray-800">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex justify-center items-center h-11">
          <div className="flex space-x-6">
            <Skeleton className="h-5 w-20 bg-gray-700" />
            <Skeleton className="h-5 w-20 bg-gray-700" />
            <Skeleton className="h-5 w-20 bg-gray-700" />
            <Skeleton className="h-5 w-20 bg-gray-700" />
            <Skeleton className="h-5 w-20 bg-gray-700" />
            <Skeleton className="h-5 w-20 bg-gray-700" />
          </div>
        </div>
      </nav>

      {/* Overview Section Skeleton */}
      <section className="py-20 px-4 sm:px-6 bg-black text-white text-center">
        <div className="max-w-4xl mx-auto">
          <Skeleton className="w-16 h-16 mx-auto mb-8 bg-gray-700 rounded-full" />
          <Skeleton className="h-10 w-3/4 mx-auto mb-4 bg-gray-700" />
          <Skeleton className="h-10 w-2/3 mx-auto bg-gray-700" />
        </div>
      </section>

      {/* Bulgare Intelligence Section Skeleton */}
      <section className="py-20 px-4 sm:px-6 bg-black text-white">
        <div className="max-w-6xl mx-auto">
          <Skeleton className="h-12 w-1/2 mb-8 bg-gray-700" />
          <Skeleton className="h-6 w-full mb-4 bg-gray-700" />
          <Skeleton className="h-6 w-5/6 mb-12 bg-gray-700" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <Skeleton className="h-[450px] rounded-2xl bg-gray-800" />
            <Skeleton className="h-[450px] rounded-2xl bg-gray-800" />
          </div>

          <Skeleton className="h-6 w-48 bg-gray-700" />
        </div>
      </section>

      {/* Discover Everyday Privacy Protections Section Skeleton */}
      <section className="py-20 bg-black text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 mb-12">
          <Skeleton className="h-12 w-2/3 bg-gray-700" />
        </div>
        <div className="flex overflow-x-hidden space-x-4 pb-4 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
          <Skeleton className="flex-shrink-0 w-[300px] md:w-[350px] lg:w-[400px] h-[350px] rounded-2xl bg-gray-800" />
          <Skeleton className="flex-shrink-0 w-[300px] md:w-[350px] lg:w-[400px] h-[350px] rounded-2xl bg-gray-800" />
          <Skeleton className="flex-shrink-0 w-[300px] md:w-[350px] lg:w-[400px] h-[350px] rounded-2xl bg-gray-800" />
        </div>
      </section>

      {/* Get the latest on privacy section Skeleton */}
      <section className="py-20 bg-black text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 mb-12">
          <Skeleton className="h-12 w-2/3 bg-gray-700" />
        </div>
        <div className="flex overflow-x-hidden space-x-4 pb-4 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
          <Skeleton className="flex-shrink-0 w-[300px] md:w-[350px] lg:w-[400px] h-[450px] rounded-2xl bg-gray-800" />
          <Skeleton className="flex-shrink-0 w-[300px] md:w-[350px] lg:w-[400px] h-[450px] rounded-2xl bg-gray-800" />
          <Skeleton className="flex-shrink-0 w-[300px] md:w-[350px] lg:w-[400px] h-[450px] rounded-2xl bg-gray-800" />
        </div>
      </section>

      {/* Learn more about privacy at Bulgare section Skeleton */}
      <section className="py-20 px-4 sm:px-6 bg-black text-white text-center">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-center space-x-6 mb-8">
            <Skeleton className="h-10 w-10 bg-gray-700 rounded-full" />
            <Skeleton className="h-10 w-10 bg-gray-700 rounded-full" />
            <Skeleton className="h-10 w-10 bg-gray-700 rounded-full" />
          </div>
          <Skeleton className="h-12 w-3/4 mx-auto mb-8 bg-gray-700" />
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Skeleton className="h-12 w-64 bg-gray-700 rounded-full" />
            <Skeleton className="h-12 w-64 bg-gray-700 rounded-full" />
            <Skeleton className="h-12 w-64 bg-gray-700 rounded-full" />
          </div>
        </div>
      </section>

      {/* Footer Skeleton */}
      <div className="bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
        <Skeleton className="h-6 w-1/3 mx-auto mb-4 bg-gray-700" />
        <Skeleton className="h-4 w-1/4 mx-auto bg-gray-700" />
      </div>
    </div>
  )
}
