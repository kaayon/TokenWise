import { z } from 'zod'

export const workloadSchema = z.object({
  id: z.string(),
  name: z
    .string()
    .trim()
    .min(2, 'Workload name must be at least 2 characters')
    .max(80, 'Workload name must be under 80 characters'),
  provider: z.string().min(1, 'Select a provider'),
  modelId: z.string().min(1, 'Select a model'),
  monthlyRequests: z.coerce
    .number({ invalid_type_error: 'Enter a valid number of requests' })
    .min(1, 'Monthly requests must be at least 1')
    .max(1_000_000_000, 'Value exceeds maximum supported simulation range'),
  avgInputTokens: z.coerce
    .number({ invalid_type_error: 'Enter average input tokens' })
    .min(1, 'Average input tokens must be at least 1')
    .max(2_000_000, 'Input tokens per request cannot exceed 2M'),
  avgOutputTokens: z.coerce
    .number({ invalid_type_error: 'Enter average output tokens' })
    .min(1, 'Average output tokens must be at least 1')
    .max(500_000, 'Output tokens per request cannot exceed 500K'),
  workloadType: z.string().min(1, 'Select a workload classification'),
  qualityRequirement: z.string().min(1, 'Select a quality requirement'),
  repeatedInputPct: z.coerce
    .number({ invalid_type_error: 'Enter a percentage from 0 to 100' })
    .min(0, 'Must be between 0% and 100%')
    .max(100, 'Must be between 0% and 100%'),
  batchEligiblePct: z.coerce
    .number({ invalid_type_error: 'Enter a percentage from 0 to 100' })
    .min(0, 'Must be between 0% and 100%')
    .max(100, 'Must be between 0% and 100%'),
})

export const workloadsCollectionSchema = z.object({
  workloads: z.array(workloadSchema).min(1, 'Configure at least one workload to run analysis'),
})

export const leadCaptureSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'Work email address is required')
    .email('Enter a valid email address'),
  companyName: z.string().trim().max(100, 'Company name is too long').optional().or(z.literal('')),
  jobRole: z.string().trim().max(80, 'Job role is too long').optional().or(z.literal('')),
  monthlySpendRange: z.string().optional().or(z.literal('')),
  reportTitle: z.string().trim().max(120).optional().or(z.literal('')),
})

export const priceAlertSchema = z.object({
  email: z.string().trim().min(1, 'Email is required').email('Enter a valid email address'),
})
