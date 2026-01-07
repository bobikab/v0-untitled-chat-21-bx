import { Button } from "@/components/ui/button"

export default function DevelopersSolutionsSection() {
  const solutions = [
    {
      title: "Automate Invoice Processing with AI",
      description: "Automate invoice extraction and simplify document processing in ERP systems using AI.",
      image: "/invoice-processing-ai.jpg",
    },
    {
      title: "Create a Chatbot with Unstructured Data",
      description:
        "Learn how to build an AI chatbot with unstructured data using NeXT Database 23ai, NeXT AI services, and RAG.",
      image: "/chatbot-unstructured-data.jpg",
    },
    {
      title: "Simplify AI Integration in Java Projects",
      description: "Integrate AI into Java with LangChain's Java framework. Accelerate development with NeXT AI.",
      image: "/java-ai-integration.jpg",
    },
  ]

  return (
    <section className="bg-[#2d2d2d] py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {solutions.map((solution, index) => (
            <div
              key={index}
              className="bg-[#3d3d3d] rounded-lg p-8 flex flex-col justify-between min-h-[280px] relative overflow-hidden"
            >
              <div
                className="absolute inset-0 opacity-20 bg-cover bg-center"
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
