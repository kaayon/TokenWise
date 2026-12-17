import { SAMPLE_REPORTS } from '../data/sampleReports.js'
import { analyzeWorkloads } from './costAnalysisEngine.js'

/**
 * In-memory prototype store seeded with sample reports.
 * Replace with PostgreSQL / Prisma / Drizzle persistence in production.
 * Public projection explicitly omits all lead/contact metadata.
 */
const reports = [...SAMPLE_REPORTS]
const leads = []
const priceAlerts = []
const consultations = []

function toPublicReport(report) {
  const analysis = analyzeWorkloads(report.workloads || [])
  return {
    id: report.id,
    title: report.title,
    createdAt: report.createdAt,
    status: report.status,
    source: report.source,
    workloadCount: report.workloadCount,
    workloads: report.workloads,
    analysis,
  }
}

export function listReports() {
  return reports.map((r) => {
    const analysis = analyzeWorkloads(r.workloads || [])
    return {
      id: r.id,
      title: r.title,
      createdAt: r.createdAt,
      status: r.status,
      source: r.source,
      workloadCount: r.workloadCount,
      workloads: r.workloads,
      summary: analysis.summary,
    }
  })
}

export function getPublicReportById(id) {
  const found = reports.find((r) => r.id === id)
  return found ? toPublicReport(found) : null
}

export function createReport({ title, workloads, leadMetadata = null }) {
  const id = `rep_${Date.now().toString(36)}`
  const report = {
    id,
    title:
      title?.trim() ||
      `Cost Audit (${workloads.length} workload${workloads.length === 1 ? '' : 's'})`,
    createdAt: new Date().toISOString(),
    status: leadMetadata?.email ? 'Saved' : 'Analyzed',
    source: 'Backend Prototype Store',
    workloadCount: workloads.length,
    workloads,
  }
  reports.unshift(report)

  if (leadMetadata?.email) {
    leads.push({
      id: `lead_${Date.now().toString(36)}`,
      reportId: id,
      ...leadMetadata,
      createdAt: new Date().toISOString(),
    })
  }

  return toPublicReport(report)
}

export function recordPriceAlert({ email }) {
  const entry = {
    id: `alert_${Date.now().toString(36)}`,
    email,
    createdAt: new Date().toISOString(),
  }
  priceAlerts.push(entry)
  return { accepted: true, id: entry.id, email: entry.email }
}

export function recordConsultationRequest({ email, monthlySavings }) {
  const entry = {
    id: `consult_${Date.now().toString(36)}`,
    email,
    monthlySavings: Number(monthlySavings) || 0,
    createdAt: new Date().toISOString(),
  }
  consultations.push(entry)
  return { accepted: true, id: entry.id, email: entry.email }
}
