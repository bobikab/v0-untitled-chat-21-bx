import { NextResponse } from "next/server"
import { getAllICloudText } from "@/lib/icloud-text"

export async function GET() {
  try {
    const icloudText = await getAllICloudText()
    return NextResponse.json(icloudText)
  } catch (error) {
    console.error("[v0] Error fetching iCloud text:", error)
    return NextResponse.json({ error: "Failed to fetch iCloud text" }, { status: 500 })
  }
}
