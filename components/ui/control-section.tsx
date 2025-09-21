import type React from "react"
import { Card } from "@/components/ui/card"

interface ControlSectionProps {
  icon: React.ReactNode
  title: string
  subtitle?: string
  children: React.ReactNode
  className?: string
}

export function ControlSection({ icon, title, subtitle, children, className = "" }: ControlSectionProps) {
  return (
    <Card className={`p-6 ${className}`}>
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-muted">{icon}</div>
          <div>
            <div className="font-medium">{title}</div>
            {subtitle && <div className="text-sm text-muted-foreground">{subtitle}</div>}
          </div>
        </div>
        {children}
      </div>
    </Card>
  )
}
