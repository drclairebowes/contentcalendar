"use client"

import { useCalendarStore } from "@/lib/content-calendar-store"

export function Header() {
  const { getTrackerStats } = useCalendarStore()
  const stats = getTrackerStats()

  return (
    <header className="bg-card border-b border-border sticky top-0 z-50 px-6">
      <div className="max-w-[820px] mx-auto flex items-center justify-between h-[60px]">
        <div className="font-serif text-lg text-foreground tracking-tight">
          content <span className="text-primary">calendar</span>
        </div>
        <div className="text-xs text-muted-foreground">
          {stats.total} / 90 complete
        </div>
      </div>
    </header>
  )
}
