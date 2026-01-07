export default function Loading() {
  return (
    <div className="flex min-h-screen bg-[#f5f5f7] dark:bg-[#1d1d1f]">
      <div className="w-[192px]" />
      <main className="flex-1 ml-[192px]">
        <div className="max-w-[1400px] mx-auto px-6 py-8">
          <div className="animate-pulse space-y-6">
            <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded w-1/3" />
            <div className="h-32 bg-gray-200 dark:bg-gray-700 rounded" />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <div className="h-48 bg-gray-200 dark:bg-gray-700 rounded" />
                <div className="h-64 bg-gray-200 dark:bg-gray-700 rounded" />
              </div>
              <div className="h-96 bg-gray-200 dark:bg-gray-700 rounded" />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
