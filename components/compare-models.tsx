import { ChevronDown } from "lucide-react"

interface CompareModelsProps {
  selectedModel: string
}

export default function CompareModels({ selectedModel }: CompareModelsProps) {
  return (
    <div className="w-full max-w-md">
      <p className="text-lg mb-2">Select an iPhone to compare to iPhone 16 Pro:</p>
      <div className="relative">
        <div className="flex items-center justify-between bg-[#1d1d1f] rounded-full px-6 py-3 cursor-pointer">
          <span>{selectedModel}</span>
          <ChevronDown className="h-5 w-5" />
        </div>
      </div>
    </div>
  )
}
