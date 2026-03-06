import { cn } from '@/lib/utils'

interface ProgressProps {
  value: number
  className?: string
  color?: string
  showLabel?: boolean
}

export function Progress({ value, className, color = '#6366f1', showLabel = false }: ProgressProps) {
  const pct = Math.min(100, Math.max(0, value))
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
      {showLabel && (
        <span className="text-xs text-slate-500 w-8 text-right">{pct}%</span>
      )}
    </div>
  )
}
