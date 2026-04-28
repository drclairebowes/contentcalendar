"use client"

import { ContentPill } from "./content-pill"
import { Plus } from "lucide-react"

interface ContentCardProps {
  type: "video" | "carousel" | "story"
  topic: string
  tipTitle: string
  tipContent: string
  children: React.ReactNode
}

export function ContentCard({
  type,
  topic,
  tipTitle,
  tipContent,
  children,
}: ContentCardProps) {
  return (
    <div className="bg-card border border-border rounded-lg p-5 mb-3.5 shadow-sm">
      <div className="flex items-center gap-2.5 mb-3.5">
        <ContentPill type={type} />
        <span className="text-sm text-muted-foreground">{topic}</span>
      </div>

      <div className="bg-accent border border-primary/20 rounded-md p-3 mb-0">
        <div className="text-[11px] font-semibold text-accent-foreground uppercase tracking-wider mb-1.5">
          {tipTitle}
        </div>
        <p className="text-sm text-accent-foreground leading-relaxed">
          {tipContent}
        </p>
      </div>

      {children}
    </div>
  )
}

interface ScriptAreaProps {
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  minHeight?: string
}

export function ScriptArea({
  label,
  value,
  onChange,
  placeholder,
  minHeight = "100px",
}: ScriptAreaProps) {
  return (
    <div>
      <div className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-2 mt-3.5">
        {label}
      </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full border border-border rounded-md p-3 text-sm bg-secondary text-foreground resize-y leading-relaxed transition-colors outline-none focus:border-primary focus:bg-card placeholder:text-muted-foreground"
        style={{ minHeight }}
      />
    </div>
  )
}

interface FreebieInputProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  label?: string
}

export function FreebieInput({
  value,
  onChange,
  placeholder,
  label = "Freebie CTA:",
}: FreebieInputProps) {
  return (
    <div className="flex gap-2.5 items-center mt-3.5 pt-3.5 border-t border-border">
      <span className="text-xs text-muted-foreground whitespace-nowrap font-medium">
        {label}
      </span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="flex-1 border border-border rounded-md px-3 py-2 text-sm bg-card text-foreground outline-none transition-colors focus:border-primary placeholder:text-muted-foreground"
      />
    </div>
  )
}

interface SlideInputProps {
  slides: string[]
  onChange: (index: number, value: string) => void
  onAddSlide: () => void
}

export function SlideInputs({ slides, onChange, onAddSlide }: SlideInputProps) {
  return (
    <div>
      <div className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-2 mt-3.5">
        Slide outline
      </div>
      <div className="space-y-1.5">
        {slides.map((slide, idx) => (
          <div key={idx} className="flex gap-2 items-center">
            <span className="text-xs text-muted-foreground min-w-5 font-medium">
              {idx + 1}
            </span>
            <input
              type="text"
              value={slide}
              onChange={(e) => onChange(idx, e.target.value)}
              placeholder={`Slide ${idx + 1}...`}
              className="flex-1 border border-border rounded-md px-3 py-2 text-sm bg-secondary text-foreground outline-none transition-colors focus:border-primary focus:bg-card placeholder:text-muted-foreground"
            />
          </div>
        ))}
      </div>
      {slides.length < 10 && (
        <button
          onClick={onAddSlide}
          className="w-full mt-2 p-2 border border-dashed border-border-strong rounded-md bg-transparent text-muted-foreground text-sm cursor-pointer transition-colors hover:border-primary hover:text-primary flex items-center justify-center gap-1"
        >
          <Plus className="w-4 h-4" />
          add slide
        </button>
      )}
    </div>
  )
}
