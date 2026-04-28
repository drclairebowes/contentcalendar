"use client"

import { useCalendarStore, TOTAL_DAYS } from "@/lib/content-calendar-store"
import { StatCard } from "./stat-card"
import { ProgressBar } from "./progress-bar"

export function TopicsTab() {
  const { state, setTopic, getTopicsStats } = useCalendarStore()
  const stats = getTopicsStats()

  return (
    <div className="animate-in fade-in slide-in-from-bottom-1 duration-200">
      <div className="grid grid-cols-3 gap-3 mb-5 max-sm:grid-cols-2">
        <StatCard label="Topics added" value={stats.filled} />
        <StatCard label="Remaining" value={stats.remaining} />
        <StatCard label="Ready" value={`${stats.percentage}%`} />
      </div>

      <ProgressBar
        percentage={stats.percentage}
        label={
          stats.filled < TOTAL_DAYS
            ? `${stats.remaining} more topics to go before your calendar is ready`
            : "All 30 topics added — head to the Calendar tab!"
        }
      />

      <div className="bg-accent border border-primary/20 rounded-md p-3 mb-5">
        <div className="text-[11px] font-semibold text-accent-foreground uppercase tracking-wider mb-1.5">
          Topic ideas
        </div>
        <p className="text-sm text-accent-foreground leading-relaxed">
          Think pain points, questions your followers ask, or transformations
          you can teach. Examples: &quot;Why weak glutes cause knee pain&quot; &middot;
          &quot;Go-to glute exercises for knee health&quot; &middot; &quot;5 things I do every
          week for my knees&quot; &middot; &quot;Why most knee stretches don&apos;t work&quot;
        </p>
      </div>

      <div className="flex flex-col gap-1.5">
        {Array.from({ length: TOTAL_DAYS }, (_, i) => (
          <div
            key={i}
            className="flex items-center gap-2.5 bg-card border border-border rounded-md px-3 py-2 transition-colors focus-within:border-primary"
          >
            <span className="text-xs text-muted-foreground min-w-6 font-medium">
              {i + 1}
            </span>
            <input
              type="text"
              placeholder={`Topic or pain point for day ${i + 1}...`}
              value={state.topics[i] || ""}
              onChange={(e) => setTopic(i, e.target.value)}
              className="flex-1 border-none bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
            />
          </div>
        ))}
      </div>
    </div>
  )
}
