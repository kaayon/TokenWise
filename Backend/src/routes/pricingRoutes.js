import { Router } from 'express'
import {
  IS_SAMPLE_PRICING,
  MODEL_PRICING_CATALOG,
  SAMPLE_PRICING_NOTICE,
  SAMPLE_PRICING_UPDATED_AT,
} from '../data/pricingCatalog.js'

export const pricingRouter = Router()

pricingRouter.get('/', (req, res) => {
  const { provider, tier } = req.query
  let models = MODEL_PRICING_CATALOG

  if (provider && provider !== 'all') {
    models = models.filter((m) => m.providerId === provider || m.providerGroup === provider)
  }
  if (tier && tier !== 'all') {
    models = models.filter((m) => m.tier === tier)
  }

  res.json({
    isSamplePricing: IS_SAMPLE_PRICING,
    updatedAt: SAMPLE_PRICING_UPDATED_AT,
    notice: SAMPLE_PRICING_NOTICE,
    count: models.length,
    models,
  })
})
