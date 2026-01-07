import { neon } from "@neondatabase/serverless"
import type { NextRequest } from "next/server"

const sql = neon(process.env.DATABASE_URL!)

// Reference performance values (baseline for 100%)
const REFERENCE_PROCESSOR_SCORE = 30000 // High-end processor benchmark
const REFERENCE_GPU_SCORE = 25000 // High-end GPU benchmark

// Comprehensive processor benchmarks database
const PROCESSOR_BENCHMARKS: Record<string, number> = {
  // Intel Core i9 (13th-15th gen)
  "i9-14900KS": 28500,
  "i9-14900K": 27800,
  "i9-13900KS": 27200,
  "i9-13900K": 26500,
  "i9-14900": 25800,
  "i9-13900": 25200,
  "i9-12900K": 24500,
  "i9-12900": 23800,

  // Intel Core i7 (12th-15th gen)
  "i7-14700K": 24000,
  "i7-13700K": 23300,
  "i7-14700": 22600,
  "i7-13700": 22000,
  "i7-12700K": 21200,
  "i7-12700": 20500,
  "i7-13620H": 19800,
  "i7-12650H": 19000,

  // Intel Core i5 (12th-15th gen)
  "i5-14600K": 20500,
  "i5-13600K": 19800,
  "i5-14600": 19000,
  "i5-13600": 18300,
  "i5-14500": 17600,
  "i5-13500": 17000,
  "i5-14400": 16200,
  "i5-13400": 15500,
  "i5-12600K": 18800,
  "i5-12600": 18100,
  "i5-12400": 15200,

  // Intel Core i3 (12th-14th gen)
  "i3-14100": 12800,
  "i3-13100": 12500,
  "i3-12100": 12000,
  "i3-13100F": 12400,
  "i3-12100F": 11800,

  // AMD Ryzen 9 (7000-9000 series)
  "Ryzen 9 9950X": 29000,
  "Ryzen 9 9900X": 28200,
  "Ryzen 9 7950X3D": 27500,
  "Ryzen 9 7950X": 27000,
  "Ryzen 9 7900X3D": 26200,
  "Ryzen 9 7900X": 25500,
  "Ryzen 9 7900": 24800,
  "Ryzen 9 5950X": 24000,
  "Ryzen 9 5900X": 23200,

  // AMD Ryzen 7 (5000-9000 series)
  "Ryzen 7 9700X": 23500,
  "Ryzen 7 7800X3D": 23000,
  "Ryzen 7 7700X": 21800,
  "Ryzen 7 7700": 21000,
  "Ryzen 7 7735HS": 20200,
  "Ryzen 7 7730U": 16500,
  "Ryzen 7 5800X3D": 21500,
  "Ryzen 7 5800X": 19800,
  "Ryzen 7 5700X": 19000,
  "Ryzen 7 5700": 18200,

  // AMD Ryzen 5 (5000-9000 series)
  "Ryzen 5 9600X": 19500,
  "Ryzen 5 7600X": 18800,
  "Ryzen 5 7600": 18000,
  "Ryzen 5 7500F": 17200,
  "Ryzen 5 5600X": 16500,
  "Ryzen 5 5600": 15800,
  "Ryzen 5 5600G": 15500,
  "Ryzen 5 5500": 14500,

  // AMD Ryzen 3
  "Ryzen 3 4100": 10500,
  "Ryzen 3 3300X": 11000,
  "Ryzen 3 3100": 10200,
}

// Comprehensive GPU benchmarks database
const GPU_BENCHMARKS: Record<string, number> = {
  // NVIDIA RTX 50 series
  "RTX 5090": 32000,
  "RTX 5080": 27000,
  "RTX 5070 Ti": 23500,
  "RTX 5070": 21000,
  "RTX 5060 Ti": 17500,
  "RTX 5060": 15000,

  // NVIDIA RTX 40 series
  "RTX 4090": 28000,
  "RTX 4080 Super": 24500,
  "RTX 4080": 23500,
  "RTX 4070 Ti Super": 21500,
  "RTX 4070 Ti": 20000,
  "RTX 4070 Super": 19000,
  "RTX 4070": 17500,
  "RTX 4060 Ti": 14500,
  "RTX 4060": 12500,
  "RTX 4050": 10000,

  // NVIDIA RTX 30 series
  "RTX 3090 Ti": 22000,
  "RTX 3090": 21000,
  "RTX 3080 Ti": 19500,
  "RTX 3080": 18500,
  "RTX 3070 Ti": 16500,
  "RTX 3070": 15500,
  "RTX 3060 Ti": 13500,
  "RTX 3060": 11500,
  "RTX 3050": 9000,

  // NVIDIA GTX 16 series
  "GTX 1660 Ti": 9500,
  "GTX 1660 Super": 9000,
  "GTX 1660": 8500,
  "GTX 1650": 6500,

  // AMD Radeon RX 7000 series
  "RX 7900 XTX": 24000,
  "RX 7900 XT": 21500,
  "RX 7900 GRE": 19500,
  "RX 7800 XT": 18500,
  "RX 7700 XT": 16000,
  "RX 7600 XT": 13000,
  "RX 7600": 11500,

  // AMD Radeon RX 6000 series
  "RX 6950 XT": 20000,
  "RX 6900 XT": 19000,
  "RX 6800 XT": 17500,
  "RX 6800": 16000,
  "RX 6750 XT": 15000,
  "RX 6700 XT": 14000,
  "RX 6700": 12500,
  "RX 6650 XT": 11500,
  "RX 6600 XT": 10500,
  "RX 6600": 9500,
  "RX 6500 XT": 6000,

  // Integrated Graphics
  "Intel Iris Xe": 4500,
  "Intel UHD 770": 3800,
  "Intel UHD 730": 3200,
  "AMD Radeon 780M": 6500,
  "AMD Radeon 680M": 5800,
  "Radeon RX Vega 8": 4000,
  "Radeon RX Vega 7": 3500,
  "Radeon Graphics": 3000,
}

