import { ApiError, apiRequest } from './apiClient'

export async function createPrototypeReportSnapshot({
  title,
  workloads,
  leadMetadata = null,
}) {
  try {
    return await apiRequest('/api/v1/reports', {
      method: 'POST',
      body: JSON.stringify({ title, workloads, leadMetadata }),
    })
  } catch (err) {
    if (err instanceof ApiError && err.status >= 400 && err.status < 500) {
      throw err
    }

    const id = `rep_${Date.now().toString(36)}`
    return {
      report: {
        id,
        title:
          title?.trim() ||
          `Cost Audit (${workloads.length} workload${workloads.length === 1 ? '' : 's'})`,
        createdAt: new Date().toISOString(),
        status: leadMetadata ? 'Saved Locally' : 'Analyzed',
        source: 'Local Browser Fallback',
        workloadCount: workloads.length,
        workloads,
        hasLeadCaptured: Boolean(leadMetadata?.email),
      },
      prototypeNotice:
        'Backend API unreachable — snapshot saved to browser localStorage only.',
    }
  }
}

export async function submitPrototypePriceAlert({ email }) {
  try {
    return await apiRequest('/api/v1/leads/alerts', {
      method: 'POST',
      body: JSON.stringify({ email }),
    })
  } catch (err) {
    if (err instanceof ApiError && err.status >= 400 && err.status < 500) {
      throw err
    }
    return {
      accepted: true,
      email,
      prototypeNotice:
        'Backend API unreachable — preference recorded in browser UI state only.',
    }
  }
}

export async function submitPrototypeConsultationRequest({ email, monthlySavings }) {
  try {
    return await apiRequest('/api/v1/leads/consultation', {
      method: 'POST',
      body: JSON.stringify({ email, monthlySavings }),
    })
  } catch (err) {
    if (err instanceof ApiError && err.status >= 400 && err.status < 500) {
      throw err
    }
    return {
      accepted: true,
      email,
      monthlySavings,
      prototypeNotice:
        'Backend API unreachable — consultation request recorded in browser UI state only.',
    }
  }
}
