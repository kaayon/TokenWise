# TokenWise — Test Documentation

## 1. Overview

TokenWise uses Node.js's built-in test runner (`node:test`) and strict assertions (`node:assert/strict`) to verify backend API behaviour, cost calculations, savings aggregation, and AI extraction output validation.

The automated backend test suite currently contains **9 tests**, covering the API, deterministic cost engine, and Gemini output validation.

## 2. Test Files

| Test file | Area | Tests |
|---|---|---:|
| `Backend/tests/api.test.js` | API integration | 1 |
| `Backend/tests/costAnalysisEngine.test.js` | Cost engine | 6 |
| `Backend/tests/geminiExtractor.test.js` | Gemini output validation | 2 |
| **Total** | | **9** |

## 3. Test Coverage

### API Integration — `api.test.js`

- Verifies that backend API routes respond correctly end-to-end.

### Cost Engine — `costAnalysisEngine.test.js`

1. **Sequential savings without double-counting:** Checks that savings from individual optimisation levers add up exactly to total monthly savings.
2. **Already-efficient workload:** Verifies that an already lean economy workload receives the efficient recommendation tier.
3. **Zero batch eligibility:** Confirms that workloads with no batch-eligible requests receive no batch savings.
4. **Zero repeated input:** Confirms that workloads without repeated input receive no prompt-caching savings.
5. **Multiple workload aggregation:** Verifies that costs and savings from two workloads are correctly aggregated into the final report.
6. **Committed capacity savings:** Checks that committed-capacity savings are calculated separately from the primary optimisation savings.

### Gemini Output Validation — `geminiExtractor.test.js`

1. **Valid output:** Confirms that a valid structured workload returned by the extraction normalizer passes Zod validation.
2. **Invalid percentages:** Confirms that an invalid percentage value (150%) is rejected by the schema.

## 4. Running Tests

From the `Backend` directory:

```powershell
npm test
```

The command runs all test files matching:

```text
tests/*.test.js
```

## 5. Latest Test Results

**Date:** 17 December 2026

| Metric | Result |
|---|---:|
| Total tests | 9 |
| Passed | 9 |
| Failed | 0 |
| Skipped | 0 |

**Result: All 9 automated tests passed.**

## 6. Testing Limitations

- Gemini schema validation tests use local test data and do not make live API calls.
- API tests run without requiring a configured Gemini API key; the extraction service can use its fallback behaviour.
- Cost-engine tests verify deterministic calculations against the current sample pricing catalog.
- These tests do not yet verify persistent database storage, email delivery, or production deployment behaviour.