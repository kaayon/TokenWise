import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { usePreferences } from '../../hooks/usePreferences'
import { convertFromUsd, formatCurrency } from '../../utils/formatters'

function CustomTooltip({ active, payload, label, currency }) {
  if (!active || !payload || !payload.length) return null
  const item = payload[0].payload

  return (
    <div className="rounded-md border border-slate-200 bg-white px-3 py-2 shadow-md">
      <p className="text-xs font-semibold text-slate-900">{label}</p>
      <p className="mt-1 font-mono text-xs font-medium text-emerald-700 tabular-nums">
        {formatCurrency(item.savingsUsd, currency)} / mo saved
      </p>
      <p className="text-[11px] text-slate-500 tabular-nums">
        {item.sharePct.toFixed(1)}% of total technical savings
      </p>
    </div>
  )
}

export function OptimizationWaterfallChart({ levers = [], height = 270 }) {
  const { preferences } = usePreferences()
  const currency = preferences.currency

  const chartData = levers.map((lever) => ({
    name: lever.label,
    savingsConverted: Number(convertFromUsd(lever.savings, currency).toFixed(2)),
    savingsUsd: lever.savings,
    sharePct: lever.sharePct,
  }))

  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 10, right: 12, left: 4, bottom: 4 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
          <XAxis
            dataKey="name"
            tick={{ fill: '#475569', fontSize: 12 }}
            axisLine={{ stroke: '#CBD5E1' }}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: '#64748B', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) =>
              formatCurrency(
                v / (preferences.currency === 'EUR' ? 0.92 : preferences.currency === 'GBP' ? 0.79 : 1),
                currency,
                { compact: true },
              )
            }
          />
          <Tooltip
            cursor={{ fill: '#F8FAFC' }}
            content={<CustomTooltip currency={currency} />}
          />
          <Bar dataKey="savingsConverted" radius={[4, 4, 0, 0]} maxBarSize={56}>
            {chartData.map((entry, idx) => (
              <Cell
                key={entry.name}
                fill={idx === 0 ? '#0F172A' : idx === 1 ? '#059669' : idx === 2 ? '#334155' : '#64748B'}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
