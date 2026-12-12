import { analyzeWorkloads } from '../utils/calculations'
import { ApiError, apiRequest } from './apiClient'

/**
 * Calls POST /api/v1/analysis/run on the Meterline Backend.
 * Falls back to local calculation only when the backend server is unreachable
 * (network failure / offline preview), preserving 4xx validation errors.
 */
export async function runCostAnalysis(workloads) {
  if (!Array.isArray(workloads) || workloads.length === 0) {
    throw new Error('At least one workload is required to run cost analysis.')
  }

  try {
    return await apiRequest('/api/v1/analysis/run', {
      method: 'POST',
      body: JSON.stringify({ workloads }),
    })
  } catch (err) {
    if (err instanceof ApiError && err.status >= 400 && err.status < 500) {
      throw err
    }
    return {
      ...analyzeWorkloads(workloads),
      source: 'local-fallback',
    }
  }
}
