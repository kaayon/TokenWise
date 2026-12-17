import {
  ArrowLeft,
  BarChart3,
  DollarSign,
  Layers,
  Printer,
  Share2,
  TrendingDown,
} from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { OptimizationWaterfallChart } from '../../components/charts/OptimizationWaterfallChart'
import { SpendComparisonChart } from '../../components/charts/SpendComparisonChart'
import { Button } from '../../components/common/Button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../../components/common/Card'
import { EmptyState } from '../../components/common/EmptyState'
import { MetricCard } from '../../components/common/MetricCard'
import { PageHeader } from '../../components/common/PageHeader'
import { PrototypeBanner } from '../../components/common/PrototypeBanner'
import { ResultsSkeleton } from '../../components/common/Skeleton'
import { TokenWiseRecommendationCard } from '../../components/dashboard/TokenWiseRecommendationCard'
import { ModelComparisonPanel } from '../../components/dashboard/ModelComparisonPanel'
import { SequentialAssumptionsPanel } from '../../components/dashboard/SequentialAssumptionsPanel'
import { WorkloadBreakdownTable } from '../../components/dashboard/WorkloadBreakdownTable'
import { LeadCaptureForm } from '../../components/forms/LeadCaptureForm'
import { usePreferences } from '../../hooks/usePreferences'
import { useWorkloads } from '../../hooks/useWorkloads'
import { runCostAnalysis } from '../../services/analysisService'
import { createPrototypeReportSnapshot } from '../../services/reportService'
import {
  formatCurrency,
  formatNumber,
  formatPercentage,
  formatTokens,
} from '../../utils/formatters'

