interface StatCardProps {
  label: string
  value: string | number
}

export function StatCard({ label, value }: StatCardProps) {
  return (
    <div className="bg-card border border-border rounded-lg p-4 shadow-sm">
      <div className="text-[11px] text-muted-foreground uppercase tracking-wider mb-1.5">
        {label}
      </div>
      <div className="font-serif text-[28px] text-foreground leading-none">
        {value}
      </div>
    </div>
  )
}
