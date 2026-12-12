import { zodResolver } from '@hookform/resolvers/zod'
import {
  AlertCircle,
  ArrowRight,
  Copy,
  Layers,
  Plus,
  RotateCcw,
  Save,
  Trash2,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useFieldArray, useForm, useWatch } from 'react-hook-form'
import { toast } from 'sonner'
import {
  PROVIDERS,
  QUALITY_REQUIREMENTS,
  WORKLOAD_TYPES,
} from '../../constants/providers'
import { usePreferences } from '../../hooks/usePreferences'
import { getModelById, getModelsByProviderGroup } from '../../data/mockPricingCatalog'
import { DEFAULT_WORKLOADS, EMPTY_WORKLOAD_TEMPLATE } from '../../data/mockWorkloads'
import { analyzeWorkloads } from '../../utils/calculations'
import { formatCurrency, formatNumber, formatTokens } from '../../utils/formatters'
import { workloadsCollectionSchema } from '../../utils/validation'
import { Badge } from '../common/Badge'
import { Button } from '../common/Button'
import { Card, CardContent, CardHeader, CardTitle } from '../common/Card'
import { ConfirmDialog } from '../common/ConfirmDialog'
import { EmptyState } from '../common/EmptyState'
import { Input } from '../common/Input'
import { Select } from '../common/Select'

