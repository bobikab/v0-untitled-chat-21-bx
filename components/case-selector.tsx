"use client"

import { useState } from "react"
import Image from "next/image"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"

interface Case {
  id: string
  name: string
  price: number
  image: string
}

const cases: Case[] = [
  { id: "no-case", name: "No Case", price: 0, image: "/placeholder.svg?height=120&width=120" },
  { id: "case-1", name: "Case A", price: 37.0, image: "/placeholder.svg?height=120&width=120" },
  { id: "case-2", name: "Case B", price: 38.0, image: "/placeholder.svg?height=120&width=120" },
  { id: "case-3", name: "Case C", price: 45.0, image: "/placeholder.svg?height=120&width=120" },
  { id: "case-4", name: "Case D", price: 47.0, image: "/placeholder.svg?height=120&width=120" },
  { id: "case-5", name: "Case E", price: 51.0, image: "/placeholder.svg?height=120&width=120" },
  { id: "case-6", name: "Case F", price: 53.0, image: "/placeholder.svg?height=120&width=120" },
  { id: "case-7", name: "Case G", price: 55.0, image: "/placeholder.svg?height=120&width=120" },
]

export default function CaseSelector() {
  const [selectedCase, setSelectedCase] = useState<string>("no-case")

  return (
    <div className="space-y-6">
      <div className="flex justify-end items-center mb-4">
        <Label htmlFor="brand-filter" className="text-gray-600 mr-2">
          Filter by brand:
        </Label>
        <Select>
          <SelectTrigger id="brand-filter" className="w-[180px] border-gray-300">
            <SelectValue placeholder="All" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="brand-x">Brand X</SelectItem>
            <SelectItem value="brand-y">Brand Y</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <ScrollArea className="w-full whitespace-nowrap rounded-md pb-4">
        <RadioGroup onValueChange={setSelectedCase} value={selectedCase} className="flex space-x-6 p-2">
          {cases.map((c) => (
            <Label
              key={c.id}
              htmlFor={`case-${c.id}`}
              className={cn(
                "flex flex-col items-center justify-between space-y-2 cursor-pointer",
                "group relative overflow-hidden rounded-lg p-4 transition-all duration-200 ease-in-out",
                "border border-gray-200 hover:border-blue-400",
                selectedCase === c.id ? "border-blue-500 ring-2 ring-blue-500 ring-offset-2 shadow-md" : "shadow-sm",
              )}
            >
              <RadioGroupItem value={c.id} id={`case-${c.id}`} className="sr-only" />
              <div className="relative w-32 h-32 flex items-center justify-center">
                <Image
                  src={c.image || "/placeholder.svg"}
                  alt={c.name}
                  width={120}
                  height={120}
                  className="object-contain"
                />
              </div>
              <div className="text-center mt-2">
                <p className="text-sm font-medium text-gray-800">{c.name}</p>
                <p className="text-xs text-gray-600 mt-1">{c.price === 0 ? "Free" : `${c.price.toFixed(2)} лв`}</p>
              </div>
            </Label>
          ))}
        </RadioGroup>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </div>
  )
}
