"use client"

import { useState } from "react"
import { Header } from "@/components/content-calendar/header"
import { Tabs } from "@/components/content-calendar/tabs"
import { TopicsTab } from "@/components/content-calendar/topics-tab"
import { CalendarTab } from "@/components/content-calendar/calendar-tab"
import { TrackerTab } from "@/components/content-calendar/tracker-tab"

export default function ContentCalendarPage() {
  const [activeTab, setActiveTab] = useState<"topics" | "calendar" | "tracker">(
    "topics"
  )

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-[820px] mx-auto px-6 py-8 pb-20 max-sm:px-4 max-sm:py-5">
        <Tabs activeTab={activeTab} onTabChange={setActiveTab} />

        {activeTab === "topics" && <TopicsTab />}
        {activeTab === "calendar" && <CalendarTab />}
        {activeTab === "tracker" && <TrackerTab />}
      </main>
    </div>
  )
}
