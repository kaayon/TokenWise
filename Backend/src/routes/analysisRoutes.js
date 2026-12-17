import { Router } from 'express'
import { analyzeRequestSchema, validateBody } from '../middleware/validate.js'
import { analyzeWorkloads } from '../services/costAnalysisEngine.js'

export const analysisRouter = Router()

analysisRouter.post('/run', validateBody(analyzeRequestSchema), (req, res) => {
  const result = analyzeWorkloads(req.validatedBody.workloads)
  res.json(result)
})
