import { Button } from "@/components/ui/button"
import Image from "next/image"

export function AboutHistorySection() {
  const milestones = [
    {
      year: "1985",
      title: "Birth of a visionary company",
      description:
        "Steve Jobs founds NeXT Inc. after leaving Apple, with the vision to create powerful workstations for higher education and business markets. The first office is established in Palo Alto, California.",
      image: "/next-founders-vintage-photo.jpg",
    },
    {
      year: "1988",
      title: "NeXT sees the future",
      description:
        "The company launches the NeXT Computer, featuring groundbreaking object-oriented programming and a revolutionary user interface that would influence computing for decades.",
      image: "/next-logo-vintage.jpg",
    },
    {
      year: "1996",
      title: "NeXT transforms the industry",
      description:
        "Apple acquires NeXT for $429 million, bringing Steve Jobs back to Apple. NeXTSTEP becomes the foundation for macOS, iOS, and modern computing as we know it.",
      image: "/next-acquisition-document.jpg",
    },
  ]

  return (
    <section className="w-full">
      {/* CTA Banner */}
      <div className="bg-[#1a4d5c] py-8">
        <div className="container mx-auto px-4 flex items-center justify-center gap-6">
          <h2 className="text-white text-2xl font-semibold">See how NeXT AI can transform your business</h2>
          <Button variant="secondary" className="bg-white text-gray-900 hover:bg-gray-100">
            Learn more
          </Button>
        </div>
      </div>

      {/* Timeline Section */}
      <div className="bg-gray-50 py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-serif mb-16">A history of possibilities</h2>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-300">
              <div className="h-full w-1/3 bg-gray-900" />
            </div>

            {/* Milestones Grid */}
            <div className="grid md:grid-cols-3 gap-8 pb-24">
              {milestones.map((milestone, index) => (
                <div key={index} className="relative">
                  {/* Image */}
                  <div className="mb-6 rounded-lg overflow-hidden bg-white shadow-sm h-48 relative">
                    <Image
                      src={milestone.image || "/placeholder.svg"}
                      alt={milestone.title}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Content */}
                  <div className="mb-8">
                    <h3 className="text-xl font-bold mb-3">{milestone.title}</h3>
                    <p className="text-gray-700 leading-relaxed">{milestone.description}</p>
                  </div>

                  {/* Year */}
                  <div className="text-8xl font-light text-gray-300">{milestone.year}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
