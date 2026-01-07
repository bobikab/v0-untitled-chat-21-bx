"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export default function SharingFAQ() {
  return (
    <section aria-labelledby="sharing-faq-title" className="py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <h2
          id="sharing-faq-title"
          className="text-center text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-neutral-900"
        >
          {"Questions? Answers."}
        </h2>

        <div className="mt-12 rounded-2xl border border-neutral-200/70 bg-white">
          <Accordion type="single" collapsible className="divide-y divide-neutral-200/70">
            <AccordionItem value="q1" className="px-4 sm:px-6">
              <AccordionTrigger className="py-6 text-left text-xl md:text-2xl font-medium">
                {"How do I add or remove people from my Family Sharing group?"}
              </AccordionTrigger>
              <AccordionContent className="pb-6 text-neutral-700 text-base md:text-lg">
                {
                  "Open Settings, tap your name, tap Family, then use “Add Member” to invite via Messages or in person. To remove a member, tap their name and choose Remove. Only the organizer can remove adults."
                }
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="q2" className="px-4 sm:px-6">
              <AccordionTrigger className="py-6 text-left text-xl md:text-2xl font-medium">
                {"Are there any limits on who can join a Family Sharing group and when?"}
              </AccordionTrigger>
              <AccordionContent className="pb-6 text-neutral-700 text-base md:text-lg">
                {
                  "Up to six people can be in one family at a time. A person can switch families once every 365 days, and some services may have regional availability requirements."
                }
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="q3" className="px-4 sm:px-6">
              <AccordionTrigger className="py-6 text-left text-xl md:text-2xl font-medium">
                {"Can I add people who live in a different country?"}
              </AccordionTrigger>
              <AccordionContent className="pb-6 text-neutral-700 text-base md:text-lg">
                {
                  "Yes, you can invite members in other regions. Some purchases, subscriptions, or media libraries may vary by country or region."
                }
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="q4" className="px-4 sm:px-6">
              <AccordionTrigger className="py-6 text-left text-xl md:text-2xl font-medium">
                {"What responsibilities do I have as the family organizer?"}
              </AccordionTrigger>
              <AccordionContent className="pb-6 text-neutral-700 text-base md:text-lg">
                {
                  "The organizer manages invitations, shared payment methods, Ask to Buy approvals for children, and can control which services are shared."
                }
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="q5" className="px-4 sm:px-6">
              <AccordionTrigger className="py-6 text-left text-xl md:text-2xl font-medium">
                {"What happens to the existing subscriptions and purchases of new family members?"}
              </AccordionTrigger>
              <AccordionContent className="pb-6 text-neutral-700 text-base md:text-lg">
                {
                  "Eligible subscriptions become available to the family. Past purchases remain associated with the purchaser’s account; shared access depends on content and rights in your region."
                }
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="q6" className="px-4 sm:px-6">
              <AccordionTrigger className="py-6 text-left text-xl md:text-2xl font-medium">
                {"Can I keep certain things private?"}
              </AccordionTrigger>
              <AccordionContent className="pb-6 text-neutral-700 text-base md:text-lg">
                {
                  "Yes. You can hide individual purchases, manage what’s shared with the family, and use privacy controls for Location Sharing, Screen Time, and more."
                }
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </section>
  )
}
