"use client"

import { useState, useEffect } from "react"

export function useLocalStateSync<T>(externalValue: T): [T, (value: T) => void] {
  const [localValue, setLocalValue] = useState<T>(externalValue)

  useEffect(() => {
    setLocalValue(externalValue)
  }, [externalValue])

  return [localValue, setLocalValue]
}
