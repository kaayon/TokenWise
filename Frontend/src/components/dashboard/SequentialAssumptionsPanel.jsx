import { CheckCircle2, Info } from 'lucide-react'
import { usePreferences } from '../../hooks/usePreferences'
import { formatCurrency } from '../../utils/formatters'
import { Badge } from '../common/Badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../common/Card'

export function SequentialAssumptionsPanel({ sequentialSteps = [] }) {
  const { preferences } = usePreferences()
  const currency = preferences.currency

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-center gap-2">
          <CardTitle>Sequential Optimisation Breakdown</CardTitle>
          <Badge variant="success">Zero Double-Counting</Badge>
        </div>
        <CardDescription>
          Each optimisation lever compounds strictly on the remaining spend from the prior step,
          never on the original gross baseline.
        </CardDescription>
      </CardHeader>

      <CardContent className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead>
              <tr className="text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                <th className="pb-2.5 pr-4">Stage</th>
                <th className="pb-2.5 px-3 text-right">Stage Reduction</th>
                <th className="pb-2.5 pl-3 text-right">Remaining Spend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sequentialSteps.map((row, idx) => {
                const isBaseline = idx === 0
                const isCommitted = idx === sequentialSteps.length - 1
                return (
                  <tr key={row.step} className={isCommitted ? 'bg-slate-50/80' : ''}>
                    <td className="py-3 pr-4">
                      <div className="font-medium text-slate-900">{row.step}</div>
                      <div className="text-xs text-slate-500">{row.note}</div>
                    </td>
                    <td className="py-3 px-3 text-right font-mono text-xs tabular-nums">
                      {isBaseline ? (
                        <span className="text-slate-400">—</span>
                      ) : (
                        <span className="font-medium text-emerald-700">
                          -{formatCurrency(row.stepSavings, currency)}
                        </span>
                      )}
                    </td>
                    <td className="py-3 pl-3 text-right font-mono text-sm font-semibold text-slate-900 tabular-nums">
                      {formatCurrency(row.cost, currency)}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <div className="lg:col-span-5 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-700">
            <Info className="h-4 w-4 text-slate-500" aria-hidden="true" />
            <span>Calculation Assumptions</span>
          </div>
          <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-slate-600">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" />
              <span>
                <strong>Model Selection First:</strong> Selects the lowest-cost catalog model
                matching your quality constraint before computing caching or batching.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" />
              <span>
                <strong>Prompt Caching (85% hit efficiency):</strong> Applies only to the repeated
                input share on models offering a cached-input rate card.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" />
              <span>
                <strong>Batch API Discount:</strong> Applied exclusively to the post-cache spend
                for the 24-hour-tolerant traffic slice.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" />
              <span>
                <strong>Intelligent Routing:</strong> Estimates routing simpler turns to compact
                models on post-batch spend (halved when &ldquo;Must Stay Frontier&rdquo; is active).
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" />
              <span>
                <strong>Sample Rate Card:</strong> All token unit prices come from TokenWise&apos;s
                clearly labelled sample pricing catalogue.
              </span>
            </li>
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}