export function ResultsPage() {
  const navigate = useNavigate()
  const { preferences } = usePreferences()
  const {
    workloads,
    lastAnalysis,
    setLastAnalysis,
    hasRunUserAnalysis,
    setHasRunUserAnalysis,
    addSavedReport,
  } = useWorkloads()
  const [rerunning, setRerunning] = useState(false)
  const [sharing, setSharing] = useState(false)

  const currency = preferences.currency

  const handleRerun = async () => {
    setRerunning(true)
    try {
      const fresh = await runCostAnalysis(workloads)
      setLastAnalysis(fresh)
      setHasRunUserAnalysis(true)
      toast.success('Recalculated analysis from current workloads')
    } catch (err) {
      toast.error(err.message || 'Unable to recalculate')
    } finally {
      setRerunning(false)
    }
  }

  const handleQuickShare = async () => {
    setSharing(true)
    try {
      const { report } = await createPrototypeReportSnapshot({
        title: `Cost Audit (${workloads.length} workload${workloads.length === 1 ? '' : 's'})`,
        workloads,
      })
      addSavedReport(report)
      toast.success('Public report snapshot created')
      navigate(`/r/${report.id}`)
    } finally {
      setSharing(false)
    }
  }

  if (rerunning) {
    return (
      <div className="space-y-6">
        <PageHeader title="Cost Analysis Results" description="Computing sequential savings..." />
        <ResultsSkeleton />
      </div>
    )
  }

  if (!lastAnalysis || lastAnalysis.workloads.length === 0) {
    return (
      <EmptyState
        icon={BarChart3}
        title="No analysis results yet"
        description="Configure at least one workload in the Cost Analyzer and run the cost analysis to view sequential savings."
        action={
          <Link to="/app/analyzer">
            <Button variant="primary">Go to Cost Analyzer</Button>
          </Link>
        }
      />
    )
  }

  const { summary, levers, sequentialSteps, workloads: analyzedWorkloads } = lastAnalysis

  return (
    <div className="space-y-6">
      <PageHeader
        title="Cost Analysis Results"
        description={`Audited ${analyzedWorkloads.length} workload${analyzedWorkloads.length === 1 ? '' : 's'} · ${formatNumber(summary.totalMonthlyRequests)} requests/mo · ${formatTokens(summary.totalMonthlyInputTokens + summary.totalMonthlyOutputTokens)} total tokens/mo`}
        actions={
          <div className="no-print flex flex-wrap items-center gap-2">
            <Link to="/app/analyzer">
              <Button variant="secondary" size="sm">
                <ArrowLeft className="h-3.5 w-3.5" />
                Edit Workloads
              </Button>
            </Link>
            <Button variant="secondary" size="sm" onClick={() => window.print()}>
              <Printer className="h-3.5 w-3.5" />
              Print / PDF
            </Button>
            <Button variant="primary" size="sm" onClick={handleQuickShare} loading={sharing}>
              <Share2 className="h-3.5 w-3.5" />
              Share Public Snapshot
            </Button>
          </div>
        }
      />

      {!hasRunUserAnalysis && (
        <div className="no-print flex flex-col gap-3 rounded-lg border border-amber-200 bg-amber-50/70 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-xs text-amber-900">
            <strong>Preview Mode:</strong> Showing sample benchmark calculations. Run the Cost
            Analyzer on your configured workloads to unlock report saving and personalised lead
            export.
          </div>
          <Button size="sm" variant="primary" onClick={handleRerun}>
            Run Analysis Now
          </Button>
        </div>
      )}

      {preferences.showSamplePricingBadge && (
        <PrototypeBanner
          title="Sample Rate Card"
          message="Unit prices per million tokens are clearly labelled sample estimates. Connect verified provider rate feeds before production procurement sign-off."
        />
      )}

      {/* Top 4 Financial KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          label="Current Monthly Spend"
          value={formatCurrency(summary.currentMonthlySpend, currency, {
            compact: preferences.compactNumbers,
          })}
          subtext="Baseline synchronous API cost"
          icon={DollarSign}
        />
        <MetricCard
          label="Optimised Monthly Spend"
          value={formatCurrency(summary.optimisedMonthlySpend, currency, {
            compact: preferences.compactNumbers,
          })}
          subtext="After 4 technical levers"
          icon={Layers}
        />
        <MetricCard
          label="Monthly Savings"
          value={formatCurrency(summary.monthlySavings, currency, {
            compact: preferences.compactNumbers,
          })}
          badge={`-${formatPercentage(summary.savingsPct)}`}
          badgeVariant="success"
          highlight
          icon={TrendingDown}
        />
        <MetricCard
          label="Annual Savings"
          value={formatCurrency(summary.annualSavings, currency, {
            compact: preferences.compactNumbers,
          })}
          subtext="12-month projected impact"
          highlight
          icon={BarChart3}
        />
      </div>

      {/* Optimisation Summary Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-7 print-break-inside-avoid">
          <CardHeader>
            <CardTitle>Optimisation Lever Contribution</CardTitle>
            <CardDescription>
              Monthly reduction attributed sequentially to each of the four core levers
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <OptimizationWaterfallChart levers={levers} height={260} />
            <div className="grid grid-cols-1 gap-3 border-t border-slate-100 pt-4 sm:grid-cols-2">
              {levers.map((lever) => (
                <div key={lever.key} className="rounded-md border border-slate-100 bg-slate-50/70 p-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-800">{lever.label}</span>
                    <span className="font-mono font-semibold text-emerald-700 tabular-nums">
                      -{formatCurrency(lever.savings, currency)}/mo
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
                    {lever.description}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-5 print-break-inside-avoid">
          <CardHeader>
            <CardTitle>Spend by Workload</CardTitle>
            <CardDescription>Current vs optimised monthly spend per workload</CardDescription>
          </CardHeader>
          <CardContent>
            <SpendComparisonChart workloads={analyzedWorkloads} height={310} />
          </CardContent>
        </Card>
      </div>

      {/* Workload Breakdown */}
      <section className="space-y-3 print-break-inside-avoid">
        <div>
          <h2 className="text-base font-semibold text-slate-900">Workload Breakdown</h2>
          <p className="text-xs text-slate-500">
            Per-workload savings summary and recommended target model
          </p>
        </div>
        <WorkloadBreakdownTable workloads={analyzedWorkloads} />
      </section>

      {/* Top 3 Model Alternatives */}
      <section className="print-break-inside-avoid">
        <ModelComparisonPanel workloads={analyzedWorkloads} />
      </section>

      {/* Sequential Breakdown & Methodology */}
      <section className="print-break-inside-avoid">
        <SequentialAssumptionsPanel sequentialSteps={sequentialSteps} />
      </section>

      {/* Conditional TokenWise Business Conversion Section */}
      <section className="no-print">
        <TokenWiseRecommendationCard analysis={lastAnalysis} />
      </section>

      {/* Lead Capture & Report Saving — Strictly gated until user runs an analysis */}
      {hasRunUserAnalysis && (
        <section className="no-print">
          <LeadCaptureForm workloads={workloads} onReportSaved={addSavedReport} />
        </section>
      )}
    </div>
  )
}
