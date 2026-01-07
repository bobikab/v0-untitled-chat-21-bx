import Navigation from "@/components/navigation"
import BulgareFooter from "@/components/apple-footer"
import { Skeleton } from "@/components/ui/skeleton"

export default function Loading() {
  return (
    <div className="min-h-screen bg-[#f5f5f7] dark:bg-black text-[#1d1d1f] dark:text-[#f5f5f7]">
      <Navigation />
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <section className="text-center my-12">
          <Skeleton className="h-10 w-80 mx-auto mb-6" />
          <Skeleton className="h-6 w-96 mx-auto" />
        </section>

        <section className="my-12">
          <Skeleton className="h-8 w-60 mx-auto mb-8" />
          <div className="flex flex-col items-center gap-8">
            <div className="bg-white dark:bg-[#1d1d1f] rounded-2xl shadow-lg p-6 lg:p-10 flex flex-col md:flex-row items-center gap-6 lg:gap-10 w-full max-w-4xl animate-pulse">
              <Skeleton className="w-full md:w-1/2 h-48 rounded-lg" />
              <div className="w-full md:w-1/2 space-y-4">
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            </div>
            <div className="bg-white dark:bg-[#1d1d1f] rounded-2xl shadow-lg p-6 lg:p-10 flex flex-col md:flex-row items-center gap-6 lg:gap-10 w-full max-w-4xl animate-pulse">
              <Skeleton className="w-full md:w-1/2 h-48 rounded-lg" />
              <div className="w-full md:w-1/2 space-y-4">
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            </div>
          </div>
        </section>

        <section className="my-12">
          <Skeleton className="h-8 w-72 mx-auto mb-8" />
          <div className="flex justify-center items-stretch overflow-hidden space-x-4">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="bg-white dark:bg-[#1d1d1f] rounded-xl shadow-lg p-6 flex flex-col items-center text-center w-80 h-96 animate-pulse"
              >
                <Skeleton className="w-32 h-32 rounded-lg mb-4" />
                <Skeleton className="h-4 w-24 mb-2" />
                <Skeleton className="h-6 w-48 mb-3" />
                <Skeleton className="h-4 w-full mb-4 flex-grow" />
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-4 w-32 mt-2" />
              </div>
            ))}
          </div>
        </section>
      </main>
      <BulgareFooter forceLight />
    </div>
  )
}