function findBenchmarkScore(modelName: string, benchmarks: Record<string, number>): number | null {
  if (!modelName) return null

  // Normalize input
  const normalized = modelName
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim()
    .replace(/geforce|nvidia|amd|radeon/gi, "")
    .replace(/\s+/g, " ")
    .trim()

  // Strategy 1: Exact match after normalization
  for (const [key, value] of Object.entries(benchmarks)) {
    const normalizedKey = key.toLowerCase().replace(/\s+/g, " ").trim()
    if (normalizedKey === normalized) {
      return value
    }
  }

  // Strategy 2: Check if input contains the benchmark key
  for (const [key, value] of Object.entries(benchmarks)) {
    const normalizedKey = key.toLowerCase().replace(/\s+/g, "").trim()
    const normalizedInput = normalized.replace(/\s+/g, "").trim()
    if (normalizedInput.includes(normalizedKey)) {
      return value
    }
  }

  // Strategy 3: Check if benchmark key is contained in input
  for (const [key, value] of Object.entries(benchmarks)) {
    const keyParts = key.toLowerCase().split(/\s+/)
    let allPartsFound = true
    for (const part of keyParts) {
      if (!normalized.includes(part)) {
        allPartsFound = false
        break
      }
    }
    if (allPartsFound) {
      return value
    }
  }

  // Strategy 4: Extract model number and match (e.g., "7700" from "Ryzen 7 7700")
  const modelNumberMatch = modelName.match(/(\d{4,5}[A-Z]*)/i)
  if (modelNumberMatch) {
    const modelNumber = modelNumberMatch[1].toLowerCase()
    for (const [key, value] of Object.entries(benchmarks)) {
      if (key.toLowerCase().includes(modelNumber)) {
        return value
      }
    }
  }

  return null
}

export async function POST(request: NextRequest) {
  try {
    const { productId } = await request.json()

    if (!productId) {
      return Response.json({ error: "Product ID is required" }, { status: 400 })
    }

    // Fetch product parameters
    const parameters = await sql`
      SELECT
        part.name as parameter_name,
        pot.value as option_value
      FROM product_parameters_link ppl
      INNER JOIN parameters par ON ppl.parameter_id = par.id
      INNER JOIN parameter_translations part ON par.id = part.parameter_id AND part.language_code = 'bg'
      INNER JOIN parameter_options po ON ppl.option_id = po.id
      INNER JOIN parameter_option_translations pot ON po.id = pot.option_id AND pot.language_code = 'bg'
      WHERE ppl.product_id = ${productId}
    `

    // Find processor and GPU models
    let processorModel = null
    let gpuModel = null

    for (const param of parameters) {
      const paramName = param.parameter_name.toLowerCase()

      if (paramName.includes("модел процесор") || paramName.includes("процесор")) {
        processorModel = param.option_value
      }

      if (paramName.includes("модел видео карта") || paramName.includes("видео карта")) {
        gpuModel = param.option_value
      }
    }

    // If no processor or GPU found, return null indices
    if (!processorModel && !gpuModel) {
      return Response.json({
        hasIndices: false,
        processorModel: null,
        gpuModel: null,
        indices: null,
      })
    }

    // Calculate indices
    let processorIndex = 0
    let gpuIndex = 0

    if (processorModel) {
      const processorScore = findBenchmarkScore(processorModel, PROCESSOR_BENCHMARKS)
      if (processorScore) {
        processorIndex = Math.round((processorScore / REFERENCE_PROCESSOR_SCORE) * 100)
      }
    }

    if (gpuModel) {
      const gpuScore = findBenchmarkScore(gpuModel, GPU_BENCHMARKS)
      if (gpuScore) {
        gpuIndex = Math.round((gpuScore / REFERENCE_GPU_SCORE) * 100)
      }
    }

    let overallPerformance = 0
    if (processorIndex && gpuIndex) {
      // Both CPU and GPU: weighted average (50% CPU, 50% GPU)
      overallPerformance = Math.round(processorIndex * 0.5 + gpuIndex * 0.5)
    } else if (processorIndex) {
      // Only CPU: use CPU score
      overallPerformance = processorIndex
    } else if (gpuIndex) {
      // Only GPU: use GPU score
      overallPerformance = gpuIndex
    }

    return Response.json({
      hasIndices: true,
      processorModel,
      gpuModel,
      indices: {
        производителност: overallPerformance,
        процесор: processorIndex,
        "видео карта": gpuIndex,
      },
    })
  } catch (error) {
    console.error("Error calculating performance indices:", error)
    return Response.json(
      {
        error: "Failed to calculate performance indices",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 },
    )
  }
}
