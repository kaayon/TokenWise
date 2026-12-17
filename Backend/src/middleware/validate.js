import { z } from 'zod'

export const workloadSchema = z.object({
  id: z.string().min(1),
  name: z.string().trim().min(2).max(80),
  provider: z.string().min(1),
  modelId: z.string().min(1),
  monthlyRequests: z.coerce.number().min(1).max(1_000_000_000),
  avgInputTokens: z.coerce.number().min(1).max(2_000_000),
  avgOutputTokens: z.coerce.number().min(1).max(500_000),
  workloadType: z.string().min(1),
  qualityRequirement: z.string().min(1),
  repeatedInputPct: z.coerce.number().min(0).max(100),
  batchEligiblePct: z.coerce.number().min(0).max(100),
})

export const analyzeRequestSchema = z.object({
  workloads: z.array(workloadSchema).min(1),
})

export const extractRequestSchema = z.object({
  description: z.string().trim().min(24, 'Description must be at least 24 characters').max(2000),
})

export const createReportSchema = z.object({
  title: z.string().trim().max(120).optional().or(z.literal('')),
  workloads: z.array(workloadSchema).min(1),
  leadMetadata: z
    .object({
      email: z.string().trim().email(),
      companyName: z.string().trim().max(100).optional().or(z.literal('')),
      jobRole: z.string().trim().max(80).optional().or(z.literal('')),
      monthlySpendRange: z.string().optional().or(z.literal('')),
    })
    .nullable()
    .optional(),
})

export const emailSchema = z.object({
  email: z.string().trim().email('Valid email address required'),
  monthlySavings: z.coerce.number().optional(),
})

export function validateBody(schema) {
  return (req, res, next) => {
    const parsed = schema.safeParse(req.body)
    if (!parsed.success) {
      return res.status(400).json({
        error: 'Validation failed',
        details: parsed.error.issues.map((i) => ({
          path: i.path.join('.'),
          message: i.message,
        })),
      })
    }
    req.validatedBody = parsed.data
    return next()
  }
}
