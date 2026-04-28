import { cn } from "@/lib/utils"

interface ContentPillProps {
  type: "video" | "carousel" | "story"
  size?: "default" | "small"
}

const typeStyles = {
  video: "bg-video-bg text-video-text",
  carousel: "bg-carousel-bg text-carousel-text",
  story: "bg-story-bg text-story-text",
}

const typeLabels = {
  video: "Short Video",
  carousel: "Carousel",
  story: "Story",
}

export function ContentPill({ type, size = "default" }: ContentPillProps) {
  return (
    <span
      className={cn(
        "font-semibold rounded-full uppercase tracking-wide whitespace-nowrap",
        typeStyles[type],
        size === "default" ? "text-[11px] px-3 py-1" : "text-[10px] px-2 py-0.5"
      )}
    >
      {typeLabels[type]}
    </span>
  )
}
