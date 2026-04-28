"use client"

import { cn } from "@/lib/utils"

interface TabsProps {
  activeTab: "topics" | "calendar" | "tracker"
  onTabChange: (tab: "topics" | "calendar" | "tracker") => void
}

const tabs = [
  { id: "topics" as const, label: "Topics", number: 1 },
  { id: "calendar" as const, label: "Calendar", number: 2 },
  { id: "tracker" as const, label: "Tracker", number: 3 },
]

export function Tabs({ activeTab, onTabChange }: TabsProps) {
  return (
    <div className="flex gap-1 bg-secondary p-1 rounded-lg mb-7">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={cn(
            "flex-1 text-center py-2.5 px-2 rounded-md text-sm font-medium cursor-pointer transition-all duration-150",
            "text-muted-foreground hover:text-foreground",
            activeTab === tab.id &&
              "bg-card text-foreground shadow-sm"
          )}
        >
          <span className="mr-1 opacity-60">{tab.number}.</span>
          {tab.label}
        </button>
      ))}
    </div>
  )
}
