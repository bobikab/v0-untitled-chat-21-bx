"use client"

import { useState } from "react"
import { Cpu, Fan, MemoryStick, CircuitBoardIcon as Motherboard, CpuIcon as Gpu } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const componentData = [
  {
    id: "cpu",
    label: "Processor (CPU)",
    icon: Cpu,
    options: ["Apple M4", "Intel i9-14900K", "AMD Ryzen 9 7950X"],
  },
  {
    id: "cooler",
    label: "Cooler for Processor",
    icon: Fan,
    options: ["Apple Passive", "Noctua NH-D15", "Corsair iCUE H170i"],
  },
  {
    id: "motherboard",
    label: "Motherboard",
    icon: Motherboard,
    options: ["ASUS ROG Maximus Z790", "Gigabyte X670E Aorus", "MSI Z690 ACE"],
  },
  {
    id: "ram",
    label: "Memory (RAM)",
    icon: MemoryStick,
    options: ["32 GB 6400 MHz", "64 GB 6400 MHz", "128 GB 7200 MHz"],
    dependsOn: "motherboard",
  },
  {
    id: "ram2",
    label: "2nd Memory (RAM)",
    icon: MemoryStick,
    options: ["None", "32 GB 6400 MHz", "64 GB 6400 MHz"],
    dependsOn: "motherboard",
  },
  {
    id: "gpu",
    label: "Video Card (GPU)",
    icon: Gpu,
    options: ["Apple M4-GPU", "NVIDIA RTX 4090", "AMD Radeon 7900 XTX"],
  },
  {
    id: "gpu2",
    label: "2nd Video Card (GPU)",
    icon: Gpu,
    options: ["None", "NVIDIA RTX 4090", "AMD Radeon 7900 XTX"],
  },
]

export default function MainComponentsSelector() {
  const [selections, setSelections] = useState<Record<string, string>>({})

  const updateSelection = (id: string, value: string) => setSelections((prev) => ({ ...prev, [id]: value }))

  return (
    <div className="space-y-8">
      {componentData.map(({ id, label, icon: Icon, options, dependsOn }) => {
        const disabled = dependsOn && !selections[dependsOn] && dependsOn !== id

        return (
          <div key={id} className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2 w-56">
              <Icon className="h-5 w-5 text-gray-500 shrink-0" />
              <span className="font-medium">{label}</span>
            </div>

            <div className="flex-1">
              <Select disabled={disabled} onValueChange={(val) => updateSelection(id, val)}>
                <SelectTrigger
                  className="w-full h-10 rounded-md border border-gray-200 bg-gray-50 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-black/10"
                  aria-label={label}
                >
                  <SelectValue placeholder={`Select ${label}`} />
                </SelectTrigger>
                <SelectContent>
                  {options.map((opt) => (
                    <SelectItem key={opt} value={opt}>
                      {opt}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {disabled && (
                <p className="mt-1 text-sm text-gray-500">Please select a motherboard before selecting memory.</p>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
