import { Link } from 'react-router-dom'

export function Logo({ to = '/', size = 'md', showTag = false }) {
  const iconSize = size === 'sm' ? 'h-6 w-6' : 'h-7 w-7'
  const textSize = size === 'sm' ? 'text-base' : 'text-[17px]'

  const content = (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        viewBox="0 0 32 32"
        fill="none"
        className={`${iconSize} shrink-0`}
        aria-hidden="true"
      >
        <rect width="32" height="32" rx="6" fill="#0F172A" />
        <rect x="7" y="17" width="4" height="8" rx="1" fill="#94A3B8" />
        <rect x="14" y="11" width="4" height="14" rx="1" fill="#E2E8F0" />
        <rect x="21" y="7" width="4" height="18" rx="1" fill="#10B981" />
      </svg>
      <span className={`font-semibold tracking-tight text-slate-900 ${textSize}`}>
        Meterline
      </span>
      {showTag && (
        <span className="rounded border border-slate-200 bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-slate-600">
          Beta
        </span>
      )}
    </span>
  )

  if (!to) return content
  return (
    <Link to={to} className="inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 rounded">
      {content}
    </Link>
  )
}
