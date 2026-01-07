import { Skeleton } from '@/components/ui/skeleton'
import Navigation from '@/components/navigation'

export default function Loading() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Skeleton (top bar) */}
      <div className="h-16 w-full bg-gray-100 flex items-center px-4 sm:px-6 lg:px-8 justify-between">
        <Skeleton className="h-8 w-24" />
        <div className="flex space-x-4">
          <Skeleton className="h-8 w-16" />
          <Skeleton className="h-8 w-16" />
          <Skeleton className="h-8 w-16" />
          <Skeleton className="h-8 w-16" />
          <Skeleton className="h-8 w-16" />
          <Skeleton className="h-8 w-16" />
          <Skeleton className="h-8 w-16" />
          <Skeleton className="h-8 w-16" />
          <Skeleton className="h-8 w-16" />
          <Skeleton className="h-8 w-16" />
          <Skeleton className="h-8 w-16" />
          <Skeleton className="h-8 w-16" />
        </div>
        <div className="flex space-x-4">
          <Skeleton className="h-8 w-8 rounded-full" />
          <Skeleton className="h-8 w-8 rounded-full" />
        </div>
      </div>

      {/* Header Navigation Skeleton (secondary bar) */}
      <div className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <Skeleton className="h-8 w-48" />
            <div className="flex space-x-8">
              <Skeleton className="h-6 w-20" />
              <Skeleton className="h-6 w-20" />
              <Skeleton className="h-6 w-20" />
              <Skeleton className="h-10 w-20 rounded-full" />
            </div>
          </div>
        </div>
      </div>

      <main>
        {/* Hero Section Skeleton */}
        <section className="py-20 text-center">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Skeleton className="h-20 w-3/4 mx-auto mb-8" />
            <Skeleton className="h-12 w-32 mx-auto rounded-full" />
          </div>
        </section>

        {/* Gift Card Showcase Skeleton */}
        <section className="py-20 bg-white relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <Skeleton className="h-16 w-1/2 mx-auto mb-4" />
            </div>
            
            <div className="flex justify-center items-center relative h-[400px] md:h-[500px] lg:h-[600px]">
              {/* Card 1 Skeleton */}
              <Skeleton className="absolute left-1/2 -translate-x-1/2 -ml-[300px] md:-ml-[400px] lg:-ml-[500px] transform -rotate-12 w-[200px] h-[300px] md:w-[250px] md:h-[375px] lg:w-[300px] lg:h-[450px] rounded-2xl shadow-lg" />
              
              {/* Card 2 Skeleton */}
              <Skeleton className="absolute left-1/2 -translate-x-1/2 -ml-[150px] md:-ml-[200px] lg:-ml-[250px] transform -rotate-6 w-[200px] h-[300px] md:w-[250px] md:h-[375px] lg:w-[300px] lg:h-[450px] rounded-2xl shadow-lg" />
              
              {/* Card 3 Skeleton (Center) */}
              <Skeleton className="absolute left-1/2 -translate-x-1/2 w-[220px] h-[330px] md:w-[280px] md:h-[420px] lg:w-[350px] lg:h-[525px] rounded-2xl shadow-xl z-10" />
              
              {/* Card 4 Skeleton */}
              <Skeleton className="absolute left-1/2 -translate-x-1/2 ml-[150px] md:ml-[200px] lg:ml-[250px] transform rotate-6 w-[200px] h-[300px] md:w-[250px] md:h-[375px] lg:w-[300px] lg:h-[450px] rounded-2xl shadow-lg" />
              
              {/* Card 5 Skeleton (Rightmost) */}
              <Skeleton className="absolute left-1/2 -translate-x-1/2 ml-[300px] md:ml-[400px] lg:ml-[500px] transform rotate-12 w-[200px] h-[300px] md:w-[250px] md:h-[375px] lg:w-[300px] lg:h-[450px] rounded-2xl shadow-lg" />
            </div>
            
            {/* Description Skeleton */}
            <div className="text-center max-w-2xl mx-auto mt-20">
              <Skeleton className="h-16 w-full" />
            </div>
          </div>
        </section>

        {/* New Section: Device and Service Icons Skeletons */}
        <section className="py-20 text-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Device Icons Skeletons */}
            <div className="flex justify-center space-x-12 mb-16">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="flex flex-col items-center">
                  <Skeleton className="w-12 h-12 rounded-full mb-2" />
                  <Skeleton className="h-4 w-16" />
                </div>
              ))}
            </div>

            {/* Service/App Icons Skeletons */}
            <div className="flex justify-center space-x-8 mb-16">
              {[...Array(10)].map((_, i) => (
                <div key={i} className="flex flex-col items-center">
                  <Skeleton className="w-12 h-12 rounded-full mb-2" />
                  <Skeleton className="h-4 w-16" />
                </div>
              ))}
            </div>

            {/* Disclaimer Text Skeletons */}
            <div className="text-xs text-gray-500 max-w-3xl mx-auto leading-relaxed">
              <Skeleton className="h-4 w-full mb-2" />
              <Skeleton className="h-4 w-full mb-2" />
              <Skeleton className="h-4 w-3/4 mx-auto" />
            </div>
          </div>
        </section>

        {/* Account Balance Section Skeleton */}
        <section className="bg-black py-20 md:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-20">
            <Skeleton className="h-20 w-3/4 mx-auto" />
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between">
            <div className="md:w-1/2 text-center md:text-left mb-12 md:mb-0">
              <Skeleton className="h-16 w-3/4 mb-6" />
              <Skeleton className="h-24 w-full mb-8" />
              <div className="flex justify-center md:justify-start space-x-6">
                <Skeleton className="h-6 w-24" />
                <Skeleton className="h-6 w-24" />
              </div>
            </div>
            <div className="md:w-1/2 flex justify-center md:justify-end">
              <Skeleton className="w-[400px] h-[800px] max-w-full" />
            </div>
          </div>
        </section>

        {/* Add Money Section Skeleton */}
        <section className="bg-black py-20 md:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between">
            <div className="md:w-1/2 flex justify-center md:justify-start mb-12 md:mb-0">
              <Skeleton className="w-[400px] h-[800px] max-w-full" />
            </div>
            <div className="md:w-1/2 text-center md:text-left">
              <Skeleton className="h-16 w-3/4 mb-6" />
              <Skeleton className="h-24 w-full mb-8" />
              <div className="flex justify-center md:justify-start space-x-6">
                <Skeleton className="h-6 w-24" />
                <Skeleton className="h-6 w-24" />
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
