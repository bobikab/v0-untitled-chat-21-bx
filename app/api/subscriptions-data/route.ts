import { NextResponse } from "next/server"
import { getAllSubscriptionsData } from "@/lib/subscriptions-data"

export async function GET() {
  try {
    const data = await getAllSubscriptionsData()
    return NextResponse.json(data)
  } catch (error) {
    console.error("[v0] Error fetching subscriptions data:", error)
    return NextResponse.json({ error: "Failed to fetch subscriptions data" }, { status: 500 })
  }
}
