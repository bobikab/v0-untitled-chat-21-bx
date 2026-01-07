import { NextResponse } from "next/server"

export async function GET() {
  try {
    const response = await fetch("https://api.frankfurter.app/latest?from=USD&to=BGN")

    if (!response.ok) {
      const errorData = await response.json()
      console.error("Error fetching exchange rate:", errorData)
      return NextResponse.json({ error: "Failed to fetch exchange rate" }, { status: response.status })
    }

    const data = await response.json()
    const usdToBgnRate = data.rates.BGN

    if (typeof usdToBgnRate !== "number") {
      throw new Error("Invalid exchange rate data received")
    }

    return NextResponse.json({ usdToBgnRate })
  } catch (error) {
    console.error("Server error fetching exchange rate:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
