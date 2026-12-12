import { ArrowRight } from 'lucide-react'
import { usePreferences } from '../../hooks/usePreferences'
import { formatCurrency, formatNumber, formatPercentage } from '../../utils/formatters'
import { Badge } from '../common/Badge'
import { DataTable } from '../common/DataTable'

export function WorkloadBreakdownTable({ workloads = [] }) {
  const { preferences } = usePreferences()
  const currency = preferences.currency

  const columns = [
    {
      key: 'name',
      header: 'Workload',
      render: (row) => (
        <div className="min-w-[180px]">
          <div className="font-medium text-slate-900">{row.name}</div>
          <div className="mt-0.5 text-xs text-slate-500">
            {row.workloadTypeLabel} · {formatNumber(row.monthlyRequests)} req/mo
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{row.explanation}</p>
        </div>
      ),
    },
    {
      key: 'currentModel',
      header: 'Current Stack',
      render: (row) => (
        <div className="whitespace-nowrap">
          <div className="font-medium text-slate-800">
            {row.currentModel.name.replace(' (Sample)', '')}
          </div>
          <div className="text-xs text-slate-500">{row.currentModel.providerName}</div>
        </div>
      ),
    },
    {
      key: 'baselineCost',
      header: 'Current Cost',
      align: 'right',
      render: (row) => (
        <span className="font-mono text-sm text-slate-700">
          {formatCurrency(row.baselineCost, currency)}
        </span>
      ),
    },
    {
      key: 'recommendedModel',
      header: 'Recommended',
      render: (row) => {
        const changed = row.recommendedModel.id !== row.currentModel.id
        return (
          <div className="whitespace-nowrap">
            <div className="flex items-center gap-1.5 font-medium text-slate-900">
              {changed && <ArrowRight className="h-3.5 w-3.5 text-emerald-700" />}
              <span>{row.recommendedModel.name.replace(' (Sample)', '')}</span>
            </div>
            <div className="text-xs text-slate-500">{row.recommendedModel.providerName}</div>
          </div>
        )
      },
    },
    {
      key: 'optimisedCost',
      header: 'Optimised Cost',
      align: 'right',
      render: (row) => (
        <span className="font-mono text-sm font-semibold text-slate-900">
          {formatCurrency(row.optimisedCost, currency)}
        </span>
      ),
    },
    {
      key: 'monthlySavings',
      header: 'Monthly Savings',
      align: 'right',
      render: (row) => (
        <div className="flex flex-col items-end gap-1">
          <span className="font-mono text-sm font-semibold text-emerald-700">
            {formatCurrency(row.monthlySavings, currency)}
          </span>
          <Badge variant={row.savingsPct >= 10 ? 'success' : 'neutral'}>
            -{formatPercentage(row.savingsPct)}
          </Badge>
        </div>
      ),
    },
  ]

  return <DataTable columns={columns} rows={workloads} rowKey={(r) => r.id} />
}
