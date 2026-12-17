import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  Cpu,
  GitBranch,
  Layers,
  Lock,
  ShieldCheck,
  TrendingDown,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '../../components/common/Badge'
import { Button } from '../../components/common/Button'
import { Footer } from '../../components/layout/Footer'
import { PublicNavbar } from '../../components/layout/PublicNavbar'
import { PROVIDERS } from '../../constants/providers'
import { DEFAULT_WORKLOADS } from '../../data/mockWorkloads'
import { analyzeWorkloads } from '../../utils/calculations'
import { formatCurrency, formatPercentage } from '../../utils/formatters'

const SAMPLE_PREVIEW = analyzeWorkloads(DEFAULT_WORKLOADS)

const FEATURES = [
  {
    icon: Cpu,
    title: 'Model Cost Optimisation',
    description:
      'Benchmark every workload against frontier, mid-tier, and economy models under explicit quality guardrails so you stop paying flagship rates for routine extraction or classification.',
  },
  {
    icon: Layers,
    title: 'Prompt Caching',
    description:
      'Quantify input-token savings on repeated system prompts, JSON schemas, and static RAG context prefixes across providers supporting cached read rates.',
  },
  {
    icon: Clock,
    title: 'Batch API Savings',
    description:
      'Isolate asynchronous jobs that can tolerate up to 24-hour completion windows and apply provider batch discounts without overlapping cached-token savings.',
  },
  {
    icon: GitBranch,
    title: 'Intelligent Model Routing',
    description:
      'Estimate the impact of routing straightforward prompts to compact models while escalating complex multi-step or coding turns to flagship endpoints.',
  },
  {
    icon: Building2,
    title: 'Committed Capacity Discounts',
    description:
      'Evaluate when your post-optimisation run rate qualifies for TokenWise committed throughput pools with an assumed 20% volume commitment reduction.',
  },
]

const STEPS = [
  {
    number: '01',
    title: 'Configure or Describe Workloads',
    description:
      'Enter monthly request volumes, average input/output tokens, quality constraints, and caching/batch eligibility manually or via plain-English intake.',
  },
  {
    number: '02',
    title: 'Model Sequential Optimisations',
    description:
      'TokenWise applies model right-sizing, prompt caching, batching, and routing strictly in sequence so savings are never double-counted.',
  },
  {
    number: '03',
    title: 'Compare Alternatives & Share Audit',
    description:
      'Review top-three model alternatives per workload with concrete trade-offs, then export or share a clean executive summary URL.',
  },
]

