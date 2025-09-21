export class RateLimiter {
  private lastRequestTime = 0
  private cooldownSeconds: number
  private callbacks: Set<(timeLeft: number) => void> = new Set()

  constructor(cooldownSeconds = 6) {
    this.cooldownSeconds = cooldownSeconds
  }

  canMakeRequest(): boolean {
    const now = Date.now()
    const timeSinceLastRequest = (now - this.lastRequestTime) / 1000
    return timeSinceLastRequest >= this.cooldownSeconds
  }

  getTimeUntilNextRequest(): number {
    const now = Date.now()
    const timeSinceLastRequest = (now - this.lastRequestTime) / 1000
    const timeLeft = Math.max(0, this.cooldownSeconds - timeSinceLastRequest)
    return Math.ceil(timeLeft)
  }

  recordRequest(): void {
    this.lastRequestTime = Date.now()
    this.startCountdown()
  }

  onTimeUpdate(callback: (timeLeft: number) => void): () => void {
    this.callbacks.add(callback)
    return () => this.callbacks.delete(callback)
  }

  private startCountdown(): void {
    const updateInterval = setInterval(() => {
      const timeLeft = this.getTimeUntilNextRequest()

      this.callbacks.forEach((callback) => callback(timeLeft))

      if (timeLeft <= 0) {
        clearInterval(updateInterval)
      }
    }, 1000)
  }
}

// Global rate limiter instance
export const rateLimiter = new RateLimiter(6)
