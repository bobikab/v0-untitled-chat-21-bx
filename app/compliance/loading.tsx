import Navigation from "@/components/navigation"
import AppleFooter from "@/components/apple-footer"
import { Skeleton } from "@/components/ui/skeleton"

export default function ComplianceLoading() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation forceWhite={true} />

      {/* Secondary Navigation Skeleton */}
      <div className="w-full bg-white border-b border-gray-200 z-20 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center space-x-8">
          <Skeleton className="h-5 w-20" />
          <Skeleton className="h-5 w-20" />
          <Skeleton className="h-5 w-20" />
          <Skeleton className="h-5 w-20" />
        </div>
      </div>

      {/* Hero Section Skeleton */}
      <section className="bg-white py-20 md:py-28 lg:py-36 text-center px-4">
        <div className="max-w-4xl mx-auto">
          <Skeleton className="h-16 w-3/4 mx-auto mb-8" />
          <Skeleton className="h-6 w-full mx-auto mb-4" />
          <Skeleton className="h-6 w-5/6 mx-auto mb-10" />
          <Skeleton className="h-10 w-2/3 mx-auto mb-4" />
          <Skeleton className="h-5 w-1/4 mx-auto" />
        </div>
      </section>

      {/* Compliance Cards Section Skeleton */}
      <section className="bg-white py-16 md:py-24 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 gap-8">
          <div className="bg-[#f5f5f7] rounded-2xl p-6 md:p-8 lg:p-10 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8">
            <div className="flex flex-col items-start text-left md:w-1/2 w-full">
              <Skeleton className="h-8 w-3/4 mb-4" />
              <Skeleton className="h-6 w-full mb-6" />
              <Skeleton className="h-6 w-24" />
            </div>
            <Skeleton className="relative w-full md:w-1/2 h-64 md:h-80 rounded-xl" />
          </div>
          <div className="bg-[#f5f5f7] rounded-2xl p-6 md:p-8 lg:p-10 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8">
            <div className="flex flex-col items-start text-left md:w-1/2 w-full">
              <Skeleton className="h-8 w-3/4 mb-4" />
              <Skeleton className="h-6 w-24" />
            </div>
            <Skeleton className="relative w-full md:w-1/2 h-64 md:h-80 rounded-xl" />
          </div>
        </div>
      </section>

      <AppleFooter />
    </div>
  )
}
