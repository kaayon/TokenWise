# TokenWise — Project Retrospective

## 1. What was the hardest bug you hit? How did you debug it?

One of the most challenging issues was getting Gemini-based workload extraction working reliably.

Initially, I configured the application to use `gemini-2.5-flash`, but API requests returned a 404 error. I first suspected an issue with the API key or request configuration. After testing the connection separately, I identified model availability as the problem and switched to `gemini-3.5-flash-lite`, which successfully returned responses.

Another issue was that some extraction requests took longer than the frontend's original timeout. This caused requests to fall back before Gemini had enough time to respond. I investigated the frontend API client and increased the extraction timeout to 30 seconds.

I also tested the extracted workload data against a Zod schema to prevent invalid LLM output from reaching the cost calculation engine. These changes made the extraction process considerably more reliable.

## 2. What is one decision you reversed? Why?

I initially used `gemini-2.5-flash` for natural-language workload extraction. However, the model returned a 404 error in my API testing environment.

Rather than spending more time trying to make that configuration work, I switched to `gemini-3.5-flash-lite` after confirming that it was accessible through my API key.

I also became more deliberate about separating AI functionality from financial calculations. Instead of asking Gemini to estimate costs and recommend savings directly, I used it only to extract structured workload information. The backend cost engine then performs the calculations deterministically.

This made the application easier to test and reduced the risk of unreliable financial results caused by generated responses.

## 3. How did your intake prompt evolve? Give an example of an input that broke it and how you fixed it.

The initial idea was straightforward: allow users to describe their AI workloads in natural language and let Gemini extract the relevant information.

However, an LLM can return different property names, inconsistent workload labels, or numeric values in string format. These variations can cause problems when the application expects a specific data structure.

For example, the application expects `qualityRequirement`, but a model might return `tier`. Similarly, it might return `preferredModel` instead of `modelId`, or describe a workload as `customer support` rather than using the required `chat` identifier.

I addressed these issues by improving the prompt with explicit JSON field names, allowed workload types, quality levels, and model catalog restrictions.

I also added a normalization function to map common alternative names and labels to the expected values. Finally, I introduced Zod validation to reject invalid data before it reaches the cost engine.

The prompt also includes default estimates for missing numerical information, so incomplete descriptions can still be processed. These estimates are marked as inferred and should be reviewed by the user.

## 4. Which AI coding tools did you use? What did you refuse to trust? What wrong result did you catch?

I primarily used Google Antigravity with Gemini 4 Hydrogen for building application features and assisting with code implementation.

I also used ChatGPT extensively for technical questions, understanding unfamiliar code, debugging errors, reviewing implementation decisions, and working through testing and integration issues.

AI coding tools helped accelerate development, especially when working with backend services, API integration, validation, and frontend functionality.

However, I did not treat generated code or explanations as automatically correct. I checked terminal output, inspected implementation details, tested API endpoints, and ran automated tests.

One issue I caught was in the cost analysis aggregation tests. An initial test setup did not properly represent multiple independent workloads. I corrected the test by using separate workload instances with unique IDs and checking that the aggregate totals matched the sum of the individual results.

I also verified that sequential optimization levers did not double-count savings. This was particularly important because incorrect financial calculations would undermine the main purpose of TokenWise.

## 5. Rate yourself from 1–10.

- **Discipline — 5/10:** I struggled with consistency and time management during the assignment. Although I had other responsibilities, I could have allocated my time better and maintained a more regular development schedule.

- **Code quality — 7/10:** I made an effort to keep the backend modular, separate business logic from API routes, validate incoming data, and write automated tests. There is still room for improvement in production readiness and maintainability.

- **Design sense — 7/10:** I focused on creating a clean, professional interface appropriate for a financial analytics product rather than relying on excessive visual effects. Some areas could still benefit from additional refinement.

- **Problem-solving — 7/10:** I was able to investigate unfamiliar errors, test possible solutions, and resolve several integration and calculation issues. I still relied heavily on AI assistance, but I made an effort to understand the solutions rather than simply applying them.

- **Product thinking — 7/10:** I considered the application beyond its basic functionality, including workload intake, cost optimization, alternative model recommendations, user-facing reports, and potential production requirements. Some planned features remain incomplete.