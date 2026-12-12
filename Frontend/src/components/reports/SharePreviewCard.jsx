import { Globe } from 'lucide-react'
import { usePreferences } from '../../hooks/usePreferences'
import { formatCurrency, formatPercentage } from '../../utils/formatters'
import { Logo } from '../common/Logo'

export function SharePreviewCard({ reportTitle, analysis, shareUrl }) {
  const { preferences } = usePreferences()
  const currency = preferences.currency
  const { summary, workloadCount } = analysis

  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
      <div className="mb-3 flex items-center justify-between text-xs text-slate-500">
        <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
          <Globe className="h-3.5 w-3.5" aria-hidden="true" />
          Social / Open Graph Preview Layout
        </span>
        <span className="font-mono text-[11px] text-slate-400">1200 × 630 target</span>
      </div>

      {/* OG Card Simulation */}
      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-xs">
        <div className="border-b border-slate-100 px-6 py-4 flex items-center justify-between">
          <Logo to={null} size="sm" />
          <span className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-500">
            Public Inference Audit
          </span>
        </div>

        <div className="px-6 py-5">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
            {workloadCount} Production Workload{workloadCount === 1 ? '' : 's'} Analyzed
          </p>
          <h4 className="mt-1 text-base font-semibold text-slate-900">{reportTitle}</h4>

          <div className="mt-4 grid grid-cols-3 gap-4 border-t border-slate-100 pt-4">
            <div>
              <span className="text-[11px] text-slate-500">Original Spend</span>
              <p className="mt-0.5 font-mono text-sm font-semibold text-slate-700 tabular-nums">
                {formatCurrency(summary.currentMonthlySpend, currency)}/mo
              </p>
            </div>
            <div>
              <span className="text-[11px] text-slate-500">Optimised Spend</span>
              <p className="mt-0.5 font-mono text-sm font-semibold text-slate-900 tabular-nums">
                {formatCurrency(summary.optimisedMonthlySpend, currency)}/mo
              </p>
            </div>
            <div>
              <span className="text-[11px] text-slate-500">Projected Savings</span>
              <p className="mt-0.5 font-mono text-sm font-semibold text-emerald-700 tabular-nums">
                {formatCurrency(summary.annualSavings, currency)}/yr (-
                {formatPercentage(summary.savingsPct)})
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-100 bg-slate-50 px-6 py-2.5 text-[11px] font-mono text-slate-400 truncate">
          {shareUrl}
        </div>
      </div>
    </div>
  )
}
