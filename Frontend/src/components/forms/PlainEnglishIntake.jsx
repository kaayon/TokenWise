import { AlertCircle, CheckCircle2, Plus, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import {
  PROVIDERS,
  QUALITY_REQUIREMENTS,
  WORKLOAD_TYPES,
} from '../../constants/providers'
import { getModelsByProviderGroup } from '../../data/mockPricingCatalog'
import { PLAIN_ENGLISH_EXAMPLES } from '../../data/mockWorkloads'
import { extractWorkloadFromDescription } from '../../services/extractionService'
import { Badge } from '../common/Badge'
import { Button } from '../common/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../common/Card'
import { Input } from '../common/Input'
import { PrototypeBanner } from '../common/PrototypeBanner'
import { Select } from '../common/Select'
import { Textarea } from '../common/Textarea'

const MAX_CHARS = 1500

export function PlainEnglishIntake({ onAddExtractedWorkload }) {
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [extracted, setExtracted] = useState(null)

  const handleExtract = async () => {
    setError('')
    setLoading(true)
    try {
      const result = await extractWorkloadFromDescription(description)
      setExtracted(result)
      toast.success('Workload fields extracted for review')
    } catch (err) {
      setError(err.message || 'Unable to extract workload parameters.')
    } finally {
      setLoading(false)
    }
  }

  const updateExtractedField = (key, value) => {
    setExtracted((prev) => {
      if (!prev) return prev
      const nextFields = {
        ...prev.fields,
        [key]: { value, status: 'confirmed' },
      }
      if (key === 'provider') {
        const models = getModelsByProviderGroup(value)
        if (models.length > 0) {
          nextFields.modelId = { value: models[0].id, status: 'confirmed' }
        }
      }
      return {
        ...prev,
        fields: nextFields,
      }
    })
  }

  const confirmAllInferred = () => {
    setExtracted((prev) => {
      if (!prev) return prev
      const nextFields = {}
      for (const [k, obj] of Object.entries(prev.fields)) {
        nextFields[k] = { ...obj, status: 'confirmed' }
      }
      return { ...prev, fields: nextFields }
    })
    toast.success('All inferred values marked as confirmed')
  }

  const handleAddToAnalyzer = () => {
    if (!extracted) return
    const f = extracted.fields
    const newWorkload = {
      id: `wl-${Date.now().toString(36)}`,
      name: String(f.name.value || 'Extracted Workload').trim(),
      provider: f.provider.value,
      modelId: f.modelId.value,
      monthlyRequests: Math.max(1, Number(f.monthlyRequests.value) || 1),
      avgInputTokens: Math.max(1, Number(f.avgInputTokens.value) || 1),
      avgOutputTokens: Math.max(1, Number(f.avgOutputTokens.value) || 1),
      workloadType: f.workloadType.value,
      qualityRequirement: f.qualityRequirement.value,
      repeatedInputPct: Math.min(100, Math.max(0, Number(f.repeatedInputPct.value) || 0)),
      batchEligiblePct: Math.min(100, Math.max(0, Number(f.batchEligiblePct.value) || 0)),
    }
    onAddExtractedWorkload(newWorkload)
    toast.success(`Added "${newWorkload.name}" to configured workloads`)
  }

  const renderFieldStatusBadge = (fieldKey) => {
    const status = extracted?.fields?.[fieldKey]?.status
    return status === 'confirmed' ? (
      <Badge variant="success">Confirmed</Badge>
    ) : (
      <Badge variant="warning">Inferred</Badge>
    )
  }

  const providerModels = extracted
    ? getModelsByProviderGroup(extracted.fields.provider.value)
    : []

  const inferredCount = extracted
    ? Object.values(extracted.fields).filter((item) => item.status === 'inferred').length
    : 0

  return (
    <div className="space-y-6">
      <PrototypeBanner
        title="Frontend Prototype Parser"
        message="This intake screen uses a deterministic client-side keyword parser to demonstrate the structured extraction workflow. Connect an LLM extraction endpoint in services/extractionService.js for production NLP parsing."
      />

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Describe your AI workload.</CardTitle>
          <CardDescription>
            Tell us how your application uses language models. We&apos;ll convert your
            description into structured workload information.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Example descriptions */}
          <div>
            <span className="block text-xs font-medium text-slate-600 mb-2">
              Load an example description:
            </span>
            <div className="flex flex-wrap gap-2">
              {PLAIN_ENGLISH_EXAMPLES.map((ex) => (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => {
                    setDescription(ex.text)
                    setError('')
                  }}
                  className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:border-slate-300 hover:bg-slate-100 transition-colors"
                >
                  {ex.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <Textarea
              id="plain-english-workload"
              rows={5}
              maxLength={MAX_CHARS}
              value={description}
              onChange={(e) => {
                setDescription(e.target.value)
                if (error) setError('')
              }}
              placeholder="Example: We process ~1.5M customer support queries a month using GPT-4o. Each request includes a 2,000-token policy prompt that repeats on every call, plus ~350 output tokens. Latency is real-time so batching isn't possible..."
              aria-label="Workload description"
            />
            <div className="mt-1.5 flex items-center justify-between text-xs text-slate-500">
              <span>Include provider/model, monthly volume, token sizes, or batch constraints.</span>
              <span className="font-mono tabular-nums">
                {description.length} / {MAX_CHARS}
              </span>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-md border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => {
                setDescription('')
                setExtracted(null)
                setError('')
              }}
              disabled={!description && !extracted}
            >
              Clear
            </Button>
            <Button
              type="button"
              variant="primary"
              onClick={handleExtract}
              loading={loading}
              disabled={!description.trim()}
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>{loading ? 'Extracting Parameters...' : 'Extract Workload'}</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Extracted Workload Review Panel */}
      {extracted && (
        <Card className="border-slate-300">
          <CardHeader
            actions={
              <div className="flex items-center gap-2">
                {inferredCount > 0 && (
                  <Button variant="secondary" size="sm" onClick={confirmAllInferred}>
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" />
                    Mark All Confirmed
                  </Button>
                )}
                <Button variant="primary" size="sm" onClick={handleAddToAnalyzer}>
                  <Plus className="h-3.5 w-3.5" />
                  Add to Cost Analyzer
                </Button>
              </div>
            }
          >
            <div className="flex flex-wrap items-center gap-2">
              <CardTitle>Extracted Workload Review</CardTitle>
              <Badge variant={inferredCount === 0 ? 'success' : 'warning'}>
                {inferredCount === 0
                  ? 'All Fields Confirmed'
                  : `${inferredCount} Inferred Field${inferredCount === 1 ? '' : 's'} to Review`}
              </Badge>
            </div>
            <CardDescription>
              Edit any parameter below before adding it to your workload list. Editing a field
              marks it as user-confirmed.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-5">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div>
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-700">Workload Name</span>
                  {renderFieldStatusBadge('name')}
                </div>
                <Input
                  id="ext-name"
                  value={extracted.fields.name.value}
                  onChange={(e) => updateExtractedField('name', e.target.value)}
                />
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-700">Extracted Provider</span>
                  {renderFieldStatusBadge('provider')}
                </div>
                <Select
                  id="ext-provider"
                  value={extracted.fields.provider.value}
                  onChange={(e) => updateExtractedField('provider', e.target.value)}
                  options={PROVIDERS.map((p) => ({ value: p.id, label: p.name }))}
                />
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-700">Extracted Model</span>
                  {renderFieldStatusBadge('modelId')}
                </div>
                <Select
                  id="ext-model"
                  value={extracted.fields.modelId.value}
                  onChange={(e) => updateExtractedField('modelId', e.target.value)}
                  options={providerModels.map((m) => ({ value: m.id, label: m.name }))}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div>
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-700">
                    Estimated Request Volume
                  </span>
                  {renderFieldStatusBadge('monthlyRequests')}
                </div>
                <Input
                  id="ext-requests"
                  type="number"
                  min="1"
                  rightAddon="req/mo"
                  value={extracted.fields.monthlyRequests.value}
                  onChange={(e) => updateExtractedField('monthlyRequests', e.target.value)}
                />
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-700">
                    Estimated Input Tokens
                  </span>
                  {renderFieldStatusBadge('avgInputTokens')}
                </div>
                <Input
                  id="ext-input"
                  type="number"
                  min="1"
                  rightAddon="tok"
                  value={extracted.fields.avgInputTokens.value}
                  onChange={(e) => updateExtractedField('avgInputTokens', e.target.value)}
                />
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-700">
                    Estimated Output Tokens
                  </span>
                  {renderFieldStatusBadge('avgOutputTokens')}
                </div>
                <Input
                  id="ext-output"
                  type="number"
                  min="1"
                  rightAddon="tok"
                  value={extracted.fields.avgOutputTokens.value}
                  onChange={(e) => updateExtractedField('avgOutputTokens', e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              <div>
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-700">Task Type</span>
                  {renderFieldStatusBadge('workloadType')}
                </div>
                <Select
                  id="ext-type"
                  value={extracted.fields.workloadType.value}
                  onChange={(e) => updateExtractedField('workloadType', e.target.value)}
                  options={WORKLOAD_TYPES.map((t) => ({ value: t.id, label: t.label }))}
                />
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-700">Quality Requirement</span>
                  {renderFieldStatusBadge('qualityRequirement')}
                </div>
                <Select
                  id="ext-quality"
                  value={extracted.fields.qualityRequirement.value}
                  onChange={(e) => updateExtractedField('qualityRequirement', e.target.value)}
                  options={QUALITY_REQUIREMENTS.map((q) => ({ value: q.id, label: q.label }))}
                />
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-700">Repeated Input %</span>
                  {renderFieldStatusBadge('repeatedInputPct')}
                </div>
                <Input
                  id="ext-repeat"
                  type="number"
                  min="0"
                  max="100"
                  rightAddon="%"
                  value={extracted.fields.repeatedInputPct.value}
                  onChange={(e) => updateExtractedField('repeatedInputPct', e.target.value)}
                />
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-700">Batch Eligibility %</span>
                  {renderFieldStatusBadge('batchEligiblePct')}
                </div>
                <Input
                  id="ext-batch"
                  type="number"
                  min="0"
                  max="100"
                  rightAddon="%"
                  value={extracted.fields.batchEligiblePct.value}
                  onChange={(e) => updateExtractedField('batchEligiblePct', e.target.value)}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
