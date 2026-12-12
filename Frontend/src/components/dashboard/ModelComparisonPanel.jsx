import { useState } from 'react'
import { usePreferences } from '../../hooks/usePreferences'
import { formatCurrency } from '../../utils/formatters'
import { Badge } from '../common/Badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../common/Card'

export function ModelComparisonPanel({ workloads = [] }) {
  const { preferences } = usePreferences()
  const [selectedId, setSelectedId] = useState(workloads[0]?.id || null)

  const activeWorkload =
    workloads.find((w) => w.id === selectedId) || workloads[0] || null

  if (!activeWorkload) return null

  return (
    <Card>
      <CardHeader
        actions={
          workloads.length > 1 && (
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Select workload">
              {workloads.map((w) => {
                const active = w.id === activeWorkload.id
                return (
                  <button
                    key={w.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedId(w.id)}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                      active
                        ? 'bg-slate-900 text-white'
                        : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {w.name}
                  </button>
                )
              })}
            </div>
          )
        }
      >
        <CardTitle>Top 3 Model Alternatives — {activeWorkload.name}</CardTitle>
        <CardDescription>
          Filtered to models meeting your &ldquo;{activeWorkload.qualityLabel}&rdquo; requirement.
          Baseline prices shown before caching, batching, and routing discounts.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {activeWorkload.alternatives.map((alt, idx) => {
            const isTop = idx === 0
            return (
              <div
                key={alt.modelId}
                className={`flex flex-col justify-between rounded-lg border p-4 ${
                  isTop ? 'border-emerald-200 bg-emerald-50/20' : 'border-slate-200 bg-white'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        Option #{idx + 1}
                      </span>
                      <h4 className="mt-0.5 text-sm font-semibold text-slate-900">
                        {alt.modelName.replace(' (Sample)', '')}
                      </h4>
                      <p className="text-xs text-slate-500">{alt.providerName}</p>
                    </div>
                    <Badge variant={alt.qualityTier === 'Frontier' ? 'dark' : 'neutral'}>
                      {alt.qualityTier}
                    </Badge>
                  </div>

                  <div className="mt-3 flex items-baseline justify-between border-y border-slate-100 py-2.5">
                    <span className="text-xs text-slate-500">Est. monthly price</span>
                    <span className="font-mono text-base font-semibold text-slate-900 tabular-nums">
                      {formatCurrency(alt.estimatedMonthlyPrice, preferences.currency)}
                    </span>
                  </div>

                  <div className="mt-3 space-y-2.5 text-xs">
                    <div>
                      <span className="font-semibold text-slate-700">Advantages: </span>
                      <span className="text-slate-600 leading-relaxed">{alt.advantages}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-slate-700">Trade-offs: </span>
                      <span className="text-slate-600 leading-relaxed">{alt.tradeOffs}</span>
                    </div>
                  </div>
                </div>

                {alt.savingsVsCurrent > 0 && (
                  <div className="mt-4 pt-2 text-xs font-medium text-emerald-700 tabular-nums">
                    Saves {formatCurrency(alt.savingsVsCurrent, preferences.currency)}/mo vs current
                    model baseline
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
