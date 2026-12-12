import { useContext } from 'react'
import { WorkloadContext } from '../context/contextObjects'

export function useWorkloads() {
  const ctx = useContext(WorkloadContext)
  if (!ctx) {
    throw new Error('useWorkloads must be used within WorkloadProvider')
  }
  return ctx
}
