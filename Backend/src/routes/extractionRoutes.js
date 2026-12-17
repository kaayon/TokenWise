
import { Router } from 'express'
import { extractRequestSchema, validateBody } from '../middleware/validate.js'
import { extractWorkloadFromDescription } from '../services/workloadExtractor.js'
import { extractWorkloadWithGemini } from '../services/geminiExtractor.js'

export const extractionRouter = Router()

extractionRouter.post(
  '/extract',
  validateBody(extractRequestSchema),
  async (req, res) => {
    const description = req.validatedBody.description

    try {
      const result = await extractWorkloadWithGemini(description)
      return res.json(result)
    } catch (error) {
      console.error('Gemini extraction failed:', error.message)

      const fallback = extractWorkloadFromDescription(description)

      return res.json({
        ...fallback,
        source: 'heuristic-fallback',
        fallbackNotice:
          'AI extraction was unavailable. Values were estimated using the fallback parser. Please review them.',
      })
    }
  },
)
