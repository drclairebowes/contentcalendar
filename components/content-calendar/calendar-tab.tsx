"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { useCalendarStore, TOTAL_DAYS } from "@/lib/content-calendar-store"
import {
  ContentCard,
  ScriptArea,
  FreebieInput,
  SlideInputs,
} from "./content-card"

export function CalendarTab() {
  const [currentDay, setCurrentDay] = useState(1)
  const {
    state,
    setScript,
    setSlide,
    addSlide,
    setStory,
    setFreebie,
    getSlides,
    isDayComplete,
  } = useCalendarStore()

  const topic = state.topics[currentDay - 1] || `Day ${currentDay} topic`
  const scriptKey = `sc${currentDay}`
  const slideKey = `sl${currentDay}`
  const storyKey = `st${currentDay}`
  const freebieKey = `fr${currentDay}`

  const scriptVal = state.scripts[scriptKey] || ""
  const freebieVal = state.freebies[freebieKey] || ""
  const storyVal = state.stories[storyKey] || ""
  const slides = getSlides(slideKey)

  return (
    <div className="animate-in fade-in slide-in-from-bottom-1 duration-200">
      {/* Day Navigation */}
      <div className="flex items-center gap-3 mb-4">
        <button
          onClick={() => setCurrentDay((d) => Math.max(1, d - 1))}
          disabled={currentDay === 1}
          className="w-9 h-9 border border-border-strong rounded-md bg-card cursor-pointer text-foreground flex items-center justify-center transition-colors hover:bg-secondary hover:border-primary hover:text-primary disabled:opacity-30 disabled:cursor-default disabled:hover:bg-card disabled:hover:border-border-strong disabled:hover:text-foreground"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className="flex-1 text-center font-serif text-xl text-foreground">
          Day {currentDay}
        </div>
        <button
          onClick={() => setCurrentDay((d) => Math.min(TOTAL_DAYS, d + 1))}
          disabled={currentDay === TOTAL_DAYS}
          className="w-9 h-9 border border-border-strong rounded-md bg-card cursor-pointer text-foreground flex items-center justify-center transition-colors hover:bg-secondary hover:border-primary hover:text-primary disabled:opacity-30 disabled:cursor-default disabled:hover:bg-card disabled:hover:border-border-strong disabled:hover:text-foreground"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Day Dots */}
      <div className="flex flex-wrap gap-1.5 mb-6">
        {Array.from({ length: TOTAL_DAYS }, (_, i) => {
          const day = i + 1
          const isCurrent = day === currentDay
          const isComplete = isDayComplete(day)

          return (
            <button
              key={day}
              onClick={() => setCurrentDay(day)}
              className={cn(
                "w-[30px] h-[30px] rounded-full border text-[11px] font-medium flex items-center justify-center cursor-pointer transition-all",
                isCurrent
                  ? "bg-primary border-primary text-primary-foreground"
                  : isComplete
                    ? "bg-secondary text-muted-foreground border-border"
                    : "bg-card text-muted-foreground border-border-strong hover:border-primary hover:text-primary"
              )}
            >
              {day}
            </button>
          )
        })}
      </div>

      {/* Video Card */}
      <ContentCard
        type="video"
        topic={topic}
        tipTitle="30–60 sec structure"
        tipContent={'Hook (0–5s): call out the pain • Problem (5–15s): why it happens • Solution (15–50s): your method • CTA (last 5s): "Comment [KEYWORD] for my free guide"'}
      >
        <ScriptArea
          label="Script / talking points"
          value={scriptVal}
          onChange={(val) => setScript(scriptKey, val)}
          placeholder={`Hook: 'If your knees hurt when you climb stairs, your glutes might be the problem...'\n\nKey points:\n\nCTA: 'Comment GLUTE below and I'll send you my free guide!'`}
        />
        <FreebieInput
          value={freebieVal}
          onChange={(val) => setFreebie(freebieKey, val)}
          placeholder='e.g. Comment "GLUTE" for my free glute guide'
        />
      </ContentCard>

      {/* Carousel Card */}
      <ContentCard
        type="carousel"
        topic={topic}
        tipTitle="3–5 slide structure"
        tipContent={'Slide 1: bold hook or question • Slides 2–4: one tip or exercise per slide, keep it visual • Last slide: "Comment [KEYWORD] for the full free guide"'}
      >
        <SlideInputs
          slides={slides}
          onChange={(idx, val) => setSlide(slideKey, idx, val)}
          onAddSlide={() => addSlide(slideKey)}
        />
        <FreebieInput
          label="Last slide CTA:"
          value={freebieVal}
          onChange={(val) => setFreebie(freebieKey, val)}
          placeholder='e.g. Comment "GLUTE" and I\'ll send you the full guide!'
        />
      </ContentCard>

      {/* Story Card */}
      <ContentCard
        type="story"
        topic={topic}
        tipTitle="Two options"
        tipContent="Option A: 10-second clip — show the exercise or a result, add text overlay with your CTA keyword • Option B: one photo (gym selfie, progress pic) with bold text overlay linking to your freebie"
      >
        <ScriptArea
          label="Text overlay or caption note"
          value={storyVal}
          onChange={(val) => setStory(storyKey, val)}
          placeholder='e.g. "I STILL do these every week for my knee health 👏  — Comment GLUTE for my free guide!"'
          minHeight="70px"
        />
      </ContentCard>
    </div>
  )
}
