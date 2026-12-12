import { MessageSquareText, SlidersHorizontal } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { Badge } from '../../components/common/Badge'
import { PageHeader } from '../../components/common/PageHeader'
import { PrototypeBanner } from '../../components/common/PrototypeBanner'
import { PlainEnglishIntake } from '../../components/forms/PlainEnglishIntake'
import { WorkloadManualBuilder } from '../../components/forms/WorkloadManualBuilder'
import { usePreferences } from '../../hooks/usePreferences'
import { useWorkloads } from '../../hooks/useWorkloads'
import { runCostAnalysis } from '../../services/analysisService'

export function CostAnalyzerPage() {
  const navigate = useNavigate()
  const { preferences } = usePreferences()
  const {
    workloads,
    setWorkloads,
    setLastAnalysis,
    setHasRunUserAnalysis,
  } = useWorkloads()

  const [mode, setMode] = useState('manual')
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const handleRunAnalysis = async (submittedWorkloads) => {
    setIsAnalyzing(true)
    try {
      const analysis = await runCostAnalysis(submittedWorkloads)
      setLastAnalysis(analysis)
      setHasRunUserAnalysis(true)
      toast.success('Cost analysis complete')
      navigate('/app/results')
    } catch (err) {
      toast.error(err.message || 'Analysis failed')
    } finally {
      setIsAnalyzing(false)
    }
  }

  const handleAddExtractedWorkload = (newWorkload) => {
    setWorkloads((prev) => [...prev, newWorkload])
    setMode('manual')
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Cost Analyzer"
        description="Configure your LLM workloads manually or describe them in plain English to generate a sequential savings model."
        actions={
          <Badge variant="neutral">
            {workloads.length} workload{workloads.length === 1 ? '' : 's'} configured
          </Badge>
        }
      />

      {preferences.showSamplePricingBadge && (
        <PrototypeBanner
          title="Sample Pricing & Local Storage"
          message="Pricing calculations use sample placeholder rates per 1M tokens. Your workload edits are saved automatically in browser localStorage with zero server retention."
        />
      )}

      {/* Mode Switcher */}
      <div
        className="inline-flex rounded-lg border border-slate-200 bg-white p-1 shadow-2xs"
        role="tablist"
        aria-label="Workload entry mode"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'manual'}
          onClick={() => setMode('manual')}
          className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-xs font-medium transition-colors ${
            mode === 'manual'
              ? 'bg-slate-900 text-white'
              : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
          }`}
        >
          <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Manual Configuration</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={mode === 'describe'}
          onClick={() => setMode('describe')}
          className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-xs font-medium transition-colors ${
            mode === 'describe'
              ? 'bg-slate-900 text-white'
              : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
          }`}
        >
          <MessageSquareText className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Describe Your Workload</span>
        </button>
      </div>

      {mode === 'manual' ? (
        <WorkloadManualBuilder
          workloads={workloads}
          onSyncWorkloads={setWorkloads}
          onRunAnalysis={handleRunAnalysis}
          isAnalyzing={isAnalyzing}
        />
      ) : (
        <PlainEnglishIntake onAddExtractedWorkload={handleAddExtractedWorkload} />
      )}
    </div>
  )
}
