import {
  IS_SAMPLE_PRICING,
  MODEL_PRICING_CATALOG,
  SAMPLE_PRICING_NOTICE,
  SAMPLE_PRICING_UPDATED_AT,
} from '../data/mockPricingCatalog'
import { apiRequest } from './apiClient'

export async function fetchPricingCatalog() {
  try {
    return await apiRequest('/api/v1/pricing')
  } catch {
    return {
      isSamplePricing: IS_SAMPLE_PRICING,
      updatedAt: SAMPLE_PRICING_UPDATED_AT,
      notice: SAMPLE_PRICING_NOTICE,
      count: MODEL_PRICING_CATALOG.length,
      models: MODEL_PRICING_CATALOG,
      source: 'local-fallback',
    }
  }
}
