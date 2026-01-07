import Image from "next/image"
import Link from "next/link"

export default function DevelopersAISection() {
  const aiCards = [
    {
      title: "Build AI solutions, fast",
      image: "/developers-collaborating-on-tablet.jpg",
      bullets: [
        "Use real-world scenarios.",
        "See example code on GitHub repositories.",
        "Get step-by-step instructions.",
      ],
      link: "#",
      linkText: "Visit the AI Solutions Hub",
      gradient: "from-pink-200 via-orange-200 to-purple-200",
    },
    {
      title: "Grow with generative AI",
      image: "/two-developers-working-on-laptop.jpg",
      bullets: [
        "Embed AI in cloud applications.",
        "Refine LLMs with your own data.",
        "Train smarter with NVIDIA GPUs.",
      ],
      link: "#",
      linkText: "See the GenAI documentation",
      gradient: "from-teal-200 via-yellow-200 to-orange-200",
    },
    {
      title: "Enjoy unmatched capabilities",
      image: "/developer-in-data-center.jpg",
      bullets: [
        "Flex with JSON Relational Duality.",
        "Generate faster, leaner code with Java and GraalVM.",
        "Accelerate semantic search with AI Vector Search.",
      ],
      link: "#",
      linkText: "Explore AI Vector Search",
      gradient: "from-orange-200 via-red-200 to-pink-200",
    },
  ]

  return (
    <section id="ai" className="bg-[#3a3f47] py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-4xl font-semibold text-white">Artificial Intelligence</h2>
          <Link href="#" className="text-[#d4a574] hover:text-[#e0b584] text-lg font-medium transition-colors">
            Explore NeXT AI for developers
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {aiCards.map((card, index) => (
            <div key={index} className="bg-white rounded-lg overflow-hidden shadow-lg group">
              <div className="relative h-64">
                <Image src={card.image || "/placeholder.svg"} alt={card.title} fill className="object-cover" />
              </div>
              <div className={`h-2 bg-gradient-to-r ${card.gradient}`}></div>
              <div className="p-6">
                <h3 className="text-2xl font-semibold mb-4 text-gray-900">{card.title}</h3>
                <ul className="space-y-2 mb-6">
                  {card.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-700">
                      <span className="text-gray-900 mt-1">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={card.link}
                  className="text-[#d4a574] hover:text-[#e0b584] font-medium transition-colors inline-flex items-center gap-1"
                >
                  {card.linkText}
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
