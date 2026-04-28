interface ProgressBarProps {
  percentage: number
  label: string
}

export function ProgressBar({ percentage, label }: ProgressBarProps) {
  return (
    <div className="mb-6">
      <div className="bg-secondary rounded-full h-[5px] overflow-hidden mb-2">
        <div
          className="h-full rounded-full bg-gradient-to-r from-primary to-[#e8a05a] transition-all duration-400"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <div className="text-sm text-muted-foreground">{label}</div>
    </div>
  )
}
