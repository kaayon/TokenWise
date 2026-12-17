import assert from 'node:assert/strict'
import test from 'node:test'
import { createApp } from '../src/app.js'
import { SAMPLE_REPORTS } from '../src/data/sampleReports.js'

test('Backend API routes respond cleanly end-to-end', async () => {
  const app = createApp()
  const server = await new Promise((resolve) => {
    const srv = app.listen(0, () => resolve(srv))
  })

  try {
    const { port } = server.address()
    const base = `http://127.0.0.1:${port}`

    const health = await fetch(`${base}/api/health`).then((r) => r.json())
    assert.equal(health.status, 'ok')

    const pricing = await fetch(`${base}/api/v1/pricing`).then((r) => r.json())
    assert.equal(pricing.isSamplePricing, true)
    assert.ok(pricing.count >= 15)

    const extracted = await fetch(`${base}/api/v1/workloads/extract`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        description:
          'We send 1.2M monthly requests to GPT-4o with 2000 input tokens and 300 output tokens.',
      }),
    }).then((r) => r.json())
    assert.equal(extracted.fields.provider.value, 'openai')

    const analysis = await fetch(`${base}/api/v1/analysis/run`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ workloads: SAMPLE_REPORTS[0].workloads }),
    }).then((r) => r.json())
    assert.equal(analysis.source, 'backend-api')
    assert.ok(analysis.summary.monthlySavings > 0)

    const publicRep = await fetch(`${base}/api/v1/reports/public/rep_saas_q4_audit`).then((r) =>
      r.json(),
    )
    assert.equal(publicRep.report.id, 'rep_saas_q4_audit')
  } finally {
    await new Promise((resolve) => server.close(resolve))
  }
})
