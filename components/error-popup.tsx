"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { X, AlertCircle } from "lucide-react"

interface ErrorPopupProps {
  error: string | null
  onClose: () => void
}

export function ErrorPopup({ error, onClose }: ErrorPopupProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (error) {
      setIsVisible(true)
    } else {
      setIsVisible(false)
    }
  }, [error])

  if (!isVisible || !error) return null

  const handleClose = () => {
    setIsVisible(false)
    setTimeout(onClose, 300) // Wait for animation to complete
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 pointer-events-none">
      <Card
        className={`
        max-w-md w-full p-4 bg-red-500 border-red-600 shadow-lg pointer-events-auto text-white
        ${isVisible ? "animate-in slide-in-from-top-4 duration-300" : "animate-out slide-out-to-top-4 duration-300"}
      `}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 flex-1">
            <AlertCircle className="w-5 h-5 text-white mt-0.5 flex-shrink-0" />
            <div className="space-y-1">
              <div className="font-medium text-white">Error</div>
              <div className="text-sm text-white/90">{error}</div>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={handleClose} className="h-8 w-8 p-0 text-white hover:bg-white/20">
            <X className="w-4 h-4" />
          </Button>
        </div>
      </Card>
    </div>
  )
}
