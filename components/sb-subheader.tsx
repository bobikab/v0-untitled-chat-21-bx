"use client"

import Link from "next/link"
import { cn } from "@/lib/utils"

type SBSubheaderProps = {
  className?: string
}

export default function SBSubheader({ className }: SBSubheaderProps) {
  return (
    <div className={cn("w-full bg-white text-zinc-900 border-b border-zinc-200", className)}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* One-row layout: title left, actions right */}
        <div className="flex items-center justify-between h-12 sm:h-14">
          <div className="font-medium text-sm sm:text-base">SEO Одит и Оптимизация</div>
          <div className="flex items-center gap-3 text-xs sm:text-sm">
            <Link
              href="/tell-us-business"
              className="text-zinc-700 hover:text-zinc-900 underline-offset-4 hover:underline"
            >
              Свържете се
            </Link>
            <span className="text-zinc-300" aria-hidden="true">
              |
            </span>
            <Link
              href="/tell-us-business"
              className="text-zinc-700 hover:text-zinc-900 underline-offset-4 hover:underline"
            >
              Поръчай Одит
            </Link>
            <span className="text-zinc-300" aria-hidden="true">
              |
            </span>
            <Link
              href="/tell-us-business"
              className="text-zinc-700 hover:text-zinc-900 underline-offset-4 hover:underline"
            >
              Консултация
            </Link>
            <Link
              href="/tell-us-business"
              className="ml-2 inline-flex items-center rounded-full bg-blue-600 px-3 py-1.5 text-white font-medium hover:bg-blue-700 transition"
            >
              Започнете сега
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
