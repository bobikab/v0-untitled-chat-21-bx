import { Skeleton } from "@/components/ui/skeleton"

export default function LocationsLoading() {
  return (
    <div className="min-h-screen bg-[#f5f5f7]">
      <div className="bg-white">
        <div className="max-w-6xl mx-auto px-6 py-12">
          {/* Header Skeleton */}
          <div className="text-center mb-12">
            <Skeleton className="h-16 w-80 mx-auto mb-8" />
            <div className="mb-8">
              <Skeleton className="h-10 w-64 mx-auto mb-3" />
              <Skeleton className="h-6 w-96 mx-auto" />
            </div>
            <Skeleton className="h-5 w-32 mx-auto" />
          </div>

          {/* Search Form Skeleton */}
          <div className="max-w-md mx-auto mb-12">
            <div className="space-y-4">
              <Skeleton className="h-11 w-full" />
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-16 w-full" />
              <div className="flex space-x-3 pt-4">
                <Skeleton className="h-11 flex-1" />
                <Skeleton className="h-11 flex-1" />
              </div>
            </div>
          </div>

          {/* Notice Skeleton */}
          <div className="max-w-4xl mx-auto mb-8">
            <Skeleton className="h-4 w-full max-w-2xl mx-auto" />
          </div>

          {/* Results Skeleton */}
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <Skeleton className="h-6 w-80" />
              <Skeleton className="h-5 w-16" />
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              {/* Locations List Skeleton */}
              <div className="space-y-6">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="flex items-start space-x-4">
                    <Skeleton className="w-8 h-8 rounded-full flex-shrink-0 mt-1" />
                    <div className="flex-1">
                      <Skeleton className="h-6 w-48 mb-2" />
                      <Skeleton className="h-4 w-full mb-1" />
                      <Skeleton className="h-4 w-32 mb-3" />
                      <Skeleton className="h-4 w-full mb-3" />
                      <Skeleton className="h-4 w-16" />
                    </div>
                  </div>
                ))}
              </div>

              {/* Map Skeleton */}
              <div className="lg:sticky lg:top-8">
                <Skeleton className="h-96 lg:h-[500px] w-full rounded-lg" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
