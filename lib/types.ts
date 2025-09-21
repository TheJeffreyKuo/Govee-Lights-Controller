import type React from "react"
export interface GoveeState {
  isOn: boolean
  brightness: number
  color: ColorRGB
  colorTemperature: number
  isOnline: boolean
}

export interface ColorRGB {
  readonly r: number
  readonly g: number
  readonly b: number
}

export interface ControlProps {
  disabled?: boolean
  loading?: boolean
  canMakeRequest?: boolean
  isOnline?: boolean
  isOn?: boolean
}

export interface SliderControlProps extends ControlProps {
  value: number
  onValueChange: (value: number) => void
  onApply: () => void
  min: number
  max: number
  step?: number
  label: string
  suffix?: string
  inputId: string
}

export interface ColorPickerProps extends ControlProps {
  color: ColorRGB
  onChange: (r: number, g: number, b: number) => void
}

export interface ControlSectionProps {
  icon: React.ReactNode
  title: string
  subtitle?: string
  children: React.ReactNode
  className?: string
}

export const isColorRGB = (value: any): value is ColorRGB => {
  return (
    typeof value === "object" &&
    value !== null &&
    typeof value.r === "number" &&
    typeof value.g === "number" &&
    typeof value.b === "number" &&
    value.r >= 0 &&
    value.r <= 255 &&
    value.g >= 0 &&
    value.g <= 255 &&
    value.b >= 0 &&
    value.b <= 255
  )
}

export const isGoveeState = (value: any): value is GoveeState => {
  return (
    typeof value === "object" &&
    value !== null &&
    typeof value.isOn === "boolean" &&
    typeof value.brightness === "number" &&
    typeof value.colorTemperature === "number" &&
    typeof value.isOnline === "boolean" &&
    isColorRGB(value.color)
  )
}

export const getControlDisabled = (props: ControlProps): boolean => {
  return Boolean(props.loading || !props.canMakeRequest || !props.isOnline || !props.isOn)
}

export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
}

export interface DeviceStateResponse {
  properties: Array<{
    online?: boolean
    powerState?: "on" | "off"
    brightness?: number
    color?: ColorRGB
    colorTemInKelvin?: number
  }>
}

export type ControlAction = "power" | "brightness" | "color" | "temperature"

export interface ControlParams {
  power: { state: "on" | "off" }
  brightness: { value: number }
  color: { r: number; g: number; b: number }
  temperature: { kelvin: number }
}
