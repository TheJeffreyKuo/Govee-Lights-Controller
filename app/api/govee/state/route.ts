import { NextResponse } from "next/server"
import { goveeAPI } from "@/lib/govee-api"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const isInitialLoad = searchParams.get("initial") === "true"

    const state = await goveeAPI.getDeviceState(isInitialLoad)
    return NextResponse.json({ success: true, data: state })
  } catch (error) {
    console.error("Failed to get device state:", error)
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 },
    )
  }
}
