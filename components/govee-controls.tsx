"use client"
import { useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { ColorPicker } from "./color-picker"
import { RateLimitNotification } from "./rate-limit-notification"
import { ErrorPopup } from "./error-popup"
import { ControlSection } from "@/components/ui/control-section"
import { SliderWithInput } from "@/components/ui/slider-with-input"
import { useGoveeControl } from "@/hooks/use-govee-control"
import { useLocalStateSync } from "@/hooks/use-local-state-sync"
import { getControlDisabled } from "@/lib/types"
import { DEVICE_LIMITS } from "@/lib/constants"
import { Power, Lightbulb, Palette, Thermometer, RefreshCw, Wifi, WifiOff } from "lucide-react"

export function GoveeControls() {
  const {
    state,
    loading,
    error,
    rateLimitTimeLeft,
    controllerEnabled,
    fetchState,
    togglePower,
    setBrightness,
    setColor,
    setColorTemperature,
    clearError,
  } = useGoveeControl()

  const [localBrightness, setLocalBrightness] = useLocalStateSync(state.brightness)
  const [localColorTemperature, setLocalColorTemperature] = useLocalStateSync(state.colorTemperature)

  useEffect(() => {
    fetchState()
  }, [fetchState])

  const canMakeRequest = rateLimitTimeLeft === 0
  const controlProps = {
    loading,
    canMakeRequest,
    isOnline: state.isOnline,
    isOn: state.isOn,
  }
  const isControlDisabled = !controllerEnabled || getControlDisabled(controlProps)

  const handleBrightnessApply = () => {
    if (!isControlDisabled) {
      setBrightness(localBrightness)
    }
  }

  const handleColorTemperatureApply = () => {
    if (!isControlDisabled) {
      setColorTemperature(localColorTemperature)
    }
  }

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-foreground text-balance">Govee Lights Controller</h1>
      </div>

      {/* Rate Limit Notification - only show if controller is enabled */}
      {controllerEnabled && <RateLimitNotification timeLeft={rateLimitTimeLeft} />}

      {/* Error Display */}
      <ErrorPopup error={error} onClose={clearError} />

      {/* Device Status and Power Control - Side by Side */}
      <div className="grid grid-cols-2 gap-4">
        {/* Device Status */}
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {state.isOnline ? (
                <Wifi className="w-4 h-4 text-green-500" />
              ) : (
                <WifiOff className="w-4 h-4 text-red-500" />
              )}
              <div>
                <div className="font-medium text-sm">Status</div>
                <div className="text-xs text-muted-foreground">{state.isOnline ? "Connected" : "Disconnected"}</div>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={fetchState}
              disabled={loading || !canMakeRequest || !controllerEnabled}
            >
              <RefreshCw className={`w-3 h-3 ${loading ? "animate-spin" : ""}`} />
            </Button>
          </div>
        </Card>

        {/* Power Control */}
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className={`p-1.5 rounded-lg ${state.isOn ? "bg-accent/20" : "bg-muted"}`}>
                <Power className={`w-4 h-4 ${state.isOn ? "text-accent" : "text-muted-foreground"}`} />
              </div>
              <div>
                <div className="font-medium text-sm">Power</div>
                <div className="text-xs text-muted-foreground">{state.isOn ? "On" : "Off"}</div>
              </div>
            </div>
            <Switch
              checked={state.isOn}
              onCheckedChange={togglePower}
              disabled={loading || !canMakeRequest || !state.isOnline || !controllerEnabled}
            />
          </div>
        </Card>
      </div>

      {/* Controls Section */}
      <div className="space-y-4">
        {/* Brightness Control */}
        <ControlSection
          icon={<Lightbulb className="w-5 h-5 text-muted-foreground" />}
          title="Brightness"
          subtitle={`${localBrightness}%`}
        >
          <SliderWithInput
            value={localBrightness}
            onValueChange={setLocalBrightness}
            onApply={handleBrightnessApply}
            min={DEVICE_LIMITS.BRIGHTNESS.MIN}
            max={DEVICE_LIMITS.BRIGHTNESS.MAX}
            disabled={isControlDisabled}
            label="Value"
            suffix="%"
            inputId="brightness-input"
          />
        </ControlSection>

        {/* Color Control */}
        <div className="space-y-2">
          <div className="flex items-center gap-3 px-2">
            <div className="p-2 rounded-lg bg-muted">
              <Palette className="w-5 h-5 text-muted-foreground" />
            </div>
            <div className="font-medium">Color</div>
          </div>
          <ColorPicker color={state.color} onChange={setColor} disabled={isControlDisabled} />
        </div>

        {/* Color Temperature Control */}
        <ControlSection
          icon={<Thermometer className="w-5 h-5 text-muted-foreground" />}
          title="Color Temperature"
          subtitle={`${localColorTemperature}K`}
        >
          <SliderWithInput
            value={localColorTemperature}
            onValueChange={setLocalColorTemperature}
            onApply={handleColorTemperatureApply}
            min={DEVICE_LIMITS.COLOR_TEMPERATURE.MIN}
            max={DEVICE_LIMITS.COLOR_TEMPERATURE.MAX}
            step={DEVICE_LIMITS.COLOR_TEMPERATURE.STEP}
            disabled={isControlDisabled}
            label="Value"
            suffix="K"
            inputId="color-temp-input"
          />
        </ControlSection>
      </div>
    </div>
  )
}
