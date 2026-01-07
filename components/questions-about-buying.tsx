import Link from "next/link"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export default function QuestionsAboutBuying() {
  return (
    <div className="max-w-[980px] mx-auto px-4 sm:px-6 lg:px-8 mt-20 border-t border-[#d2d2d7] pt-8">
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="item-1">
          <AccordionTrigger className="text-xl font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] hover:no-underline">
            Questions About Buying
          </AccordionTrigger>
          <AccordionContent className="text-[#86868b] text-base pt-4">
            <p className="mb-2">
              You can find answers to common questions about buying, shipping, and returns on our Support page.
            </p>
            <Link href="#" className="text-[#0071e3] hover:underline">
              Learn more about buying
            </Link>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}
