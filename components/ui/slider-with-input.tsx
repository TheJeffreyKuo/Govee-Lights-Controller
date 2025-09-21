"use client"

import type React from "react"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"

interface SliderWithInputProps {
  value: number
  onValueChange: (value: number) => void
  onApply: () => void
  min: number
  max: number
  step?: number
  disabled?: boolean
  label: string
  suffix?: string
  inputId: string
}

export function SliderWithInput({
  value,
  onValueChange,
  onApply,
  min,
  max,
  step = 1,
  disabled,
  label,
  suffix = "",
  inputId,
}: SliderWithInputProps) {
  const handleSliderChange = ([newValue]: [number]) => {
    onValueChange(newValue)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const numValue = Number.parseInt(e.target.value) || 0
    const clampedValue = Math.max(min, Math.min(max, numValue))
    onValueChange(clampedValue)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      onApply()
    }
  }

  return (
    <>
      <Slider
        value={[value]}
        onValueChange={handleSliderChange}
        max={max}
        min={min}
        step={step}
        disabled={disabled}
        className="w-full"
      />
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-2 flex-1">
          <label htmlFor={inputId} className="text-sm font-medium min-w-0">
            {label}:
          </label>
          <input
            id={inputId}
            type="number"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={handleInputChange}
            onKeyPress={handleKeyPress}
            disabled={disabled}
            className="flex-1 px-2 py-1 text-sm border border-input rounded-md bg-background text-foreground disabled:opacity-50 disabled:cursor-not-allowed"
          />
        </div>
        <Button onClick={onApply} disabled={disabled} size="sm">
          Apply
        </Button>
      </div>
    </>
  )
}
