export const DEVICE_LIMITS = {
  BRIGHTNESS: { MIN: 1, MAX: 100 },
  COLOR_TEMPERATURE: { MIN: 2000, MAX: 9000, STEP: 100 },
  RGB: { MIN: 0, MAX: 255 },
} as const

export const COLOR_PRESETS = [
  { name: "Red", r: 255, g: 0, b: 0 },
  { name: "Green", r: 0, g: 255, b: 0 },
  { name: "Blue", r: 0, g: 0, b: 255 },
  { name: "Yellow", r: 255, g: 255, b: 0 },
  { name: "White", r: 255, g: 255, b: 255 },
] as const

export const DEFAULT_STATE = {
  isOn: false,
  brightness: 50,
  color: { r: 255, g: 255, b: 255 },
  colorTemperature: 4000,
  isOnline: false,
} as const
