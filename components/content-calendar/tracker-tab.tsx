"use client"

import { cn } from "@/lib/utils"
import { Check } from "lucide-react"
import { useCalendarStore, TOTAL_DAYS } from "@/lib/content-calendar-store"
import { StatCard } from "./stat-card"
import { ProgressBar } from "./progress-bar"
import { ContentPill } from "./content-pill"

export function TrackerTab() {
  const { state, toggleCheck, getTrackerStats } = useCalendarStore()
  const stats = getTrackerStats()

  return (
    <div className="animate-in fade-in slide-in-from-bottom-1 duration-200">
      <div className="grid grid-cols-3 gap-3 mb-5 max-sm:grid-cols-2">
        <StatCard label="Videos posted" value={stats.videos} />
        <StatCard label="Carousels posted" value={stats.carousels} />
        <StatCard label="Stories posted" value={stats.stories} />
      </div>

      <ProgressBar
        percentage={Math.round((stats.total / 90) * 100)}
        label={`${stats.total} of 90 pieces of content posted`}
      />

      <div className="space-y-2">
        {Array.from({ length: TOTAL_DAYS }, (_, i) => {
          const day = i + 1
          const topic = state.topics[i] || `Day ${day} topic`
          const vKey = `v${day}`
          const cKey = `c${day}`
          const sKey = `s${day}`

          return (
            <div
              key={day}
              className="bg-card border border-border rounded-lg p-3.5 shadow-sm"
            >
              <div className="flex items-baseline gap-2.5 mb-2.5 pb-2.5 border-b border-border">
                <span className="font-serif text-base text-foreground">
                  Day {day}
                </span>
                <span className="text-xs text-muted-foreground">{topic}</span>
              </div>

              <div className="space-y-1">
                <CheckRow
                  type="video"
                  label="Short video filmed & posted"
                  checked={!!state.checks[vKey]}
                  onToggle={() => toggleCheck(vKey)}
                />
                <CheckRow
                  type="carousel"
                  label="Carousel designed & posted"
                  checked={!!state.checks[cKey]}
                  onToggle={() => toggleCheck(cKey)}
                />
                <CheckRow
                  type="story"
                  label="Story posted with CTA"
                  checked={!!state.checks[sKey]}
                  onToggle={() => toggleCheck(sKey)}
                />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

interface CheckRowProps {
  type: "video" | "carousel" | "story"
  label: string
  checked: boolean
  onToggle: () => void
}

function CheckRow({ type, label, checked, onToggle }: CheckRowProps) {
  return (
    <div className="flex items-center gap-2.5 py-1">
      <button
        onClick={onToggle}
        className={cn(
          "w-5 h-5 min-w-5 border-[1.5px] rounded-[5px] flex items-center justify-center transition-colors cursor-pointer",
          checked
            ? "bg-primary border-primary"
            : "bg-card border-border-strong hover:border-primary"
        )}
      >
        {checked && <Check className="w-3 h-3 text-primary-foreground" />}
      </button>
      <span
        className={cn(
          "text-sm text-muted-foreground flex items-center gap-2",
          checked && "line-through opacity-45"
        )}
      >
        <ContentPill type={type} size="small" />
        {label}
      </span>
    </div>
  )
}
