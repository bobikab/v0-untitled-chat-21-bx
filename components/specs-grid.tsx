interface SpecItem {
  title: string
  description: string
  highlight?: boolean
}

interface SpecsGridProps {
  items: SpecItem[]
}

export default function SpecsGrid({ items }: SpecsGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {items.map((item, index) => (
        <div key={index} className="border-t border-[#333] pt-6">
          <h3 className="text-2xl font-semibold mb-2">
            {item.highlight ? <span className="text-white">{item.title}</span> : item.title}
            <span className="text-[#86868b]"> {item.description}</span>
          </h3>
        </div>
      ))}
    </div>
  )
}
