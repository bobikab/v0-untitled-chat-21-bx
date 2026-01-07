"use client"

import type React from "react"
import { Plus } from "lucide-react"

function CardShell({
  children,
  className = "",
  plusOn = true,
  ariaLabel = "Learn more",
}: {
  children: React.ReactNode
  className?: string
  plusOn?: boolean
  ariaLabel?: string
}) {
  return (
    <div className={`relative rounded-[28px] p-8 md:p-10 lg:p-12 ${className}`}>
      {children}
      {plusOn && (
        <button
          type="button"
          aria-label={ariaLabel}
          className="absolute bottom-5 right-5 inline-flex h-12 w-12 items-center justify-center rounded-full bg-neutral-900 text-white shadow-xl ring-1 ring-black/10 transition hover:bg-neutral-800"
        >
          <Plus className="h-5 w-5" />
        </button>
      )}
    </div>
  )
}

export default function SharingPurchasingPower() {
  return (
    <section aria-labelledby="purchasing-power" className="relative my-28">
      {/* Full-bleed purple gradient background (edge-to-edge) */}
      <div className="relative left-1/2 right-1/2 ml-[-50vw] mr-[-50vw] w-screen">
        <div className="bg-gradient-to-b from-white via-violet-200/70 to-violet-500/70 md:rounded-b-[64px]">
          {/* Content container */}
          <div className="mx-auto max-w-[1400px] px-6 pb-28 pt-16 sm:px-8 lg:px-10">
            {/* Header */}
            <div className="max-w-4xl">
              <p className="text-base font-medium text-neutral-600">Purchasing Power</p>
              <h2
                id="purchasing-power"
                className="mt-3 text-5xl font-semibold tracking-tight text-violet-700 sm:text-6xl lg:text-7xl"
              >
                Share the wealth.
              </h2>
              <p className="mt-6 text-lg leading-7 text-neutral-800">
                Send your kids an allowance with Apple Cash Family, and even limit who they can send money to and
                receive it from. And with Apple Card Family, you can build credit together, and get your own Daily Cash
                while you’re at it.
              </p>
            </div>

            {/* Cards */}
            <div className="mt-14 grid gap-8 md:grid-cols-2 lg:gap-12">
              {/* Apple Cash Family */}
              <CardShell className="bg-gradient-to-b from-violet-500 to-purple-700 text-white shadow-2xl ring-1 ring-black/10">
                <p className="text-lg/7 opacity-90">Apple Cash Family</p>
                <h3 className="mt-3 text-4xl font-semibold sm:text-5xl">
                  <span className="block">You send.</span>
                  <span className="block">They spend.</span>
                </h3>

                <div className="mt-8 grid grid-cols-2 gap-5">
                  {/* 4 mini “cards” */}
                  {[
                    { amt: "$96", hues: "from-emerald-400 via-teal-500 to-cyan-600" },
                    { amt: "$62", hues: "from-sky-400 via-blue-500 to-indigo-600" },
                    { amt: "$18", hues: "from-amber-400 via-orange-500 to-rose-500" },
                    { amt: "$118", hues: "from-indigo-400 via-violet-500 to-purple-600" },
                  ].map((c, i) => (
                    <div key={i} className="relative overflow-hidden rounded-3xl bg-black/90 p-4 ring-1 ring-white/10">
                      <div className={`h-48 w-full rounded-2xl bg-gradient-to-br ${c.hues}`} />
                      <div className="pointer-events-none absolute left-4 top-4 rounded-full bg-white/10 px-2.5 py-1 text-xs font-semibold">
                        Cash
                      </div>
                      <div className="pointer-events-none absolute right-4 top-4 rounded-full bg-white/15 px-2.5 py-1 text-xs font-bold">
                        {c.amt}
                      </div>
                      <div className="pointer-events-none absolute bottom-4 right-4 text-[11px] font-semibold text-white/80">
                        VISA
                      </div>
                    </div>
                  ))}
                </div>
              </CardShell>

              {/* Apple Card Family */}
              <CardShell className="bg-neutral-50 text-neutral-900 shadow-2xl ring-1 ring-black/10">
                <p className="text-lg/7 text-neutral-600">Apple Card Family</p>
                <h3 className="mt-3 text-4xl font-semibold sm:text-5xl">
                  <span className="block">Give ’em</span>
                  <span className="block">some credit.</span>
                </h3>

                {/* Chart mockup */}
                <div className="mt-8 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5">
                  <div className="flex items-center justify-between">
                    <p className="text-base font-medium text-neutral-700">Total Spending</p>
                    <p className="text-base font-semibold">$1,462.74</p>
                  </div>
                  <div className="mt-4 grid h-48 grid-cols-5 items-end gap-4">
                    {["bg-violet-500", "bg-amber-400", "bg-emerald-500", "bg-fuchsia-500", "bg-neutral-300"].map(
                      (bar, idx) => (
                        <div key={idx} className="flex w-full items-end">
                          <div className={`w-full rounded-md ${bar}`} style={{ height: `${64 + idx * 14}px` }} />
                        </div>
                      ),
                    )}
                  </div>
                  <div className="mt-6 grid grid-cols-3 gap-3 text-sm">
                    {[
                      { name: "You", amt: "$702.11" },
                      { name: "Alberto", amt: "$687.49" },
                      { name: "Nora", amt: "$73.14" },
                    ].map((m) => (
                      <div
                        key={m.name}
                        className="rounded-2xl border border-neutral-200 bg-white px-3 py-3 text-neutral-700"
                      >
                        <div className="font-medium">{m.name}</div>
                        <div className="font-semibold">{m.amt}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardShell>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
