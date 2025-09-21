"use client"

import { useState, useEffect, useCallback } from "react"
import { rateLimiter } from "@/lib/rate-limiter"
import { getConfig } from "@/config"
import type { GoveeState } from "@/lib/types"

export function useGoveeControl() {
  const [state, setState] = useState<GoveeState>({
    isOn: false,
    brightness: 50,
    color: { r: 255, g: 255, b: 255 },
    colorTemperature: 4000,
    isOnline: false,
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [rateLimitTimeLeft, setRateLimitTimeLeft] = useState(0)
  const [initialLoadComplete, setInitialLoadComplete] = useState(false)
  const [controllerEnabled, setControllerEnabled] = useState(getConfig().controller.enabled)

  useEffect(() => {
    const unsubscribe = rateLimiter.onTimeUpdate(setRateLimitTimeLeft)
    return unsubscribe
  }, [])

  useEffect(() => {
    const config = getConfig()
    setControllerEnabled(config.controller.enabled)

    if (!config.controller.enabled) {
      setError("Controller is not enabled. Please enable the controller in configuration.")
    }
  }, [])

  const parseDeviceProperties = useCallback((properties: any[]) => {
    const defaultState = {
      powerState: false,
      brightness: 50,
      color: { r: 255, g: 255, b: 255 },
      colorTemperature: 4000,
      isOnline: false,
    }

    return properties.reduce((acc, prop) => {
      if (prop.hasOwnProperty("online")) acc.isOnline = prop.online
      if (prop.hasOwnProperty("powerState")) acc.powerState = prop.powerState === "on"
      if (prop.hasOwnProperty("brightness")) acc.brightness = prop.brightness
      if (prop.hasOwnProperty("color")) acc.color = prop.color
      if (prop.hasOwnProperty("colorTemInKelvin")) acc.colorTemperature = prop.colorTemInKelvin
      return acc
    }, defaultState)
  }, [])

  const fetchState = useCallback(
    async (isInitialLoad = false) => {
      if (!controllerEnabled) {
        setError("Controller is not enabled. Please enable the controller in configuration.")
        return
      }

      try {
        setLoading(true)
        setError(null)

        const url = isInitialLoad ? "/api/govee/state?initial=true" : "/api/govee/state"
        const response = await fetch(url)
        const data = await response.json()

        if (!data.success) {
          throw new Error(data.error)
        }

        const parsed = parseDeviceProperties(data.data.properties)

        setState({
          isOn: parsed.powerState,
          brightness: parsed.brightness,
          color: parsed.color,
          colorTemperature: parsed.colorTemperature,
          isOnline: parsed.isOnline,
        })

        if (isInitialLoad) {
          setInitialLoadComplete(true)
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch state")
      } finally {
        setLoading(false)
      }
    },
    [parseDeviceProperties, controllerEnabled],
  )

  useEffect(() => {
    if (!initialLoadComplete && controllerEnabled) {
      fetchState(true)
    }
  }, [fetchState, initialLoadComplete, controllerEnabled])

  const controlDevice = useCallback(
    async (action: string, params: any) => {
      if (!controllerEnabled) {
        setError("Controller is not enabled right now. Jeffrey is probably trying to sleep.")
        return
      }

      try {
        setLoading(true)
        setError(null)

        const response = await fetch("/api/govee/control", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action, ...params }),
        })

        const data = await response.json()

        if (!data.success) {
          throw new Error(data.error)
        }

        setState((prev) => {
          switch (action) {
            case "power":
              return { ...prev, isOn: params.state === "on" }
            case "brightness":
              return { ...prev, brightness: params.value }
            case "color":
              return { ...prev, color: { r: params.r, g: params.g, b: params.b } }
            case "temperature":
              return { ...prev, colorTemperature: params.kelvin }
            default:
              return prev
          }
        })
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to control device")
      } finally {
        setLoading(false)
      }
    },
    [controllerEnabled],
  )

  const togglePower = useCallback(() => {
    controlDevice("power", { state: state.isOn ? "off" : "on" })
  }, [state.isOn, controlDevice])

  const setBrightness = useCallback((value: number) => controlDevice("brightness", { value }), [controlDevice])

  const setColor = useCallback(
    (r: number, g: number, b: number) => controlDevice("color", { r, g, b }),
    [controlDevice],
  )

  const setColorTemperature = useCallback((kelvin: number) => controlDevice("temperature", { kelvin }), [controlDevice])

  const clearError = useCallback(() => setError(null), [])

  return {
    state,
    loading,
    error,
    rateLimitTimeLeft,
    initialLoadComplete,
    controllerEnabled,
    fetchState,
    togglePower,
    setBrightness,
    setColor,
    setColorTemperature,
    clearError,
  }
}
