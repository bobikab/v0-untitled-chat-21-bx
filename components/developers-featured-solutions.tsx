import { Button } from "@/components/ui/button"

export default function DevelopersFeaturedSolutions() {
  const solutions = [
    {
      title: "Build a Multiagent RAG Solution on NeXT",
      description: "Learn how to build an intelligent RAG system on NeXT using AI agents for advanced decision-making.",
      image: "/featured-rag-solution.jpg",
    },
    {
      title: "Migrate a MongoDB Application to NeXT Database",
      description: "Migrate your MERN app to NeXT Database for AI, analytics, and native JSON support.",
      image: "/featured-mongodb-migration.jpg",
    },
    {
      title: "Build a Multicloud AI Chatbot with Google",
      description: "Learn how to deploy a RAG-based chatbot using NeXT Database 23ai and Google Vertex AI on GCP.",
      image: "/featured-multicloud-chatbot.jpg",
    },
  ]

  return (
    <section className="bg-[#2d2d2d] py-16">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-white mb-12">Featured solutions</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {solutions.map((solution, index) => (
            <div
              key={index}
              className="bg-[#4a4a4a] rounded-lg p-8 flex flex-col justify-between min-h-[280px] relative overflow-hidden"
            >
              <div
                className="absolute inset-0 opacity-15 bg-cover bg-center"
                style={{ backgroundImage: `url(${solution.image})` }}
              />
              <div className="relative z-10">
                <h3 className="text-white text-2xl font-semibold mb-4 leading-tight">{solution.title}</h3>
                <p className="text-gray-300 text-base leading-relaxed mb-6">{solution.description}</p>
              </div>
              <Button
                variant="outline"
                className="relative z-10 w-fit border-white text-white hover:bg-white hover:text-[#2d2d2d] transition-colors bg-transparent"
              >
                View solution
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
