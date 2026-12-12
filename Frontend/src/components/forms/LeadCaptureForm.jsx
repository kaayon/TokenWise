import { zodResolver } from '@hookform/resolvers/zod'
import { CheckCircle2, ExternalLink, Lock, Save } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import { SPEND_RANGES } from '../../constants/providers'
import { createPrototypeReportSnapshot } from '../../services/reportService'
import { leadCaptureSchema } from '../../utils/validation'
import { Button } from '../common/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../common/Card'
import { Input } from '../common/Input'
import { Select } from '../common/Select'

export function LeadCaptureForm({ workloads, onReportSaved }) {
  const [saving, setSaving] = useState(false)
  const [savedReportId, setSavedReportId] = useState(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(leadCaptureSchema),
    defaultValues: {
      email: '',
      companyName: '',
      jobRole: '',
      monthlySpendRange: '',
      reportTitle: '',
    },
  })

  const onSubmit = async (values) => {
    setSaving(true)
    try {
      const { report, prototypeNotice } = await createPrototypeReportSnapshot({
        title: values.reportTitle,
        workloads,
        leadMetadata: {
          email: values.email,
          companyName: values.companyName,
          jobRole: values.jobRole,
          monthlySpendRange: values.monthlySpendRange,
        },
      })
      onReportSaved(report)
      setSavedReportId(report.id)
      toast.success('Prototype report snapshot saved locally')
      toast.info(prototypeNotice, { duration: 5000 })
    } catch (err) {
      toast.error(err.message || 'Could not save report snapshot')
    } finally {
      setSaving(false)
    }
  }

  return (
    <Card id="save-report-section">
      <CardHeader>
        <CardTitle>Save & Share Your Analysis Report</CardTitle>
        <CardDescription>
          Generate a shareable summary URL and store this snapshot in your Reports history.
        </CardDescription>
      </CardHeader>

      <CardContent>
        {savedReportId ? (
          <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 p-5">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
              <div className="space-y-2">
                <h4 className="text-sm font-semibold text-slate-900">
                  Report Snapshot Saved Locally
                </h4>
                <p className="text-xs leading-relaxed text-slate-600">
                  Your report is available in the Reports history and via its public shareable
                  URL (with all contact fields excluded). Note: In this frontend prototype,
                  reports are stored in browser localStorage and email delivery is not active.
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <Link to={`/r/${savedReportId}`}>
                    <Button size="sm" variant="primary">
                      <ExternalLink className="h-3.5 w-3.5" />
                      Open Shareable Report
                    </Button>
                  </Link>
                  <Link to="/app/reports">
                    <Button size="sm" variant="secondary">
                      View All Reports
                    </Button>
                  </Link>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setSavedReportId(null)}
                  >
                    Save Another Copy
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Input
                id="lead-email"
                type="email"
                label="Work Email Address *"
                placeholder="alex@company.com"
                error={errors.email?.message}
                {...register('email')}
              />

              <Input
                id="lead-report-title"
                label="Report Title (Optional)"
                placeholder="e.g. Q4 Core API Cost Audit"
                error={errors.reportTitle?.message}
                {...register('reportTitle')}
              />

              <Input
                id="lead-company"
                label="Company Name (Optional)"
                placeholder="Acme Systems Inc."
                error={errors.companyName?.message}
                {...register('companyName')}
              />

              <Input
                id="lead-role"
                label="Job Role (Optional)"
                placeholder="VP Engineering / Staff ML Engineer"
                error={errors.jobRole?.message}
                {...register('jobRole')}
              />
            </div>

            <div className="max-w-md">
              <Select
                id="lead-spend-range"
                label="Monthly LLM Spend Range (Optional)"
                options={[
                  { value: '', label: 'Select spend range (optional)' },
                  ...SPEND_RANGES.map((r) => ({ value: r, label: r })),
                ]}
                {...register('monthlySpendRange')}
              />
            </div>

            <div className="flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-2 text-xs text-slate-500">
                <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                <span>
                  Privacy assurance: We never expose email or company details on shareable report
                  links. Frontend prototype saves locally only.
                </span>
              </div>

              <Button type="submit" variant="primary" loading={saving} className="shrink-0">
                <Save className="h-4 w-4" />
                <span>{saving ? 'Saving Snapshot...' : 'Save My Report'}</span>
              </Button>
            </div>
          </form>
        )}
      </CardContent>
    </Card>
  )
}
