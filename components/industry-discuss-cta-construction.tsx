import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function IndustryDiscussCtaConstruction() {
  return (
    <section className="py-16 px-4 bg-gradient-to-br from-[#0A0A3F] to-[#1a1a5f]">
      <div className="container mx-auto max-w-4xl text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">Ready to transform your workflow?</h2>
        <p className="text-xl text-gray-200 mb-8">
          Join thousands of healthcare professionals who trust FileInvite to streamline their document collection.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="bg-white text-[#0A0A3F] hover:bg-gray-100 text-lg px-8">
            Get Started Free
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-white text-white hover:bg-white/10 text-lg px-8 bg-transparent"
          >
            Schedule a Demo
          </Button>
        </div>
      </div>
    </section>
  )
}
