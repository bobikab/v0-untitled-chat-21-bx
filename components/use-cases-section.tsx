"use client"

import { Card } from "@/components/ui/card"
import { Star, Briefcase, GraduationCap, Paintbrush } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function UseCasesSection() {
  const useCases = [
    {
      icon: <Star className="h-6 w-6 text-[#1d1d1f] dark:text-[#f5f5f7]" />,
      title: "Essentials",
      description: "Everyday stuff and entertainment",
    },
    {
      icon: <Briefcase className="h-6 w-6 text-[#1d1d1f] dark:text-[#f5f5f7]" />,
      title: "Work",
      description: "Powering my profession",
    },
    {
      icon: <GraduationCap className="h-6 w-6 text-[#1d1d1f] dark:text-[#f5f5f7]" />,
      title: "Education",
      description: "Taking my studies further",
    },
    {
      icon: <Paintbrush className="h-6 w-6 text-[#1d1d1f] dark:text-[#f5f5f7]" />,
      title: "Creative hobbies",
      description: "Making and creating, away from work",
    },
  ]

  return (
    <section className="w-full bg-white dark:bg-black py-16 md:py-24 lg:py-32">
      <div className="max-w-[980px] mx-auto px-4 sm:px-6">
        <div className="bg-[#f5f5f7] dark:bg-[#1d1d1f] rounded-lg p-8 md:p-12 lg:p-16 shadow-sm">
          <div className="flex flex-col items-center text-center mb-12">
            <div className="w-16 h-1 bg-[#0071e3] rounded-full mb-4" /> {/* Green progress bar */}
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#1d1d1f] dark:text-[#f5f5f7] mb-4">
              Tell us, what will you use your Mac for?
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {useCases.map((useCase, index) => (
              <Card
                key={index}
                className="flex items-center gap-4 p-6 cursor-pointer hover:bg-[#e8e8ed] dark:hover:bg-[#2d2d2f] transition-colors duration-200"
              >
                <div className="flex-shrink-0">{useCase.icon}</div>
                <div>
                  <h3 className="text-lg font-medium text-[#1d1d1f] dark:text-[#f5f5f7]">{useCase.title}</h3>
                  <p className="text-sm text-[#6e6e73] dark:text-[#d2d2d7]">{useCase.description}</p>
                </div>
              </Card>
            ))}
          </div>
          <div className="flex justify-center mt-12">
            <Button className="bg-[#0071e3] text-white hover:bg-[#0077ed] dark:bg-[#0071e3] dark:hover:bg-[#0077ed] px-8 py-3 rounded-full">
              Select all that apply
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
