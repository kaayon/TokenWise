import { useEffect, useMemo, useState } from 'react'
import { SAMPLE_REPORTS } from '../data/mockReports'
import { DEFAULT_WORKLOADS } from '../data/mockWorkloads'
import { analyzeWorkloads } from '../utils/calculations'
import { readStorage, writeStorage } from '../utils/storage'
import { WorkloadContext } from './contextObjects'

export function WorkloadProvider({ children }) {
  const [workloads, setWorkloads] = useState(() =>
    readStorage('workloads', DEFAULT_WORKLOADS),
  )

  const [savedReports, setSavedReports] = useState(() =>
    readStorage('reports', SAMPLE_REPORTS),
  )

  const [lastAnalysis, setLastAnalysis] = useState(() => {
    const stored = readStorage('last_analysis', null)
    if (stored) return stored
    return analyzeWorkloads(DEFAULT_WORKLOADS)
  })

  const [hasRunUserAnalysis, setHasRunUserAnalysis] = useState(() =>
    readStorage('has_run_analysis', false),
  )

  useEffect(() => {
    writeStorage('workloads', workloads)
  }, [workloads])

  useEffect(() => {
    writeStorage('reports', savedReports)
  }, [savedReports])

  useEffect(() => {
    if (lastAnalysis) {
      writeStorage('last_analysis', lastAnalysis)
    }
  }, [lastAnalysis])

  useEffect(() => {
    writeStorage('has_run_analysis', hasRunUserAnalysis)
  }, [hasRunUserAnalysis])

  const livePreviewSummary = useMemo(() => analyzeWorkloads(workloads), [workloads])

  const addSavedReport = (report) => {
    setSavedReports((prev) => [report, ...prev])
  }

  const getReportById = (reportId) => {
    return savedReports.find((r) => r.id === reportId) || null
  }

  const resetAllWorkspaceData = () => {
    setWorkloads(DEFAULT_WORKLOADS)
    setSavedReports(SAMPLE_REPORTS)
    const freshAnalysis = analyzeWorkloads(DEFAULT_WORKLOADS)
    setLastAnalysis(freshAnalysis)
    setHasRunUserAnalysis(false)
  }

  return (
    <WorkloadContext.Provider
      value={{
        workloads,
        setWorkloads,
        lastAnalysis,
        setLastAnalysis,
        hasRunUserAnalysis,
        setHasRunUserAnalysis,
        livePreviewSummary,
        savedReports,
        addSavedReport,
        getReportById,
        resetAllWorkspaceData,
      }}
    >
      {children}
    </WorkloadContext.Provider>
  )
}
