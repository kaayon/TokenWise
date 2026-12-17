import {
  ArrowRight,
  BarChart3,
  Database,
  DollarSign,
  FileText,
  Layers,
  SlidersHorizontal,
  TrendingDown,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { OptimizationWaterfallChart } from '../../components/charts/OptimizationWaterfallChart'
import { Badge } from '../../components/common/Badge'
import { Button } from '../../components/common/Button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../../components/common/Card'
import { MetricCard } from '../../components/common/MetricCard'
import { PageHeader } from '../../components/common/PageHeader'
import { PrototypeBanner } from '../../components/common/PrototypeBanner'
import { usePreferences } from '../../hooks/usePreferences'
import { useWorkloads } from '../../hooks/useWorkloads'
import {
  formatCurrency,
  formatDate,
  formatNumber,
  formatPercentage,
} from '../../utils/formatters'

export function OverviewPage() {
  const { preferences } = usePreferences()
  const { workloads, livePreviewSummary, savedReports } = useWorkloads()
  const currency = preferences.currency
  const { summary, levers } = livePreviewSummary

  return (
    <div className="space-y-6">
      <PageHeader
        title="Inference Spend Overview"
        description="Live summary of your configured workloads, projected savings, and recent audit snapshots."
        actions={
          <>
            <Link to="/app/results">
              <Button variant="secondary" size="sm">
                <BarChart3 className="h-3.5 w-3.5" />
                View Full Results
              </Button>
            </Link>
            <Link to="/app/analyzer">
              <Button variant="primary" size="sm">
                <SlidersHorizontal className="h-3.5 w-3.5" />
                Edit Workloads
              </Button>
            </Link>
          </>
        }
      />

      {preferences.showSamplePricingBadge && (
        <PrototypeBanner
          title="Sample Pricing Active"
          message="All cost projections use TokenWise's clearly labelled sample token rate card and run locally in your browser."
        />
      )}

      {/* Top Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          label="Configured Baseline"
          value={formatCurrency(summary.currentMonthlySpend, currency)}
          subtext={`${workloads.length} active workload${workloads.length === 1 ? '' : 's'} · ${formatNumber(summary.totalMonthlyRequests)} req/mo`}
          icon={DollarSign}
        />
        <MetricCard
          label="Optimised Run Rate"
          value={formatCurrency(summary.optimisedMonthlySpend, currency)}
          subtext="After downgrade, caching, batch & routing"
          icon={Layers}
        />
        <MetricCard
          label="Monthly Savings"
          value={formatCurrency(summary.monthlySavings, currency)}
          badge={`-${formatPercentage(summary.savingsPct)}`}
          badgeVariant="success"
          highlight
          icon={TrendingDown}
        />
        <MetricCard
          label="Projected Annual Savings"
          value={formatCurrency(summary.annualSavings, currency)}
          subtext="12-month run-rate impact"
          highlight
          icon={BarChart3}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Chart */}
        <Card className="lg:col-span-7">
          <CardHeader
            actions={
              <Link to="/app/results">
                <Button variant="ghost" size="xs">
                  Detailed breakdown <ArrowRight className="h-3 w-3" />
                </Button>
              </Link>
            }
          >
            <CardTitle>Savings Contribution by Lever</CardTitle>
            <CardDescription>
              Sequential monthly savings from your currently configured workloads
            </CardDescription>
          </CardHeader>
          <CardContent>
            <OptimizationWaterfallChart levers={levers} height={260} />
          </CardContent>
        </Card>

        {/* Quick Actions & Recent Reports */}
        <div className="space-y-6 lg:col-span-5">
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Jump directly to core workspace tools</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2.5">
              <Link
                to="/app/analyzer"
                className="flex items-center justify-between rounded-md border border-slate-200 px-3.5 py-2.5 text-sm hover:bg-slate-50 transition-colors"
              >
                <span className="flex items-center gap-2.5 font-medium text-slate-800">
                  <SlidersHorizontal className="h-4 w-4 text-slate-500" />
                  Configure or Describe Workloads
                </span>
                <ArrowRight className="h-4 w-4 text-slate-400" />
              </Link>

              <Link
                to="/app/pricing"
                className="flex items-center justify-between rounded-md border border-slate-200 px-3.5 py-2.5 text-sm hover:bg-slate-50 transition-colors"
              >
                <span className="flex items-center gap-2.5 font-medium text-slate-800">
                  <Database className="h-4 w-4 text-slate-500" />
                  Browse Sample Model Pricing
                </span>
                <ArrowRight className="h-4 w-4 text-slate-400" />
              </Link>

              <Link
                to="/app/reports"
                className="flex items-center justify-between rounded-md border border-slate-200 px-3.5 py-2.5 text-sm hover:bg-slate-50 transition-colors"
              >
                <span className="flex items-center gap-2.5 font-medium text-slate-800">
                  <FileText className="h-4 w-4 text-slate-500" />
                  View Saved Prototype Reports ({savedReports.length})
                </span>
                <ArrowRight className="h-4 w-4 text-slate-400" />
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Report Snapshots</CardTitle>
              <CardDescription>Sample & local browser reports</CardDescription>
            </CardHeader>
            <CardContent className="divide-y divide-slate-100 p-0">
              {savedReports.slice(0, 3).map((rep) => (
                <Link
                  key={rep.id}
                  to={`/r/${rep.id}`}
                  className="flex items-center justify-between gap-3 px-5 py-3 hover:bg-slate-50 transition-colors"
                >
                  <div className="min-w-0">
                    <p className="truncate text-xs font-medium text-slate-900">{rep.title}</p>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      {formatDate(rep.createdAt)} · {rep.workloadCount} workload
                      {rep.workloadCount === 1 ? '' : 's'}
                    </p>
                  </div>
                  <Badge variant="neutral">{rep.status}</Badge>
                </Link>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
