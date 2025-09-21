import { getConfig } from "../config"
import { rateLimiter } from "./rate-limiter"

export interface GoveeDevice {
  device: string
  model: string
  deviceName: string
  controllable: boolean
  retrievable: boolean
  supportCmds: string[]
  properties: {
    colorTem?: { range: { min: number; max: number } }
    brightness?: { range: { min: number; max: number } }
    color?: {
      range: { r: { min: number; max: number }; g: { min: number; max: number }; b: { min: number; max: number } }
    }
  }
}

export interface GoveeState {
  device: string
  model: string
  properties: Array<{
    online: boolean
    powerState: "on" | "off"
    brightness: number
    color: { r: number; g: number; b: number }
    colorTemInKelvin: number
  }>
}

export interface LightControlParams {
  power?: "on" | "off"
  brightness?: number
  color?: { r: number; g: number; b: number }
  colorTemInKelvin?: number
}

class GoveeAPI {
  private config = getConfig()
  private baseURL = "https://developer-api.govee.com"

  private async makeRequest(endpoint: string, options: RequestInit = {}, bypassRateLimit = false) {
    if (!bypassRateLimit && !rateLimiter.canMakeRequest()) {
      throw new Error(`Rate limit exceeded. Wait ${rateLimiter.getTimeUntilNextRequest()} seconds.`)
    }

    const response = await fetch(`${this.baseURL}${endpoint}`, {
      ...options,
      headers: {
        "Govee-API-Key": this.config.govee.api_key,
        "Content-Type": "application/json",
        ...options.headers,
      },
    })

    if (!bypassRateLimit) {
      rateLimiter.recordRequest()
    }

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      throw new Error(`Govee API error: ${response.status} - ${errorData.message || response.statusText}`)
    }

    return response.json()
  }

  async getDevices(): Promise<GoveeDevice[]> {
    const data = await this.makeRequest("/v1/devices")
    return data.data?.devices || []
  }

  async getDeviceState(bypassRateLimit = false): Promise<GoveeState> {
    const encodedDevice = encodeURIComponent(this.config.govee.device)
    const encodedModel = encodeURIComponent(this.config.govee.model)

    const endpoint = `/v1/devices/state?device=${encodedDevice}&model=${encodedModel}`

    const data = await this.makeRequest(endpoint, {}, bypassRateLimit)
    return data.data
  }

  async controlDevice(params: LightControlParams): Promise<void> {
    if (params.power !== undefined) {
      await this.makeRequest("/v1/devices/control", {
        method: "PUT",
        body: JSON.stringify({
          model: this.config.govee.model,
          cmd: { name: "turn", value: params.power },
          device: this.config.govee.device,
        }),
      })
    }

    if (params.brightness !== undefined) {
      await this.makeRequest("/v1/devices/control", {
        method: "PUT",
        body: JSON.stringify({
          model: this.config.govee.model,
          cmd: { name: "brightness", value: Math.round(Math.max(0, Math.min(100, params.brightness))) },
          device: this.config.govee.device,
        }),
      })
    }

    if (params.color !== undefined) {
      await this.makeRequest("/v1/devices/control", {
        method: "PUT",
        body: JSON.stringify({
          model: this.config.govee.model,
          cmd: {
            name: "color",
            value: {
              r: Math.round(Math.max(0, Math.min(255, params.color.r))),
              g: Math.round(Math.max(0, Math.min(255, params.color.g))),
              b: Math.round(Math.max(0, Math.min(255, params.color.b))),
            },
          },
          device: this.config.govee.device,
        }),
      })
    }

    if (params.colorTemInKelvin !== undefined) {
      await this.makeRequest("/v1/devices/control", {
        method: "PUT",
        body: JSON.stringify({
          model: this.config.govee.model,
          cmd: { name: "colorTem", value: Math.round(Math.max(2000, Math.min(9000, params.colorTemInKelvin))) },
          device: this.config.govee.device,
        }),
      })
    }
  }

  async turnOn(): Promise<void> {
    await this.controlDevice({ power: "on" })
  }

  async turnOff(): Promise<void> {
    await this.controlDevice({ power: "off" })
  }

  async setBrightness(brightness: number): Promise<void> {
    await this.controlDevice({ brightness })
  }

  async setColor(r: number, g: number, b: number): Promise<void> {
    await this.controlDevice({ color: { r, g, b } })
  }

  async setColorTemperature(kelvin: number): Promise<void> {
    await this.controlDevice({ colorTemInKelvin: kelvin })
  }
}

export const goveeAPI = new GoveeAPI()
