import { BookOpen, Building2, Calculator, Lock, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '../../components/common/Button'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/common/Card'
import { PageHeader } from '../../components/common/PageHeader'

export function DocumentationPage() {
  return (
    <div className="max-w-4xl space-y-6">
      <PageHeader
        title="Documentation & Methodology"
        description="Transparent documentation of Meterline's sequential cost calculations, privacy model, and prototype boundaries."
        actions={
          <Link to="/app/analyzer">
            <Button variant="primary" size="sm">
              Open Cost Analyzer
            </Button>
          </Link>
        }
      />

      {/* Pricing Methodology */}
      <Card id="methodology">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Calculator className="h-4 w-4 text-slate-500" />
            <CardTitle>Pricing & Sequential Optimisation Methodology</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4 text-sm leading-relaxed text-slate-600">
          <p>
            A common failure in LLM ROI calculators is summing percentage discounts independently
            (for example, claiming 60% from model downgrade + 50% from batching + 50% from caching =
            160% savings). Meterline prevents double-counting by applying every lever strictly to
            the <strong>remaining monthly spend</strong> from the previous stage:
          </p>
          <ol className="list-decimal space-y-2 pl-5 text-xs sm:text-sm">
            <li>
              <strong>Baseline Spend:</strong> Computed from monthly API requests multiplied by
              average input and output tokens on your current model&apos;s sample rate card.
            </li>
            <li>
              <strong>Step 1 — Model Downgrade:</strong> Evaluates catalog alternatives satisfying
              your quality constraint (<em>Must Stay Frontier</em>, <em>Good Enough Is Fine</em>, or{' '}
              <em>Cheapest That Works</em>). If a qualifying model lowers baseline spend by at
              least 2%, Meterline recommends that target model.
            </li>
            <li>
              <strong>Step 2 — Prompt Caching:</strong> Applied exclusively to the repeated input
              token share on the recommended model (assuming an 85% warm cache-hit rate when the
              model supports cached input pricing).
            </li>
            <li>
              <strong>Step 3 — Batch Processing:</strong> Applied exclusively to post-cache spend
              for the fraction of requests that can tolerate up to 24 hours of async latency.
            </li>
            <li>
              <strong>Step 4 — Intelligent Routing:</strong> Applied to post-batch spend when the
              recommended model is not already an economy-tier model, modelling dynamic routing of
              simpler queries to compact endpoints.
            </li>
            <li>
              <strong>Step 5 — Committed Capacity (20%):</strong> Shown separately as a commercial
              lever for high-spend teams whose post-routing savings exceed $1,000/month.
            </li>
          </ol>
        </CardContent>
      </Card>

      {/* Caching & Batching */}
      <Card id="caching-batching">
        <CardHeader>
          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-slate-500" />
            <CardTitle>Understanding Technical Input Fields</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2 text-xs leading-relaxed text-slate-600">
          <div className="rounded-md border border-slate-200 bg-slate-50 p-4">
            <h4 className="font-semibold text-slate-900">Input vs Output Tokens</h4>
            <p className="mt-1">
              Input tokens include your system instructions, retrieved RAG passages, tool schemas,
              and user messages. Output tokens cover generated completions and are typically priced
              3×–5× higher per million tokens than input tokens.
            </p>
          </div>
          <div className="rounded-md border border-slate-200 bg-slate-50 p-4">
            <h4 className="font-semibold text-slate-900">Repeated Input % (Prompt Caching)</h4>
            <p className="mt-1">
              Static prompt prefixes (e.g. a 2,000-token policy manual or JSON schema sent with
              every request) qualify for provider prompt caching discounts when placed at the start
              of the prompt.
            </p>
          </div>
          <div className="rounded-md border border-slate-200 bg-slate-50 p-4">
            <h4 className="font-semibold text-slate-900">24h Batch Eligibility %</h4>
            <p className="mt-1">
              Background classification, nightly ETL extraction, and evaluation suites rarely need
              sub-second streaming. Asynchronous batch queues typically reduce token rates by
              25%–50%.
            </p>
          </div>
          <div className="rounded-md border border-slate-200 bg-slate-50 p-4">
            <h4 className="font-semibold text-slate-900">Sample Pricing Catalogue</h4>
            <p className="mt-1">
              All rates in this frontend prototype are clearly labelled sample estimates. Before
              finalising vendor budgets, verify live rate cards via each provider&apos;s official
              pricing page linked in the Model Pricing Catalogue.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Privacy Information */}
      <Card id="privacy">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Lock className="h-4 w-4 text-emerald-700" />
            <CardTitle>Privacy & Zero-Retention Architecture</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
            <p>
              <strong>No login or API keys required:</strong> You never have to share provider API
              keys, prompt payloads, or customer transcripts to run a Meterline cost audit.
            </p>
          </div>
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
            <p>
              <strong>Local-only prototype persistence:</strong> Workload configurations, saved
              report snapshots, and display preferences are stored exclusively in your browser&apos;s{' '}
              <code>localStorage</code>.
            </p>
          </div>
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
            <p>
              <strong>Sanitized public report links:</strong> Public report routes (
              <code>/r/:reportId</code>) never render email addresses, company names, or contact
              metadata.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* About Meterline */}
      <Card id="about">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4 text-slate-500" />
            <CardTitle>About Meterline</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
          <p>
            Meterline is a fictional B2B SaaS financial analytics and inference optimisation
            platform designed for engineering teams managing production LLM expenditure.
          </p>
          <p>
            This application is a modular frontend implementation structured with separate service,
            validation, calculation, and mock-data layers so live pricing feeds, LLM plain-English
            extraction, and persistent report APIs can be integrated incrementally.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
