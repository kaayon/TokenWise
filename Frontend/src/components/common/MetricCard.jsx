import { Badge } from './Badge'

export function MetricCard({
  label,
  value,
  subtext,
  badge,
  badgeVariant = 'neutral',
  highlight = false,
  icon: Icon,
}) {
  return (
    <div
      className={`rounded-lg border bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03)] ${
        highlight ? 'border-emerald-200 bg-emerald-50/25' : 'border-slate-200'
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium uppercase tracking-wide text-slate-500">
          {label}
        </span>
        {Icon && <Icon className="h-4 w-4 text-slate-400" aria-hidden="true" />}
      </div>
      <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-2">
        <span
          className={`font-mono text-2xl font-semibold tracking-tight tabular-nums ${
            highlight ? 'text-emerald-700' : 'text-slate-900'
          }`}
        >
          {value}
        </span>
        {badge && <Badge variant={badgeVariant}>{badge}</Badge>}
      </div>
      {subtext && <p className="mt-1.5 text-xs text-slate-500">{subtext}</p>}
    </div>
  )
}
