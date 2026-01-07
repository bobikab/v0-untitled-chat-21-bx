"use client"

import { useState } from "react"

const devices = ["All", "Mac", "iPad", "iPhone", "Watch", "NeXT Vision Pro", "TV"]

export function AppsDeviceFilter() {
  const [selected, setSelected] = useState("All")

  return (
    <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
      {devices.map((device) => (
        <button
          key={device}
          onClick={() => setSelected(device)}
          className={`px-6 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
            selected === device ? "bg-black text-white" : "bg-gray-100 text-gray-900 hover:bg-gray-200"
          }`}
        >
          {device}
        </button>
      ))}
    </div>
  )
}
