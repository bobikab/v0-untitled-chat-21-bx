"use client"

import { useState } from "react"
import { Check, ChevronRight } from "lucide-react"

export default function WarrantyProtectionSection() {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <div className="overflow-hidden bg-white">
      <div className="bg-gradient-to-r from-[#dedede] to-white p-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 flex-shrink-0">
            <svg width="40" height="40" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M8 .262S6.364 3 2 3c0 9.31 6 12.594 6 12.594S14 12.31 14 3C9.636 3 8 .262 8 .262zm0 1.386c.272.312.257.42.781.795.912.654 2.362 1.19 4.153 1.391-.174 3.943-1.439 6.642-2.73 8.352-.982 1.298-1.74 1.878-2.204 2.193-.463-.315-1.222-.895-2.203-2.193-1.292-1.71-2.557-4.409-2.73-8.352 1.79-.2 3.24-.737 4.152-1.39.524-.377.51-.483.781-.796zM7 4v3l.5 2h1L9 7V4zm1 6a1 1 0 1 0 0 2 1 1 0 0 0 0-2z"
                fill="#f22c42"
              />
            </svg>
          </div>
          <h3 className="text-base font-semibold text-[#1d1d1f]">Купи с удължена гаранция и защита</h3>
        </div>
      </div>

      <div className="p-4 space-y-4">
        <div className="flex items-center gap-2 text-sm">
          <div className="bg-[#1d1d1f] rounded flex items-center justify-center w-5 h-5">
            <Check className="w-4 h-4 text-white" />
          </div>
          <span className="text-[#1d1d1f]">Стандартна гаранция - 24месеца</span>
        </div>

        <div className="space-y-3">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full bg-white p-3 hover:bg-[#fafafa] transition-colors"
          >
            <div className="flex items-start justify-between">
              <div className="text-left flex-1">
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-[#1a6ea5] font-semibold text-sm">Удължена гаранция</span>
                  <span className="text-[#282828] font-semibold text-sm ml-auto">от 44 лв. / 22.50 €</span>
                </div>
                <p className="text-xs text-[#282828]">Удължи гаранцията до 5 години</p>
              </div>
              <ChevronRight className="w-4 h-4 text-[#e60200] ml-2 flex-shrink-0" />
            </div>
          </button>

          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full bg-white p-3 hover:bg-[#fafafa] transition-colors"
          >
            <div className="flex items-start justify-between">
              <div className="text-left flex-1">
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-[#1a6ea5] font-semibold text-sm">Защита</span>
                  <span className="text-[#282828] font-semibold text-sm ml-auto">от 155 лв. / 79.25 €</span>
                </div>
                <p className="text-xs text-[#282828]">
                  Защити от счупване, намокряне, токов удар, кражба/ грабеж, наводнение и други
                </p>
              </div>
              <ChevronRight className="w-4 h-4 text-[#e60200] ml-2 flex-shrink-0" />
            </div>
          </button>

          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full bg-white p-3 hover:bg-[#fafafa] transition-colors"
          >
            <div className="flex items-start justify-between">
              <div className="text-left flex-1">
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-[#1a6ea5] font-semibold text-sm">Удължена гаранция + защита</span>
                  <span className="text-[#282828] font-semibold text-sm ml-auto">от 59 лв. / 30.17 €</span>
                </div>
                <p className="text-xs text-[#282828]">Комбинирай за максимална сигурност</p>
              </div>
              <ChevronRight className="w-4 h-4 text-[#e60200] ml-2 flex-shrink-0" />
            </div>
          </button>
        </div>

        <button className="text-[#1a6ea5] text-sm font-medium hover:underline">Виж всички</button>
      </div>
    </div>
  )
}
