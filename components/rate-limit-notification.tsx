"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Clock, AlertCircle } from "lucide-react"

interface RateLimitNotificationProps {
  timeLeft: number
  totalCooldown?: number
}

export function RateLimitNotification({ timeLeft, totalCooldown = 6 }: RateLimitNotificationProps) {
  const [progress, setProgress] = useState(0)
  const [localTimeLeft, setLocalTimeLeft] = useState(timeLeft)

  useEffect(() => {
    setLocalTimeLeft(timeLeft)
  }, [timeLeft])

  useEffect(() => {
    if (localTimeLeft > 0) {
      const progressValue = ((totalCooldown - localTimeLeft) / totalCooldown) * 100
      setProgress(progressValue)
    } else {
      setProgress(100)
    }
  }, [localTimeLeft, totalCooldown])

  useEffect(() => {
    if (localTimeLeft <= 0) return

    const interval = setInterval(() => {
      setLocalTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => {
      clearInterval(interval)
    }
  }, [timeLeft])

  if (localTimeLeft <= 0) return null

  return (
    <Card className="p-4 bg-accent/10 border-accent animate-in slide-in-from-top-2 duration-300">
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-accent" />
          <span className="text-sm font-medium text-accent">Rate Limit Active</span>
        </div>

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span>Next request available in:</span>
          </div>
          <div className="font-mono font-bold text-accent">{localTimeLeft}s</div>
        </div>

        <div className="space-y-1">
          <Progress value={progress} className="h-2" />
          <div className="text-xs text-muted-foreground text-center">
            Controls will be enabled automatically when cooldown expires
          </div>
        </div>
      </div>
    </Card>
  )
}
