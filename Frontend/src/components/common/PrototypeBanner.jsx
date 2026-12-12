import { Info } from 'lucide-react'

export function PrototypeBanner({ title, message, className = '' }) {
  return (
    <div
      className={`flex items-start gap-2.5 rounded-md border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600 ${className}`}
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
      <div className="leading-relaxed">
        {title && <span className="font-semibold text-slate-800">{title}: </span>}
        <span>{message}</span>
      </div>
    </div>
  )
}
