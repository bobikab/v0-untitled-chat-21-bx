import type { ReactNode } from "react"

interface ConfiguratorSectionProps {
  title: string
  children: ReactNode
  sectionNumber: number
}

export default function ConfiguratorSection({ title, children, sectionNumber }: ConfiguratorSectionProps) {
  return (
    <section className="bg-white py-12 px-4 md:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-8">
          <span className="text-blue-600 mr-2">{sectionNumber}.</span>
          {title}
        </h2>
        {children}
      </div>
    </section>
  )
}
