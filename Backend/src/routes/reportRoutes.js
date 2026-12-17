import { Router } from 'express'
import { createReportSchema, emailSchema, validateBody } from '../middleware/validate.js'
import {
  createReport,
  getPublicReportById,
  listReports,
  recordConsultationRequest,
  recordPriceAlert,
} from '../services/reportStore.js'

export const reportRouter = Router()

reportRouter.get('/reports', (req, res) => {
  res.json({
    isPrototypeStore: true,
    reports: listReports(),
  })
})

reportRouter.post('/reports', validateBody(createReportSchema), (req, res) => {
  const report = createReport(req.validatedBody)
  res.status(201).json({
    report,
    prototypeNotice:
      'Snapshot stored in backend prototype memory. Connect PostgreSQL/CRM integrations for durable storage and email delivery.',
  })
})

reportRouter.get('/reports/public/:id', (req, res) => {
  const report = getPublicReportById(req.params.id)
  if (!report) {
    return res.status(404).json({ error: 'Report not found' })
  }
  return res.json({ report })
})

reportRouter.post('/leads/alerts', validateBody(emailSchema), (req, res) => {
  const result = recordPriceAlert(req.validatedBody)
  res.status(201).json({
    ...result,
    prototypeNotice:
      'Price-drop alert preference recorded in backend prototype memory. Email notifications are not wired yet.',
  })
})

reportRouter.post('/leads/consultation', validateBody(emailSchema), (req, res) => {
  const result = recordConsultationRequest(req.validatedBody)
  res.status(201).json({
    ...result,
    prototypeNotice:
      'Consultation request recorded in backend prototype memory. Connect CRM/scheduling webhook in production.',
  })
})
