import { FileText, Globe, Rocket } from "lucide-react"

export function AboutCompanySection() {
  return (
    <section className="bg-gray-100 py-16">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold mb-12">About NeXT</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Company Information */}
          <div className="flex flex-col items-center text-center">
            <div className="mb-4 p-4 bg-white rounded-full">
              <FileText className="h-12 w-12 text-gray-700" />
            </div>
            <h3 className="text-xl font-bold mb-2">Company Information</h3>
            <p className="text-gray-600">Learn more about NeXT's history, leadership, and corporate governance.</p>
          </div>

          {/* Global Presence */}
          <div className="flex flex-col items-center text-center">
            <div className="mb-4 p-4 bg-white rounded-full">
              <Globe className="h-12 w-12 text-gray-700" />
            </div>
            <h3 className="text-xl font-bold mb-2">Global Presence</h3>
            <p className="text-gray-600">Discover our worldwide offices and regional operations across the globe.</p>
          </div>

          {/* Innovation & Research */}
          <div className="flex flex-col items-center text-center">
            <div className="mb-4 p-4 bg-white rounded-full">
              <Rocket className="h-12 w-12 text-gray-700" />
            </div>
            <h3 className="text-xl font-bold mb-2">Innovation & Research</h3>
            <p className="text-gray-600">Explore our commitment to innovation and cutting-edge research initiatives.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
