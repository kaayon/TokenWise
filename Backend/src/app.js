import cors from 'cors'
import express from 'express'
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js'
import { analysisRouter } from './routes/analysisRoutes.js'
import { extractionRouter } from './routes/extractionRoutes.js'
import { pricingRouter } from './routes/pricingRoutes.js'
import { reportRouter } from './routes/reportRoutes.js'

export function createApp() {
  const app = express()

  const allowedOrigin = process.env.CORS_ORIGIN || 'http://localhost:5173'
  app.use(
    cors({
      origin: allowedOrigin,
    }),
  )
  app.use(express.json({ limit: '1mb' }))

  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      service: 'tokenwise-backend',
      timestamp: new Date().toISOString(),
    })
  })

  app.use('/api/v1/analysis', analysisRouter)
  app.use('/api/v1/workloads', extractionRouter)
  app.use('/api/v1/pricing', pricingRouter)
  app.use('/api/v1', reportRouter)

  app.use(notFoundHandler)
  app.use(errorHandler)

  return app
}