function WorkloadRowCard({
  index,
  register,
  control,
  setValue,
  errors,
  onDuplicate,
  onRemove,
  canRemove,
  currency,
}) {
  const row = useWatch({ control, name: `workloads.${index}` }) || {}
  const providerModels = useMemo(
    () => getModelsByProviderGroup(row.provider || 'openai'),
    [row.provider],
  )
  const selectedModel = useMemo(
    () => getModelById(row.modelId),
    [row.modelId],
  )
  const providerMeta = useMemo(
    () => PROVIDERS.find((p) => p.id === row.provider) || PROVIDERS[0],
    [row.provider],
  )

  const rowPreview = useMemo(() => {
    const reqs = Number(row.monthlyRequests) || 0
    const inTok = Number(row.avgInputTokens) || 0
    const outTok = Number(row.avgOutputTokens) || 0
    const monthlyInput = reqs * inTok
    const monthlyOutput = reqs * outTok
    const estCost =
      (monthlyInput / 1_000_000) * selectedModel.inputPer1M +
      (monthlyOutput / 1_000_000) * selectedModel.outputPer1M
    return {
      monthlyInput,
      monthlyOutput,
      estCost,
    }
  }, [row.monthlyRequests, row.avgInputTokens, row.avgOutputTokens, selectedModel])

  const rowErrors = errors?.workloads?.[index] || {}

  const handleProviderChange = (e) => {
    const nextProvider = e.target.value
    setValue(`workloads.${index}.provider`, nextProvider, { shouldValidate: true })
    const nextModels = getModelsByProviderGroup(nextProvider)
    if (nextModels.length > 0) {
      setValue(`workloads.${index}.modelId`, nextModels[0].id, { shouldValidate: true })
    }
  }

  return (
    <Card className="overflow-visible">
      <CardHeader
        className="bg-slate-50/70"
        actions={
          <div className="flex items-center gap-1.5">
            <Button
              variant="ghost"
              size="xs"
              onClick={() => onDuplicate(index)}
              title="Duplicate workload"
            >
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Duplicate</span>
            </Button>
            <Button
              variant="ghost"
              size="xs"
              onClick={() => onRemove(index)}
              disabled={!canRemove}
              title={canRemove ? 'Remove workload' : 'At least one workload is required'}
              className="text-slate-500 hover:text-red-600"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Remove</span>
            </Button>
          </div>
        }
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-slate-900 font-mono text-[11px] font-semibold text-white">
            {index + 1}
          </span>
          <CardTitle>{row.name?.trim() || `Workload #${index + 1}`}</CardTitle>
          <Badge variant="outline">
            {providerMeta.shortName} · {selectedModel.name.replace(' (Sample)', '')}
          </Badge>
          <span className="ml-auto font-mono text-xs font-medium text-slate-700 tabular-nums">
            Est. baseline: {formatCurrency(rowPreview.estCost, currency)}/mo
          </span>
        </div>
      </CardHeader>

      <CardContent className="space-y-5">
        {/* Section 1: Basic Information */}
        <div>
          <div className="mb-3 flex items-center justify-between">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Basic Information
            </h4>
            <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
              <span>
                Sample rate: {formatCurrency(selectedModel.inputPer1M, currency)}/1M in ·{' '}
                {formatCurrency(selectedModel.outputPer1M, currency)}/1M out
              </span>
              {selectedModel.cachedInputPer1M !== null ? (
                <Badge variant="success">Prompt Caching</Badge>
              ) : (
                <Badge variant="neutral">No Cache Tier</Badge>
              )}
              {selectedModel.batchAvailable ? (
                <Badge variant="success">Batch -{selectedModel.batchDiscountPct}%</Badge>
              ) : (
                <Badge variant="neutral">No Batch API</Badge>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <Input
              id={`wl-name-${index}`}
              label="Workload Name"
              placeholder="e.g. Customer Support RAG"
              error={rowErrors.name?.message}
              {...register(`workloads.${index}.name`)}
            />

            <Select
              id={`wl-provider-${index}`}
              label="Current Provider"
              value={row.provider || 'openai'}
              onChange={handleProviderChange}
              error={rowErrors.provider?.message}
              options={PROVIDERS.map((p) => ({ value: p.id, label: p.name }))}
            />

            <Select
              id={`wl-model-${index}`}
              label="Current Model"
              error={rowErrors.modelId?.message}
              options={providerModels.map((m) => ({
                value: m.id,
                label: `${m.name} ($${m.inputPer1M}/$${m.outputPer1M} per 1M)`,
              }))}
              {...register(`workloads.${index}.modelId`)}
            />
          </div>
        </div>

        {/* Section 2: Usage Information */}
        <div className="border-t border-slate-100 pt-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Usage Volume
            </h4>
            <span className="font-mono text-[11px] text-slate-500 tabular-nums">
              Monthly volume: {formatTokens(rowPreview.monthlyInput)} input ·{' '}
              {formatTokens(rowPreview.monthlyOutput)} output tokens
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <Input
              id={`wl-requests-${index}`}
              type="number"
              min="1"
              step="1"
              label="Monthly API Requests"
              tooltip="Total number of completion or chat API calls sent for this workload in a typical 30-day month."
              error={rowErrors.monthlyRequests?.message}
              rightAddon="req/mo"
              {...register(`workloads.${index}.monthlyRequests`)}
            />

            <Input
              id={`wl-in-tokens-${index}`}
              type="number"
              min="1"
              step="1"
              label="Avg Input Tokens / Request"
              tooltip="Average prompt length per call including system prompt, RAG context, few-shot examples, and user message."
              error={rowErrors.avgInputTokens?.message}
              rightAddon="tok"
              {...register(`workloads.${index}.avgInputTokens`)}
            />

            <Input
              id={`wl-out-tokens-${index}`}
              type="number"
              min="1"
              step="1"
              label="Avg Output Tokens / Request"
              tooltip="Average generated completion tokens returned per call. Output tokens typically cost 3x–5x more than input tokens."
              error={rowErrors.avgOutputTokens?.message}
              rightAddon="tok"
              {...register(`workloads.${index}.avgOutputTokens`)}
            />
          </div>
        </div>

        {/* Section 3: Classification, Quality & Optimisation */}
        <div className="border-t border-slate-100 pt-4">
          <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Classification & Optimisation Eligibility
          </h4>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Select
              id={`wl-type-${index}`}
              label="Workload Classification"
              error={rowErrors.workloadType?.message}
              options={WORKLOAD_TYPES.map((t) => ({ value: t.id, label: t.label }))}
              {...register(`workloads.${index}.workloadType`)}
            />

            <Select
              id={`wl-quality-${index}`}
              label="Quality Requirement"
              tooltip="Controls which model tiers Meterline considers when recommending alternatives."
              error={rowErrors.qualityRequirement?.message}
              options={QUALITY_REQUIREMENTS.map((q) => ({ value: q.id, label: q.label }))}
              {...register(`workloads.${index}.qualityRequirement`)}
            />

            <Input
              id={`wl-repeat-${index}`}
              type="number"
              min="0"
              max="100"
              step="1"
              label="Repeated Input Tokens"
              tooltip="Percentage of input tokens shared across requests (e.g. system instructions, schemas, static RAG docs) eligible for prompt caching."
              error={rowErrors.repeatedInputPct?.message}
              rightAddon="%"
              {...register(`workloads.${index}.repeatedInputPct`)}
            />

            <Input
              id={`wl-batch-${index}`}
              type="number"
              min="0"
              max="100"
              step="1"
              label="24h Batch Eligible"
              tooltip="Percentage of requests that are asynchronous and can wait up to 24 hours via provider Batch APIs for up to 50% lower rates."
              error={rowErrors.batchEligiblePct?.message}
              rightAddon="%"
              {...register(`workloads.${index}.batchEligiblePct`)}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export function WorkloadManualBuilder({
  workloads,
  onSyncWorkloads,
  onRunAnalysis,
  isAnalyzing = false,
}) {
  const { preferences } = usePreferences()
  const [confirmResetOpen, setConfirmResetOpen] = useState(false)

  const {
    register,
    control,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isDirty },
  } = useForm({
    resolver: zodResolver(workloadsCollectionSchema),
    defaultValues: { workloads },
    mode: 'onBlur',
  })

  // Keep form synced when workloads change externally (e.g. Plain-English intake adds a row)
  useEffect(() => {
    reset({ workloads })
  }, [workloads, reset])

  const { fields, append, remove, insert } = useFieldArray({
    control,
    name: 'workloads',
  })

  const rawWatchedWorkloads = useWatch({ control, name: 'workloads' })
  const watchedWorkloads = useMemo(() => rawWatchedWorkloads || [], [rawWatchedWorkloads])

  const liveSummary = useMemo(() => {
    return analyzeWorkloads(watchedWorkloads)
  }, [watchedWorkloads])

  const handleAddRow = () => {
    append({
      ...EMPTY_WORKLOAD_TEMPLATE,
      id: `wl-${Date.now().toString(36)}`,
      name: `Workload #${fields.length + 1}`,
    })
    toast.success('Added new workload row')
  }

  const handleDuplicateRow = (idx) => {
    const source = watchedWorkloads[idx] || fields[idx]
    insert(idx + 1, {
      ...source,
      id: `wl-${Date.now().toString(36)}`,
      name: `${source.name || 'Workload'} (Copy)`,
    })
    toast.success('Duplicated workload')
  }

  const handleRemoveRow = (idx) => {
    if (fields.length <= 1) return
    remove(idx)
    toast.info('Removed workload row')
  }

  const handleSaveLocal = () => {
    onSyncWorkloads(watchedWorkloads)
    reset({ workloads: watchedWorkloads })
    toast.success('Workloads saved locally in your browser')
  }

  const handleResetDefaults = () => {
    onSyncWorkloads(DEFAULT_WORKLOADS)
    reset({ workloads: DEFAULT_WORKLOADS })
    setConfirmResetOpen(false)
    toast.success('Loaded default benchmark workloads')
  }

  const onValidSubmit = (data) => {
    onSyncWorkloads(data.workloads)
    onRunAnalysis(data.workloads)
  }

  const onInvalidSubmit = () => {
    toast.error('Please fix the highlighted validation errors before running analysis.')
  }

  return (
    <form onSubmit={handleSubmit(onValidSubmit, onInvalidSubmit)} className="space-y-6">
      {/* Live configured summary bar */}
      <div className="grid grid-cols-1 gap-3 rounded-lg border border-slate-200 bg-white p-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <span className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
            Configured Workloads
          </span>
          <p className="mt-1 font-mono text-lg font-semibold text-slate-900 tabular-nums">
            {fields.length}
          </p>
        </div>
        <div>
          <span className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
            Total Monthly Requests
          </span>
          <p className="mt-1 font-mono text-lg font-semibold text-slate-900 tabular-nums">
            {formatNumber(liveSummary.summary.totalMonthlyRequests)}
          </p>
        </div>
        <div>
          <span className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
            Est. Current Baseline
          </span>
          <p className="mt-1 font-mono text-lg font-semibold text-slate-900 tabular-nums">
            {formatCurrency(liveSummary.summary.currentMonthlySpend, preferences.currency)}/mo
          </p>
        </div>
        <div>
          <span className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
            Projected Monthly Savings
          </span>
          <p className="mt-1 font-mono text-lg font-semibold text-emerald-700 tabular-nums">
            {formatCurrency(liveSummary.summary.monthlySavings, preferences.currency)}/mo (
            {liveSummary.summary.savingsPct.toFixed(1)}%)
          </p>
        </div>
      </div>

      {errors?.workloads?.message && (
        <div className="flex items-center gap-2 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{errors.workloads.message}</span>
        </div>
      )}

      {/* Workload Rows */}
      {fields.length === 0 ? (
        <EmptyState
          icon={Layers}
          title="No workloads configured"
          description="Add a workload line or load the sample SaaS benchmark to begin."
          action={
            <Button variant="primary" size="sm" onClick={handleAddRow}>
              <Plus className="h-4 w-4" />
              Add First Workload
            </Button>
          }
        />
      ) : (
        <div className="space-y-4">
          {fields.map((field, index) => (
            <WorkloadRowCard
              key={field.id}
              index={index}
              register={register}
              control={control}
              setValue={setValue}
              errors={errors}
              onDuplicate={handleDuplicateRow}
              onRemove={handleRemoveRow}
              canRemove={fields.length > 1}
              currency={preferences.currency}
            />
          ))}
        </div>
      )}

      {/* Action Footer */}
      <div className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <Button type="button" variant="secondary" size="sm" onClick={handleAddRow}>
            <Plus className="h-4 w-4" />
            Add Workload Line
          </Button>
          <Button type="button" variant="secondary" size="sm" onClick={handleSaveLocal}>
            <Save className="h-3.5 w-3.5" />
            {isDirty ? 'Save Progress Locally*' : 'Save Locally'}
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setConfirmResetOpen(true)}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset to Sample
          </Button>
        </div>

        <Button type="submit" variant="primary" size="lg" loading={isAnalyzing}>
          <span>Analyse LLM Costs</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>

      <ConfirmDialog
        open={confirmResetOpen}
        title="Reset workloads to sample benchmark?"
        description="This replaces your current local workload entries with Meterline's 3-workload SaaS sample dataset."
        confirmLabel="Reset Workloads"
        variant="primary"
        onConfirm={handleResetDefaults}
        onCancel={() => setConfirmResetOpen(false)}
      />
    </form>
  )
}
