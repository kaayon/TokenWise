const BADGE_STYLES = {
  neutral: 'bg-slate-100 text-slate-700 border-slate-200',
  success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  warning: 'bg-amber-50 text-amber-800 border-amber-200',
  danger: 'bg-red-50 text-red-700 border-red-200',
  dark: 'bg-slate-900 text-white border-slate-900',
  outline: 'bg-white text-slate-600 border-slate-200',
}

export function Badge({ children, variant = 'neutral', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 text-[11px] font-medium leading-4 whitespace-nowrap ${BADGE_STYLES[variant] || BADGE_STYLES.neutral} ${className}`}
    >
      {children}
    </span>
  )
}
