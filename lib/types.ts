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

export interface ColorPickerProps extends ControlProps {
  color: ColorRGB
  onChange: (r: number, g: number, b: number) => void
}

export const getControlDisabled = (props: ControlProps): boolean => {
  return Boolean(props.loading || !props.canMakeRequest || !props.isOnline || !props.isOn)
}
