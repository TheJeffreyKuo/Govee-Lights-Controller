import { type NextRequest, NextResponse } from "next/server"
import { goveeAPI } from "@/lib/govee-api"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { action, ...params } = body

    switch (action) {
      case "power":
        if (params.state === "on") {
          await goveeAPI.turnOn()
        } else {
          await goveeAPI.turnOff()
        }
        break
      case "brightness":
        await goveeAPI.setBrightness(params.value)
        break
      case "color":
        await goveeAPI.setColor(params.r, params.g, params.b)
        break
      case "temperature":
        await goveeAPI.setColorTemperature(params.kelvin)
        break
      default:
        return NextResponse.json({ success: false, error: "Invalid action" }, { status: 400 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Failed to control device:", error)
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 },
    )
  }
}