export function LandingPage() {
  const { summary, levers, workloads } = SAMPLE_PREVIEW

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <PublicNavbar />

      {/* Hero Section */}
      <section className="border-b border-slate-200 bg-slate-50/70">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 shadow-2xs">
                <Lock className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                <span>No login required · Runs locally in your browser</span>
              </div>

              <h1 className="mt-5 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
                Stop Overpaying for AI Inference.
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
                TokenWise helps engineering and finance teams audit LLM API expenditure, compare
                models across major providers, and uncover verifiable savings through model
                right-sizing, prompt caching, batch processing, and intelligent routing.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link to="/app/analyzer">
                  <Button variant="primary" size="lg">
                    <span>Analyse Your LLM Costs</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </Link>
                <a href="#how-it-works">
                  <Button variant="secondary" size="lg">
                    Explore How It Works
                  </Button>
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" />
                  Sequential math (zero double-counting)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" />
                  Top-3 model alternatives per workload
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" />
                  Zero data retention
                </span>
              </div>
            </div>

            {/* Polished Dashboard Preview */}
            <div className="lg:col-span-6">
              <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
                    <span className="ml-2 text-xs font-medium text-slate-500">
                      Sample SaaS Inference Audit (3 workloads)
                    </span>
                  </div>
                  <Badge variant="success">
                    -{formatPercentage(summary.savingsPct)} Projected
                  </Badge>
                </div>

                <div className="p-5 space-y-5">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3">
                      <span className="text-[11px] font-medium text-slate-500">Current Spend</span>
                      <p className="mt-1 font-mono text-base font-semibold text-slate-900 tabular-nums sm:text-lg">
                        {formatCurrency(summary.currentMonthlySpend)}
                      </p>
                      <span className="text-[11px] text-slate-400">per month</span>
                    </div>
                    <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3">
                      <span className="text-[11px] font-medium text-slate-500">
                        Optimised Spend
                      </span>
                      <p className="mt-1 font-mono text-base font-semibold text-slate-900 tabular-nums sm:text-lg">
                        {formatCurrency(summary.optimisedMonthlySpend)}
                      </p>
                      <span className="text-[11px] text-slate-400">per month</span>
                    </div>
                    <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 p-3">
                      <span className="text-[11px] font-medium text-emerald-800">
                        Annual Savings
                      </span>
                      <p className="mt-1 font-mono text-base font-semibold text-emerald-700 tabular-nums sm:text-lg">
                        {formatCurrency(summary.annualSavings)}
                      </p>
                      <span className="text-[11px] text-emerald-700">
                        {formatCurrency(summary.monthlySavings)}/mo
                      </span>
                    </div>
                  </div>

                  {/* Sequential Levers Mini Breakdown */}
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-700">
                        Sequential Lever Attribution
                      </span>
                      <span className="text-slate-400">Sample Rate Card</span>
                    </div>
                    {levers.map((lever) => (
                      <div key={lever.key} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-slate-600">{lever.label}</span>
                          <span className="font-mono font-medium text-slate-900 tabular-nums">
                            -{formatCurrency(lever.savings)}/mo ({lever.sharePct.toFixed(0)}%)
                          </span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-slate-900"
                            style={{ width: `${Math.max(4, Math.min(100, lever.sharePct))}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Mini Workload Rows */}
                  <div className="divide-y divide-slate-100 rounded-lg border border-slate-200 text-xs">
                    {workloads.map((w) => (
                      <div
                        key={w.id}
                        className="flex items-center justify-between gap-2 px-3.5 py-2.5"
                      >
                        <div className="min-w-0">
                          <p className="truncate font-medium text-slate-800">{w.name}</p>
                          <p className="text-[11px] text-slate-500">
                            {w.currentModel.name.replace(' (Sample)', '')} →{' '}
                            <span className="font-medium text-slate-700">
                              {w.recommendedModel.name.replace(' (Sample)', '')}
                            </span>
                          </p>
                        </div>
                        <div className="text-right font-mono tabular-nums">
                          <span className="font-semibold text-emerald-700">
                            -{formatCurrency(w.monthlySavings)}/mo
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Supported Providers */}
      <section className="border-b border-slate-200 bg-white py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-semibold uppercase tracking-wider text-slate-400">
            Compare models & rate cards across leading inference providers
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {PROVIDERS.map((p) => (
              <div
                key={p.id}
                className="flex flex-col justify-between rounded-lg border border-slate-200 bg-slate-50/50 px-4 py-3"
              >
                <span className="text-sm font-semibold text-slate-900">{p.shortName}</span>
                <span className="mt-1 text-[11px] leading-snug text-slate-500">
                  {p.supportsCaching ? 'Caching' : 'Standard'} ·{' '}
                  {p.supportsBatch ? 'Batch API' : 'Sync'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="border-b border-slate-200 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Five Optimisation Levers
            </span>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              Built for engineering precision, not inflated savings claims.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Most calculators multiply discounts independently and overstate ROI. TokenWise models
              every optimisation sequentially on remaining spend.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feat) => {
              const Icon = feat.icon
              return (
                <div
                  key={feat.title}
                  className="rounded-lg border border-slate-200 bg-white p-6 hover:border-slate-300 transition-colors"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-slate-700">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-sm font-semibold text-slate-900">{feat.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{feat.description}</p>
                </div>
              )
            })}

            {/* Card 6: Honest Audit Card */}
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-6">
              <div className="flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 bg-white text-emerald-700">
                <TrendingDown className="h-4 w-4" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-sm font-semibold text-slate-900">
                Transparent Trade-Offs
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                If your workloads are already lean, TokenWise tells you honestly instead of
                recommending unnecessary migrations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="border-b border-slate-200 bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              How It Works
            </span>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              From raw API traffic to an executive cost audit in three steps.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {STEPS.map((step) => (
              <div
                key={step.number}
                className="rounded-lg border border-slate-200 bg-white p-6"
              >
                <span className="font-mono text-xs font-semibold text-slate-400">
                  STEP {step.number}
                </span>
                <h3 className="mt-2 text-base font-semibold text-slate-900">{step.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Privacy & No-Login Guarantee */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 rounded-xl border border-slate-200 bg-slate-900 px-6 py-8 text-white sm:px-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-emerald-400">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Privacy-first · No account or API keys required</span>
              </div>
              <h2 className="text-xl font-semibold tracking-tight text-white">
                Audit your inference spend without connecting production API keys.
              </h2>
              <p className="text-xs leading-relaxed text-slate-300">
                No sign-up gate, no prompt logging, and no secret ingestion. All workload entries
                persist locally in your browser until you explicitly choose to generate a shareable
                snapshot.
              </p>
            </div>
            <div className="shrink-0">
              <Link to="/app/analyzer">
                <Button
                  size="lg"
                  variant="secondary"
                  className="bg-white text-slate-900 hover:bg-slate-100"
                >
                  <span>Start Free Cost Analysis</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
