import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
import type { ColorRGB } from "./types"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const clampValue = (value: number, min: number, max: number): number => {
  return Math.max(min, Math.min(max, value))
}

export const parseNumberInput = (value: string, fallback = 0): number => {
  const parsed = Number.parseInt(value)
  return Number.isNaN(parsed) ? fallback : parsed
}

export const formatColorRgb = (color: ColorRGB): string => {
  return `rgb(${color.r}, ${color.g}, ${color.b})`
}

