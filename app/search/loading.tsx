import { Skeleton } from "@/components/ui/skeleton"

export default function Loading() {
  return (
    <div className="min-h-screen bg-white dark:bg-black text-gray-900 dark:text-gray-100">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Search Bar Skeleton */}
        <div className="relative flex items-center border-b border-gray-300 dark:border-gray-700 pb-4 mb-6">
          <Skeleton className="w-5 h-5 rounded-full mr-2" />
          <Skeleton className="flex-1 h-8 rounded-md" />
          <Skeleton className="w-6 h-6 rounded-full ml-2" />
        </div>

        {/* Tabs Skeleton */}
        <div className="flex space-x-6 border-b border-gray-200 dark:border-gray-800 mb-6 text-sm">
          <Skeleton className="h-6 w-20" />
          <Skeleton className="h-6 w-24" />
          <Skeleton className="h-6 w-16" />
          <Skeleton className="h-6 w-28" />
        </div>

        {/* Results Count Skeleton */}
        <Skeleton className="h-4 w-32 mb-8" />

        {/* Search Results Skeletons */}
        <div className="space-y-8">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex items-start space-x-6">
              <Skeleton className="w-24 h-24 rounded-lg flex-shrink-0" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <div className="flex gap-4 pt-2">
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-4 w-16" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
