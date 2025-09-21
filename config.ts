export interface GoveeConfig {
  device: string
  api_key: string
  model: string
}

export interface RateLimitConfig {
  requests_per_minute: number
  cooldown_seconds: number
}

export interface ControllerConfig {
  enabled: boolean
}

export interface AppConfig {
  govee: GoveeConfig
  controller: ControllerConfig
  rate_limit: RateLimitConfig
  app: {
    name: string
    version: string
  }
}

export const config: AppConfig = {
  govee: {
    device: process.env.GOVEE_DEVICE_1 || "",
    api_key: process.env.GOVEE_API_KEY || "",
    model: process.env.GOVEE_MODEL_1 || "",
  },
  controller: {
    enabled: true,
  },
  rate_limit: {
    requests_per_minute: 10,
    cooldown_seconds: 5,
  },
  app: {
    name: "Govee Light Controller",
    version: "1.0.0",
  },
}

export function getConfig(): AppConfig {
  return config
}
