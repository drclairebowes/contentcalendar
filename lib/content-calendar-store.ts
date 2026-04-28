"use client"

import { useSyncExternalStore, useCallback } from "react"

export interface CalendarState {
  topics: string[]
  scripts: Record<string, string>
  slides: Record<string, string[]>
  stories: Record<string, string>
  freebies: Record<string, string>
  checks: Record<string, boolean>
}

const DAYS = 30

const DEFAULT_SLIDES = [
  "Hook — call out the pain point",
  "Why it happens (quick explanation)",
  "Your tip / method / exercise",
  "Visual example or result",
  "CTA — Comment [KEYWORD] for free guide",
]

const createInitialState = (): CalendarState => ({
  topics: Array(DAYS).fill(""),
  scripts: {},
  slides: {},
  stories: {},
  freebies: {},
  checks: {},
})

let state: CalendarState = createInitialState()
let listeners: Set<() => void> = new Set()

const emitChange = () => {
  listeners.forEach((listener) => listener())
}

const save = () => {
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem("cc_30day", JSON.stringify(state))
    } catch (e) {
      console.error("Failed to save to localStorage:", e)
    }
  }
}

const load = () => {
  if (typeof window !== "undefined") {
    try {
      const data = localStorage.getItem("cc_30day")
      if (data) {
        const parsed = JSON.parse(data)
        state = { ...createInitialState(), ...parsed }
        emitChange()
      }
    } catch (e) {
      console.error("Failed to load from localStorage:", e)
    }
  }
}

// Initialize on client
if (typeof window !== "undefined") {
  load()
}

export const calendarStore = {
  subscribe(listener: () => void) {
    listeners.add(listener)
    return () => listeners.delete(listener)
  },

  getSnapshot() {
    return state
  },

  getServerSnapshot() {
    return createInitialState()
  },

  setTopic(index: number, value: string) {
    state = { ...state, topics: [...state.topics] }
    state.topics[index] = value
    save()
    emitChange()
  },

  setScript(dayKey: string, value: string) {
    state = { ...state, scripts: { ...state.scripts, [dayKey]: value } }
    save()
    emitChange()
  },

  setSlide(dayKey: string, slideIndex: number, value: string) {
    const currentSlides = state.slides[dayKey] || [...DEFAULT_SLIDES]
    const newSlides = [...currentSlides]
    newSlides[slideIndex] = value
    state = { ...state, slides: { ...state.slides, [dayKey]: newSlides } }
    save()
    emitChange()
  },

  addSlide(dayKey: string) {
    const currentSlides = state.slides[dayKey] || [...DEFAULT_SLIDES]
    if (currentSlides.length >= 10) return
    state = {
      ...state,
      slides: { ...state.slides, [dayKey]: [...currentSlides, ""] },
    }
    save()
    emitChange()
  },

  setStory(dayKey: string, value: string) {
    state = { ...state, stories: { ...state.stories, [dayKey]: value } }
    save()
    emitChange()
  },

  setFreebie(dayKey: string, value: string) {
    state = { ...state, freebies: { ...state.freebies, [dayKey]: value } }
    save()
    emitChange()
  },

  toggleCheck(key: string) {
    state = { ...state, checks: { ...state.checks, [key]: !state.checks[key] } }
    save()
    emitChange()
  },

  getSlides(dayKey: string): string[] {
    return state.slides[dayKey] || [...DEFAULT_SLIDES]
  },

  isDayComplete(day: number): boolean {
    return !!(
      state.checks[`v${day}`] &&
      state.checks[`c${day}`] &&
      state.checks[`s${day}`]
    )
  },

  getTrackerStats() {
    let v = 0,
      c = 0,
      s = 0
    for (let i = 1; i <= DAYS; i++) {
      if (state.checks[`v${i}`]) v++
      if (state.checks[`c${i}`]) c++
      if (state.checks[`s${i}`]) s++
    }
    return { videos: v, carousels: c, stories: s, total: v + c + s }
  },

  getTopicsStats() {
    const filled = state.topics.filter((t) => t.trim()).length
    return {
      filled,
      remaining: DAYS - filled,
      percentage: Math.round((filled / DAYS) * 100),
    }
  },
}

export function useCalendarStore() {
  const state = useSyncExternalStore(
    calendarStore.subscribe,
    calendarStore.getSnapshot,
    calendarStore.getServerSnapshot
  )

  return {
    state,
    setTopic: useCallback(
      (index: number, value: string) => calendarStore.setTopic(index, value),
      []
    ),
    setScript: useCallback(
      (dayKey: string, value: string) => calendarStore.setScript(dayKey, value),
      []
    ),
    setSlide: useCallback(
      (dayKey: string, slideIndex: number, value: string) =>
        calendarStore.setSlide(dayKey, slideIndex, value),
      []
    ),
    addSlide: useCallback(
      (dayKey: string) => calendarStore.addSlide(dayKey),
      []
    ),
    setStory: useCallback(
      (dayKey: string, value: string) => calendarStore.setStory(dayKey, value),
      []
    ),
    setFreebie: useCallback(
      (dayKey: string, value: string) =>
        calendarStore.setFreebie(dayKey, value),
      []
    ),
    toggleCheck: useCallback(
      (key: string) => calendarStore.toggleCheck(key),
      []
    ),
    getSlides: useCallback(
      (dayKey: string) => calendarStore.getSlides(dayKey),
      []
    ),
    isDayComplete: useCallback(
      (day: number) => calendarStore.isDayComplete(day),
      []
    ),
    getTrackerStats: useCallback(() => calendarStore.getTrackerStats(), []),
    getTopicsStats: useCallback(() => calendarStore.getTopicsStats(), []),
  }
}

export const TOTAL_DAYS = DAYS
export const DEFAULT_CAROUSEL_SLIDES = DEFAULT_SLIDES
