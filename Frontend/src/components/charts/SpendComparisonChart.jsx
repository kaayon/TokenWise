import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { usePreferences } from '../../hooks/usePreferences'
import { convertFromUsd, formatCurrency } from '../../utils/formatters'

function ComparisonTooltip({ active, payload, currency }) {
  if (!active || !payload || !payload.length) return null
  const item = payload[0].payload
  return (
    <div className="rounded-md border border-slate-200 bg-white px-3 py-2 shadow-md">
      <p className="text-xs font-semibold text-slate-900">{item.fullName}</p>
      <div className="mt-1.5 space-y-1 text-xs tabular-nums">
        <p className="text-slate-600">
          Current:{' '}
          <span className="font-mono font-medium text-slate-900">
            {formatCurrency(item.baselineUsd, currency)}/mo
          </span>
        </p>
        <p className="text-emerald-700">
          Optimised:{' '}
          <span className="font-mono font-medium">
            {formatCurrency(item.optimisedUsd, currency)}/mo
          </span>
        </p>
      </div>
    </div>
  )
}

export function SpendComparisonChart({ workloads = [], height = 260 }) {
  const { preferences } = usePreferences()
  const currency = preferences.currency

  const data = workloads.map((w) => ({
    name: w.name.length > 20 ? `${w.name.slice(0, 18)}…` : w.name,
    fullName: w.name,
    Current: Number(convertFromUsd(w.baselineCost, currency).toFixed(2)),
    Optimised: Number(convertFromUsd(w.optimisedCost, currency).toFixed(2)),
    baselineUsd: w.baselineCost,
    optimisedUsd: w.optimisedCost,
  }))

  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 12, left: 4, bottom: 4 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
          <XAxis
            dataKey="name"
            tick={{ fill: '#475569', fontSize: 11 }}
            axisLine={{ stroke: '#CBD5E1' }}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: '#64748B', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) =>
              formatCurrency(
                v / (currency === 'EUR' ? 0.92 : currency === 'GBP' ? 0.79 : 1),
                currency,
                { compact: true },
              )
            }
          />
          <Tooltip content={<ComparisonTooltip currency={currency} />} cursor={{ fill: '#F8FAFC' }} />
          <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
          <Bar dataKey="Current" fill="#94A3B8" radius={[3, 3, 0, 0]} maxBarSize={36} />
          <Bar dataKey="Optimised" fill="#059669" radius={[3, 3, 0, 0]} maxBarSize={36} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
