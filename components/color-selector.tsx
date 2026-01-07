"use client"

import { useState } from "react"

interface Color {
  name: string
  value: string
}

interface ColorSelectorProps {
  colors: Color[]
  selectedColor?: string
}

export default function ColorSelector({ colors, selectedColor }: ColorSelectorProps) {
  const [selected, setSelected] = useState(selectedColor || colors[0].name)

  return (
    <div className="flex flex-col space-y-4">
      <div className="flex items-center space-x-3">
        {colors.map((color) => (
          <button
            key={color.name}
            onClick={() => setSelected(color.name)}
            className={`relative h-10 w-10 rounded-full transition-transform duration-200 ${
              selected === color.name ? "scale-110 ring-2 ring-white" : "hover:scale-105"
            }`}
            style={{ backgroundColor: color.value }}
            aria-label={`Select ${color.name}`}
            aria-pressed={selected === color.name}
          >
            {selected === color.name && (
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="h-2 w-2 rounded-full bg-white"></span>
              </span>
            )}
          </button>
        ))}
      </div>
      <p className="text-sm text-[#86868b]">{selected}</p>
    </div>
  )
}
