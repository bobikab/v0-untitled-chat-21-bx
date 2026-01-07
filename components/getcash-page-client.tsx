"use client"

import Image from "next/image"
import { useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronRight, Info, Plus } from "lucide-react"
import { cn } from "@/lib/utils"

type CarrierKey = "all" | "att" | "boost" | "tmobile" | "verizon"

interface DealRow {
  model: string
  credit: string
}

interface Carrier {
  key: Exclude<CarrierKey, "all">
  name: string
  logo: string
  headline: string
  rows: DealRow[]
}

const CARRIERS: Carrier[] = [
  {
    key: "att",
    name: "AT&T",
    logo: "/placeholder.svg?height=28&width=28",
    headline: "Get up to $1000 in credit after trade‑in.",
    rows: [
      { model: "iPhone 16 Pro", credit: "Up to $1000 in credits." },
      { model: "iPhone 16 Pro Max", credit: "Up to $1000 in credits." },
      { model: "iPhone 16", credit: "Up to $700 in credits." },
      { model: "iPhone 16e", credit: "Get up to $383 in credits." },
      { model: "iPhone 15", credit: "Get up to $441 in credits." },
    ],
  },
  {
    key: "boost",
    name: "Boost Mobile",
    logo: "/placeholder.svg?height=28&width=28",
    headline: "Get up to $1000 in credit. No trade‑in required.",
    rows: [
      { model: "iPhone 16 Pro", credit: "Save up to $1000." },
      { model: "iPhone 16", credit: "Save up to $700." },
    ],
  },
  {
    key: "tmobile",
    name: "T‑Mobile",
    logo: "/placeholder.svg?height=28&width=28",
    headline: "Great savings with trade‑in and eligible plans.",
    rows: [
      { model: "iPhone 16 Pro", credit: "Up to $1000 trade‑in credit." },
      { model: "iPhone 16", credit: "Up to $650 trade‑in credit." },
    ],
  },
  {
    key: "verizon",
    name: "Verizon",
    logo: "/placeholder.svg?height=28&width=28",
    headline: "Get up to $880 in credit with trade‑in.",
    rows: [
      { model: "iPhone 16 Pro Max", credit: "Up to $880 trade‑in credit." },
      { model: "iPhone 16", credit: "Up to $440 trade‑in credit." },
    ],
  },
]

const FILTERS: { key: CarrierKey; label: string }[] = [
  { key: "all", label: "All deals" },
  { key: "att", label: "AT&T" },
  { key: "boost", label: "Boost Mobile" },
  { key: "tmobile", label: "T‑Mobile" },
  { key: "verizon", label: "Verizon" },
]

export default function GetCashPageClient() {
  const [filter, setFilter] = useState<CarrierKey>("all")

  const visibleCarriers = useMemo(() => {
    if (filter === "all") return CARRIERS
    return CARRIERS.filter((c) => c.key === filter)
  }, [filter])

  return (
    <main className="relative">
      {/* Hero */}
      <section className="mx-auto max-w-3xl px-4 py-14 text-center sm:px-6 lg:py-20">
        <div className="mb-4 flex items-center justify-center gap-2">
          {/* Carrier mini icons */}
          <Image src="/placeholder.svg?height=28&width=28" alt="Carrier 1" width={28} height={28} className="rounded" />
          <Image src="/placeholder.svg?height=28&width=28" alt="Carrier 2" width={28} height={28} className="rounded" />
          <Image src="/placeholder.svg?height=28&width=28" alt="Carrier 3" width={28} height={28} className="rounded" />
          <Image src="/placeholder.svg?height=28&width=28" alt="Carrier 4" width={28} height={28} className="rounded" />
        </div>
        <h1 className="text-balance text-4xl font-semibold tracking-tight text-[#1d1d1f] sm:text-5xl">
          Carrier deals at Apple.
          <br />
          That has a nice ring to it.
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-pretty text-[15px] leading-7 text-[#6e6e73]">
          Whether you have a trade‑in or not, you can save big with carrier deals at Apple. Choose your new iPhone
          online or in person at an Apple Store and get a great deal. It’s as good as it sounds.
        </p>
        <div className="mt-3">
          <a
            href="#deals"
            className="inline-flex items-center gap-1 text-[14px] font-medium text-[#06c] hover:underline"
          >
            {"Here's how it works"} <ChevronRight className="h-4 w-4" />
          </a>
        </div>

        {/* Filter chips */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {FILTERS.map((f) => {
            const selected = f.key === filter
            return (
              <Button
                key={f.key}
                variant={selected ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter(f.key)}
                className={cn(
                  "rounded-full px-3 text-[12px]",
                  selected
                    ? "bg-[#1d1d1f] text-white hover:bg-black"
                    : "border-[#d2d2d7] text-[#1d1d1f] hover:bg-[#f5f5f7]",
                )}
              >
                {f.label}
              </Button>
            )
          })}
        </div>
      </section>

      {/* Deals */}
      <section id="deals" className="mx-auto max-w-4xl space-y-12 px-4 pb-20 sm:px-6">
        {visibleCarriers.map((c) => (
          <CarrierSection key={c.key} carrier={c} />
        ))}
      </section>
    </main>
  )
}

function CarrierSection({ carrier }: { carrier: Carrier }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Image src={carrier.logo || "/placeholder.svg"} alt={`${carrier.name} logo`} width={28} height={28} />
        <h3 className="text-[15px] font-semibold text-[#1d1d1f]">{carrier.name}</h3>
      </div>
      <p className="text-[15px] text-[#1d1d1f]">{carrier.headline}</p>
      <div className="grid gap-3 sm:grid-cols-2">
        {carrier.rows.map((row) => (
          <Card key={row.model} className="border-[#e5e5ea]">
            <CardContent className="flex items-center justify-between gap-4 p-4">
              <div>
                <div className="text-[13px] font-medium text-[#1d1d1f]">{row.model}</div>
                <div className="text-[12px] text-[#6e6e73]">{row.credit}</div>
              </div>
              <button
                aria-label={`See details for ${row.model}`}
                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#d2d2d7] text-[#1d1d1f] hover:bg-[#f5f5f7]"
              >
                <Plus className="h-4 w-4" />
              </button>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="flex items-center gap-2 text-[12px] text-[#6e6e73]">
        <Info className="h-4 w-4" />
        Terms vary by carrier and eligibility. See details during checkout.
      </div>
    </div>
  )
}
