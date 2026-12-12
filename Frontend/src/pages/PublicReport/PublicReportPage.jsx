import {
  ArrowLeft,
  BarChart3,
  Copy,
  Download,
  Lock,
  Printer,
  Share2,
  TrendingDown,
} from 'lucide-react'
import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { toast } from 'sonner'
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
import { EmptyState } from '../../components/common/EmptyState'
import { Logo } from '../../components/common/Logo'
import { MetricCard } from '../../components/common/MetricCard'
import { ModelComparisonPanel } from '../../components/dashboard/ModelComparisonPanel'
import { WorkloadBreakdownTable } from '../../components/dashboard/WorkloadBreakdownTable'
import { SharePreviewCard } from '../../components/reports/SharePreviewCard'
import { usePreferences } from '../../hooks/usePreferences'
import { useWorkloads } from '../../hooks/useWorkloads'
import { analyzeWorkloads } from '../../utils/calculations'
import { copyToClipboard } from '../../utils/clipboard'
import { formatCurrency, formatDate, formatPercentage } from '../../utils/formatters'

export function PublicReportPage() {
  const { reportId } = useParams()
  const { preferences } = usePreferences()
  const { getReportById } = useWorkloads()
  const currency = preferences.currency

  const report = getReportById(reportId)

  const analysis = useMemo(() => {
    if (!report) return null
    return analyzeWorkloads(report.workloads || [])
  }, [report])

  const shareUrl = typeof window !== 'undefined' ? window.location.href : `/r/${reportId}`

  const handleCopyLink = async () => {
    const ok = await copyToClipboard(shareUrl)
    if (ok) toast.success('Public report URL copied to clipboard')
    else toast.error('Could not copy link')
  }

  const handleNativeShare = async () => {
    if (navigator?.share) {
      try {
        await navigator.share({
          title: report?.title || 'Meterline Cost Audit',
          text: `Projected LLM savings report (${formatPercentage(analysis?.summary.savingsPct || 0)} reduction)`,
          url: shareUrl,
        })
        return
      } catch {
        // Fall through to copy link
      }
    }
    await handleCopyLink()
  }

  const handleDownloadJson = () => {
    if (!report || !analysis) return
    const sanitizedExport = {
      id: report.id,
      title: report.title,
      createdAt: report.createdAt,
      summary: analysis.summary,
      levers: analysis.levers,
      workloads: analysis.workloads.map((w) => ({
        name: w.name,
        currentModel: w.currentModel.name,
        recommendedModel: w.recommendedModel.name,
        baselineCost: w.baselineCost,
        optimisedCost: w.optimisedCost,
        monthlySavings: w.monthlySavings,
      })),
    }
    const blob = new Blob([JSON.stringify(sanitizedExport, null, 2)], {
      type: 'application/json',
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${report.id}-meterline-report.json`
    a.click()
    URL.revokeObjectURL(url)
    toast.success('Downloaded sanitized JSON report')
  }

  if (!report || !analysis) {
    return (
      <div className="min-h-screen bg-slate-50 px-4 py-12">
        <div className="mx-auto max-w-2xl">
          <EmptyState
            icon={BarChart3}
            title="Public report not found"
            description="This report ID does not exist in your current browser storage or sample catalogue."
            action={
              <Link to="/app/reports">
                <Button variant="primary">Browse Saved Reports</Button>
              </Link>
            }
          />
        </div>
      </div>
    )
  }

  const { summary, levers, workloads } = analysis

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Clean Public Header */}
      <header className="no-print border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-4">
            <Logo to="/" size="sm" />
            <span className="hidden h-4 w-px bg-slate-200 sm:block" />
            <Link
              to="/app/reports"
              className="hidden items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900 sm:inline-flex"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Reports
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button variant="secondary" size="sm" onClick={handleCopyLink}>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy Link</span>
            </Button>
            <Button variant="secondary" size="sm" onClick={() => window.print()}>
              <Printer className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Print Report</span>
            </Button>
            <Button variant="secondary" size="sm" onClick={handleDownloadJson}>
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Download JSON</span>
            </Button>
            <Button variant="primary" size="sm" onClick={handleNativeShare}>
              <Share2 className="h-3.5 w-3.5" />
              <span>Share Report</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
        {/* Title & Privacy Assurance */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="neutral">Public Audit Snapshot</Badge>
              <Badge variant="success">
                -{formatPercentage(summary.savingsPct)} Cost Reduction
              </Badge>
            </div>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
              {report.title}
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              Generated {formatDate(report.createdAt)} · {workloads.length} workload
              {workloads.length === 1 ? '' : 's'} · Report ID:{' '}
              <span className="font-mono">{report.id}</span>
            </p>
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-[11px] text-slate-600">
            <Lock className="h-3.5 w-3.5 text-emerald-700" />
            <span>Zero PII exposed · Contact details omitted</span>
          </div>
        </div>

        {/* 4 Summary Metrics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <MetricCard
            label="Original Monthly Spend"
            value={formatCurrency(summary.currentMonthlySpend, currency)}
            subtext="Current baseline rate card"
          />
          <MetricCard
            label="Optimised Monthly Spend"
            value={formatCurrency(summary.optimisedMonthlySpend, currency)}
            subtext="Post-optimisation projection"
          />
          <MetricCard
            label="Total Monthly Savings"
            value={formatCurrency(summary.monthlySavings, currency)}
            badge={`-${formatPercentage(summary.savingsPct)}`}
            badgeVariant="success"
            highlight
            icon={TrendingDown}
          />
          <MetricCard
            label="Annual Savings"
            value={formatCurrency(summary.annualSavings, currency)}
            subtext="12-month projected savings"
            highlight
          />
        </div>

        {/* Optimisation Lever Chart */}
        <Card className="print-break-inside-avoid">
          <CardHeader>
            <CardTitle>Optimisation Lever Breakdown</CardTitle>
            <CardDescription>
              Sequential monthly savings contribution without double-counting
            </CardDescription>
          </CardHeader>
          <CardContent>
            <OptimizationWaterfallChart levers={levers} height={260} />
          </CardContent>
        </Card>

        {/* Workload Breakdown */}
        <section className="space-y-3 print-break-inside-avoid">
          <h2 className="text-base font-semibold text-slate-900">
            Workload Breakdown & Model Recommendations
          </h2>
          <WorkloadBreakdownTable workloads={workloads} />
        </section>

        {/* Top 3 Model Recommendations */}
        <section className="print-break-inside-avoid">
          <ModelComparisonPanel workloads={workloads} />
        </section>

        {/* Dedicated Social Sharing OG Preview Layout */}
        <section className="no-print">
          <SharePreviewCard
            reportTitle={report.title}
            analysis={analysis}
            shareUrl={shareUrl}
          />
        </section>
      </main>
    </div>
  )
}
