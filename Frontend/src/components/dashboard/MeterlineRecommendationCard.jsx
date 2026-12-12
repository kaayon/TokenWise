import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowUpRight, Bell, Building2, CheckCircle2, ShieldCheck, X } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { usePreferences } from '../../hooks/usePreferences'
import {
  submitPrototypeConsultationRequest,
  submitPrototypePriceAlert,
} from '../../services/reportService'
import { formatCurrency } from '../../utils/formatters'
import { priceAlertSchema } from '../../utils/validation'
import { Badge } from '../common/Badge'
import { Button } from '../common/Button'
import { Card, CardContent } from '../common/Card'
import { Input } from '../common/Input'

export function MeterlineRecommendationCard({ analysis }) {
  const { preferences } = usePreferences()
  const currency = preferences.currency
  const { meterlineTier, summary } = analysis

  const [consultOpen, setConsultOpen] = useState(false)
  const [consultDone, setConsultDone] = useState(false)
  const [consultLoading, setConsultLoading] = useState(false)

  const [alertDone, setAlertDone] = useState(false)
  const [alertLoading, setAlertLoading] = useState(false)

  const alertForm = useForm({
    resolver: zodResolver(priceAlertSchema),
    defaultValues: { email: '' },
  })

  const consultForm = useForm({
    resolver: zodResolver(priceAlertSchema),
    defaultValues: { email: '' },
  })

  const handlePriceAlert = async (values) => {
    setAlertLoading(true)
    try {
      const res = await submitPrototypePriceAlert(values)
      setAlertDone(true)
      toast.success('Price-drop notification preference recorded (prototype)')
      toast.info(res.prototypeNotice, { duration: 4500 })
    } finally {
      setAlertLoading(false)
    }
  }

  const handleConsultSubmit = async (values) => {
    setConsultLoading(true)
    try {
      const res = await submitPrototypeConsultationRequest({
        email: values.email,
        monthlySavings: summary.monthlySavings,
      })
      setConsultDone(true)
      toast.success('Consultation request recorded in prototype UI')
      toast.info(res.prototypeNotice, { duration: 4500 })
    } finally {
      setConsultLoading(false)
    }
  }

  if (meterlineTier === 'enterprise') {
    return (
      <>
        <Card className="border-slate-900 bg-slate-900 text-white">
          <CardContent className="p-6">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl space-y-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className="border-emerald-500/40 bg-emerald-500/15 text-emerald-300">
                    Meterline Committed Capacity Fit
                  </Badge>
                  <Badge className="border-slate-700 bg-slate-800 text-slate-300">
                    Assumed 20% Additional Discount
                  </Badge>
                </div>

                <h3 className="text-lg font-semibold tracking-tight text-white">
                  Unlock an additional{' '}
                  <span className="font-mono text-emerald-400">
                    {formatCurrency(summary.committedAdditionalSavings, currency)}/mo
                  </span>{' '}
                  via committed API capacity
                </h3>

                <p className="text-sm leading-relaxed text-slate-300">
                  Because your technical optimisations exceed{' '}
                  <span className="font-mono">{formatCurrency(1000, currency)}/mo</span>, your
                  throughput profile qualifies for Meterline&apos;s committed capacity pools:
                  guaranteed token-per-minute (TPM) headroom, unified failover across providers, and
                  an assumed <strong>20% committed discount</strong> bringing monthly spend down to{' '}
                  <span className="font-mono font-semibold text-white">
                    {formatCurrency(summary.costAfterCommitted, currency)}/mo
                  </span>
                  .
                </p>
              </div>

              <div className="flex shrink-0 flex-col items-start gap-2 lg:items-end">
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => setConsultOpen(true)}
                  className="bg-white text-slate-900 hover:bg-slate-100"
                >
                  <Building2 className="h-4 w-4" />
                  <span>Schedule a Consultation</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
                <span className="text-[11px] text-slate-400">
                  Zero obligation · Engineering capacity review
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {consultOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
            role="dialog"
            aria-modal="true"
          >
            <div className="w-full max-w-md rounded-lg border border-slate-200 bg-white shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                <h4 className="text-sm font-semibold text-slate-900">
                  Schedule Capacity Consultation (Prototype)
                </h4>
                <button
                  type="button"
                  onClick={() => setConsultOpen(false)}
                  aria-label="Close modal"
                  className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="p-5">
                {consultDone ? (
                  <div className="space-y-3 text-sm text-slate-600">
                    <div className="flex items-center gap-2 font-semibold text-emerald-700">
                      <CheckCircle2 className="h-5 w-5" />
                      <span>Prototype Request Recorded</span>
                    </div>
                    <p className="text-xs leading-relaxed">
                      No email was sent in this frontend-only build. In production, this submits
                      your workload capacity profile to Meterline&apos;s solutions engineering
                      calendar.
                    </p>
                    <Button size="sm" onClick={() => setConsultOpen(false)}>
                      Close
                    </Button>
                  </div>
                ) : (
                  <form
                    onSubmit={consultForm.handleSubmit(handleConsultSubmit)}
                    className="space-y-4"
                  >
                    <p className="text-xs leading-relaxed text-slate-600">
                      Enter your work email to review committed throughput pricing (assumed 20%
                      discount on{' '}
                      <span className="font-mono font-medium">
                        {formatCurrency(summary.optimisedMonthlySpend, currency)}/mo
                      </span>{' '}
                      post-routing spend).
                    </p>
                    <Input
                      id="consult-email"
                      type="email"
                      label="Work Email"
                      placeholder="eng-lead@company.com"
                      error={consultForm.formState.errors.email?.message}
                      {...consultForm.register('email')}
                    />
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => setConsultOpen(false)}
                      >
                        Cancel
                      </Button>
                      <Button type="submit" size="sm" loading={consultLoading}>
                        Confirm Request
                      </Button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        )}
      </>
    )
  }

  if (meterlineTier === 'efficient') {
    return (
      <Card className="border-slate-200 bg-white">
        <CardContent className="p-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl space-y-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-700" />
                <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                  Already Cost-Efficient
                </span>
              </div>
              <h3 className="text-base font-semibold text-slate-900">
                Your current setup is already lean ({formatCurrency(summary.monthlySavings, currency)}
                /mo estimated savings)
              </h3>
              <p className="text-xs leading-relaxed text-slate-600">
                Based on sample rate cards, switching models or adding routing infrastructure right
                now would yield under {formatCurrency(50, currency)}/month in savings. We recommend
                keeping your current stack and monitoring provider price drops.
              </p>
            </div>

            {alertDone ? (
              <div className="flex items-center gap-2 rounded-md border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-medium text-emerald-800">
                <CheckCircle2 className="h-4 w-4" />
                <span>Alert preference recorded (prototype state)</span>
              </div>
            ) : (
              <form
                onSubmit={alertForm.handleSubmit(handlePriceAlert)}
                className="flex w-full max-w-sm flex-col gap-2 sm:flex-row sm:items-start"
              >
                <div className="flex-1">
                  <Input
                    id="price-drop-email"
                    type="email"
                    placeholder="you@company.com"
                    aria-label="Email for price-drop alerts"
                    error={alertForm.formState.errors.email?.message}
                    {...alertForm.register('email')}
                  />
                </div>
                <Button type="submit" variant="secondary" loading={alertLoading} className="shrink-0">
                  <Bell className="h-3.5 w-3.5" />
                  <span>Notify on Price Drops</span>
                </Button>
              </form>
            )}
          </div>
        </CardContent>
      </Card>
    )
  }

  // Intermediate savings ($50 – $1,000 / mo)
  return (
    <Card className="border-slate-200 bg-white">
      <CardContent className="p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-2xl space-y-1.5">
            <Badge variant="neutral">Self-Serve Optimisation Recommended</Badge>
            <h3 className="text-base font-semibold text-slate-900">
              Capture {formatCurrency(summary.monthlySavings, currency)}/mo directly in your
              application code
            </h3>
            <p className="text-xs leading-relaxed text-slate-600">
              Your projected savings fall in the sweet spot for direct engineering wins: start with
              the highest-impact workload above, enable prompt caching headers on repeated system
              prompts, and route async jobs to batch endpoints before evaluating committed
              capacity contracts.
            </p>
          </div>
          <a href="#save-report-section" className="shrink-0">
            <Button variant="secondary" size="sm">
              Save Audit Snapshot
            </Button>
          </a>
        </div>
      </CardContent>
    </Card>
  )
}
