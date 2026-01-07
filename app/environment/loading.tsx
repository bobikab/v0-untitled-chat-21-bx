import Navigation from "@/components/navigation"
import BulgareFooter from "@/components/apple-footer"
import { Skeleton } from "@/components/ui/skeleton"

export default function EnvironmentLoading() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Navigation forceWhite />

      {/* Secondary Navigation Skeleton */}
      <div className="sticky top-0 z-40 w-full bg-white border-b border-gray-200 py-3 px-4 shadow-sm">
        <div className="container mx-auto flex items-center justify-between">
          <Skeleton className="h-6 w-32" />
          <div className="flex space-x-6">
            <Skeleton className="h-6 w-20" />
            <Skeleton className="h-6 w-20" />
            <Skeleton className="h-6 w-20" />
            <Skeleton className="h-6 w-20" />
            <Skeleton className="h-6 w-20" />
            <Skeleton className="h-6 w-28 rounded-full" />
          </div>
        </div>
      </div>

      {/* Hero Section Skeleton */}
      <section className="relative w-full h-[70vh] bg-white flex items-center justify-center overflow-hidden">
        <div className="relative z-10 text-center max-w-4xl px-4">
          <Skeleton className="h-16 w-96 mx-auto mb-4" />
          <Skeleton className="h-12 w-[600px] mx-auto mb-12" />
          <Skeleton className="h-6 w-[700px] mx-auto mb-2" />
          <Skeleton className="h-6 w-[650px] mx-auto mb-2" />
          <Skeleton className="h-6 w-[600px] mx-auto" />
        </div>
      </section>

      {/* Detailed Approach Section Skeleton */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <Skeleton className="h-12 w-[500px] mx-auto mb-12" />
          <div className="relative flex items-center justify-center w-full h-96">
            <Skeleton className="w-80 h-80 rounded-full" />
          </div>
        </div>
      </section>

      {/* Our progress by the numbers section Skeleton */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <Skeleton className="h-12 w-[400px] mx-auto mb-12" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 md:p-8 flex flex-col items-start text-left shadow-sm">
                <Skeleton className="w-10 h-10 mb-4 rounded-full" />
                <Skeleton className="h-6 w-3/4 mb-2" />
                <Skeleton className="h-4 w-full" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Your devices have more to give section Skeleton */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 flex items-center justify-center">
          <div className="bg-white rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-center text-center md:text-left shadow-lg max-w-3xl">
            <Skeleton className="w-20 h-20 mb-6 md:mb-0 md:mr-8 rounded-full" />
            <div className="flex-1">
              <Skeleton className="h-8 w-3/4 mb-4 mx-auto md:mx-0" />
              <Skeleton className="h-6 w-full mb-6" />
              <Skeleton className="h-6 w-48 mx-auto md:mx-0" />
            </div>
          </div>
        </div>
      </section>

      <BulgareFooter />
    </div>
  )
}
