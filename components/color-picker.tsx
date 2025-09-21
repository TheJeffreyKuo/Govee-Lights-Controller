"use client"

import type React from "react"
import { Card } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"
import type { ColorPickerProps, ColorRGB } from "@/lib/types"
import { COLOR_PRESETS, DEVICE_LIMITS } from "@/lib/constants"
import { formatColorRgb, clampValue, parseNumberInput } from "@/lib/utils"

export function ColorPicker({ color, onChange, disabled }: ColorPickerProps) {
  const [localColor, setLocalColor] = useState<ColorRGB>(color)
  const [rgbInputs, setRgbInputs] = useState({
    r: color.r.toString(),
    g: color.g.toString(),
    b: color.b.toString(),
  })

  useEffect(() => {
    setLocalColor(color)
    setRgbInputs({
      r: color.r.toString(),
      g: color.g.toString(),
      b: color.b.toString(),
    })
  }, [color])

  const createSliderHandler =
    (channel: keyof ColorRGB) =>
    ([value]: number[]) => {
      if (disabled) return
      const newColor = { ...localColor, [channel]: value }
      setLocalColor(newColor)
      setRgbInputs((prev) => ({ ...prev, [channel]: value.toString() }))
    }

  const handlePresetClick = (preset: ColorRGB) => {
    if (disabled) return
    onChange(preset.r, preset.g, preset.b)
  }

  const handleRgbInputChange = (channel: keyof ColorRGB, value: string) => {
    if (disabled) return
    setRgbInputs((prev) => ({ ...prev, [channel]: value }))

    const numValue = clampValue(parseNumberInput(value), DEVICE_LIMITS.RGB.MIN, DEVICE_LIMITS.RGB.MAX)
    setLocalColor((prev) => ({ ...prev, [channel]: numValue }))
  }

  const handleApplyRgbInputs = () => {
    if (disabled) return

    const r = clampValue(parseNumberInput(rgbInputs.r), DEVICE_LIMITS.RGB.MIN, DEVICE_LIMITS.RGB.MAX)
    const g = clampValue(parseNumberInput(rgbInputs.g), DEVICE_LIMITS.RGB.MIN, DEVICE_LIMITS.RGB.MAX)
    const b = clampValue(parseNumberInput(rgbInputs.b), DEVICE_LIMITS.RGB.MIN, DEVICE_LIMITS.RGB.MAX)

    setRgbInputs({ r: r.toString(), g: g.toString(), b: b.toString() })
    setLocalColor({ r, g, b })
    onChange(r, g, b)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleApplyRgbInputs()
    }
  }

  const handleRedChange = createSliderHandler("r")
  const handleGreenChange = createSliderHandler("g")
  const handleBlueChange = createSliderHandler("b")

  return (
    <Card className="p-6">
      <div className="space-y-4">
        <div
          className="w-full h-12 rounded-md border border-border"
          style={{ backgroundColor: formatColorRgb(localColor) }}
        />

        <div className="text-sm font-medium">RGB Values</div>
        <div className="space-y-4">
          {(["r", "g", "b"] as const).map((channel) => (
            <div key={channel}>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium">{channel.toUpperCase()}</label>
                <span className="text-sm text-muted-foreground">{localColor[channel]}</span>
              </div>
              <Slider
                value={[localColor[channel]]}
                onValueChange={createSliderHandler(channel)}
                max={DEVICE_LIMITS.RGB.MAX}
                min={DEVICE_LIMITS.RGB.MIN}
                step={1}
                disabled={disabled}
                className="w-full"
              />
            </div>
          ))}
        </div>

        <div>
          <div className="flex gap-2 items-end">
            {(["r", "g", "b"] as const).map((channel) => (
              <div key={channel} className="flex-1">
                <label className="text-xs text-muted-foreground">{channel.toUpperCase()}</label>
                <Input
                  type="number"
                  min={DEVICE_LIMITS.RGB.MIN}
                  max={DEVICE_LIMITS.RGB.MAX}
                  value={rgbInputs[channel]}
                  onChange={(e) => handleRgbInputChange(channel, e.target.value)}
                  onKeyPress={handleKeyPress}
                  disabled={disabled}
                  className="text-center"
                  placeholder="0-255"
                />
              </div>
            ))}
            <Button onClick={handleApplyRgbInputs} disabled={disabled} size="sm" className="px-4">
              Apply
            </Button>
          </div>
        </div>

        <div>
          <div className="text-sm font-medium mb-2">Presets</div>
          <div className="grid grid-cols-5 gap-2">
            {COLOR_PRESETS.map((preset) => (
              <button
                key={preset.name}
                onClick={() => handlePresetClick(preset)}
                disabled={disabled}
                className="w-full h-8 rounded-md border border-border hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                style={{ backgroundColor: formatColorRgb(preset) }}
                title={preset.name}
              />
            ))}
          </div>
        </div>
      </div>
    </Card>
  )
}
