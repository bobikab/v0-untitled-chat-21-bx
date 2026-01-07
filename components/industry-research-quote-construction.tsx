import { Quote } from "lucide-react"

export default function IndustryResearchQuoteConstruction() {
  return (
    <section className="py-16 px-4 bg-white">
      <div className="container mx-auto max-w-4xl">
        <div className="relative">
          <Quote className="absolute -top-4 -left-4 h-12 w-12 text-[#0A0A3F]/10" />
          <blockquote className="text-2xl md:text-3xl font-medium text-[#0A0A3F] text-center italic px-8">
            &quot;FileInvite has transformed how we collect documents from research participants. What used to take
            weeks now takes days, and we have complete visibility into the entire process.&quot;
          </blockquote>
          <div className="mt-8 text-center">
            <p className="font-semibold text-lg text-[#0A0A3F]">Dr. Sarah Mitchell</p>
            <p className="text-gray-600">Clinical Research Director</p>
          </div>
        </div>
      </div>
    </section>
  )
}
