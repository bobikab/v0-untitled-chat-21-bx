import { Button } from "@/components/ui/button"

export default function ConfiguratorHeader() {
  return (
    <div className="bg-white py-8 px-4 md:px-8 lg:px-16 border-b border-gray-200">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex flex-col">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">Configure your computer.</h1>
          <p className="text-lg text-gray-600 mt-2">Answer a few questions to find the best configuration for you.</p>
        </div>
        <Button
          variant="outline"
          className="text-blue-600 border-blue-600 hover:bg-blue-50 hover:text-blue-700 px-6 py-3 rounded-lg text-base font-medium bg-transparent"
        >
          Request Special Offer
        </Button>
      </div>
    </div>
  )
}
