# Viva Concept-to-Evidence Map

Source code is the authority. Line references match the current `main` branch after the completion commits.

## Mandatory concepts (25/25 implemented)

| Concept | Exact evidence | What to demonstrate |
| --- | --- | --- |
| React component composition | `client/src/App.jsx:40-59`; `components/ValidationPanel.jsx` | Routed pages compose protected routes and reusable result panels. |
| State with `useState` | `client/src/pages/DashboardPage.jsx:9-15`; `EditorPage.jsx:15-21` | Separate graph, request and form states trigger renders. |
| Side effects with `useEffect` | `client/src/context/AuthContext.jsx:10-23`; `DashboardPage.jsx:17-29` | Session/project requests run after render with cleanup guards. |
| Async API fetching | `client/src/services/api.js:7-23`; `DashboardPage.jsx:19-27` | Fetch returns Promises; status/error payloads propagate. |
| Client-side routing | `client/src/App.jsx:50-59` | Browser routes map to public/protected pages. |
| Problem modeling | `PRD.md`; `server/src/models/Project.js:3-40` | Architecture is a directed graph of typed components and connections. |
| System design basics | `HLD.md`; `server/src/app.js:11-21` | Explain browser → Express → Mongo/Postgres/OpenAI boundaries. |
| REST endpoint design | `server/src/routes/projectRoutes.js:8-49` | Collection/item routes implement lifecycle, validation and analysis. |
| HTTP status codes | `projectRoutes.js:11-47`; `middleware/errorHandler.js:1-10` | Point to 201, 204 and normalized 4xx/5xx paths. |
| Server-side error handling | `server/src/middleware/errorHandler.js:1-10`; `errors/AppError.js` | Expected errors preserve status; unexpected details are hidden. |
| Middleware | `server/src/app.js:15-21`; `middleware/authenticate.js:4-18` | CORS/JSON/JWT/error middleware run around routes. |
| Mongo schema modeling | `server/src/models/Project.js:3-46` | Embedded graph aggregate, validation/analysis fields and timestamps. |
| Mongo CRUD | `server/src/services/projectService.js:7-30` | Owner-scoped create/find/update/delete Mongoose calls. |
| Relational PK/FK | `server/sql/schema.sql:1-21` | UUID keys, membership foreign keys, cascade and unique pair. |
| SQL JOINs | `server/src/services/teamService.js:3-11` | Parameterized teams/memberships inner JOIN. |
| LLM API integration | `server/src/services/aiService.js:8-22` | Backend OpenAI call, configuration failure and safe provider error. |
| Prompt engineering | `server/src/ai/architecturePrompt.js:3-20` | Role, scope, priorities, data boundary and bounded context. |
| Structured outputs | `server/src/ai/analysisSchema.js:3-17`; `aiService.js:14-17` | Strict provider JSON Schema plus independent Zod parse. |
| Git workflow | Repository history; completion commits listed in README/final report | Show incremental focused commits and a clean branch. |
| Environment/secrets | `.gitignore`; `.env.example`; `server/src/config/env.js` | Required server values stay outside tracked files. |
| JavaScript event loop | `DashboardPage.jsx:17-28`; `authService.js:15-27` | Network/SQL/bcrypt completion schedules Promise continuations. |
| Promises vs callbacks | `server/src/services/readArchitectureFixture.js`; `tests/fixture-reader.test.js` | Callback error-first API is wrapped in a Promise for composition. |
| `async`/`await` | `DashboardPage.jsx:31-47`; `authService.js:15-51` | Awaited I/O uses `try/catch/finally` or service error propagation. |
| Closures | `server/src/services/architectureValidator.js:10-11`; `middleware/rateLimit.js:3-16` | Returned functions retain configured rules or per-client state. |
| Hoisting | `server/src/services/architectureValidator.js:10` | Nested `buildValidationResult` is called before its function declaration. |

## Optional concepts with genuine evidence

| Concept | Exact evidence |
| --- | --- |
| Loading and error UI | `DashboardPage.jsx:11-12,60-63`; `EditorPage.jsx:64-65` |
| Controlled forms | `AuthPage.jsx:8,32-37`; `DashboardPage.jsx:55-59` |
| Form validation | `AuthPage.jsx:33-35`; `server/src/validators/authValidator.js` |
| Responsive layout/styling | `client/src/styles.css:11-55` |
| Request-body validation | `server/src/validators/projectValidator.js:14-64`; tests at `tests/project-validator.test.js:7-20` |
| Embedding vs referencing | `models/Project.js:24-40`; design rationale in `LLD.md` |
| Mongo aggregation pipelines | `projectService.js:32-38`; route at `projectRoutes.js:20-22` |
| Mongo indexes | `models/Project.js:42-44` |
| SQL indexes | `server/sql/schema.sql:23-24` |
| Normalization basics | `server/sql/schema.sql:1-21` |
| Password hashing | `server/src/services/authService.js:6,15-27,34-45` |
| JWT issuance/verification | `authService.js:9-12`; `middleware/authenticate.js:4-18` |
| Input sanitization/injection awareness | `projectValidator.js:8-64`; parameterized SQL in `authService.js:16-26`; prompt boundary in `architecturePrompt.js:10-18` |
| Rate limiting | `middleware/rateLimit.js:3-16`; `routes/authRoutes.js` |
| Prompt-injection defenses | `architecturePrompt.js:10-18`; `tests/ai-service.test.js:9-13` |
| Unit tests | `server/tests/architecture-validator.test.js`, `project-validator.test.js`, `rate-limit.test.js`, `ai-service.test.js` |
| Automated API integration tests | `server/tests/api.integration.test.js:23-40` |

## Concepts that must not be claimed

No repository evidence exists for frontend/backend deployment, file upload, SQL filtering/ordering/grouping as one complete concept, SQL ORM, SQL transactions, role-based authorization enforcement, OAuth, AI streaming, function calling/tool use, RAG, a maintained LLM eval set, a true autonomous multi-step agent, full token-and-cost monitoring, Docker, Redis caching, WebSockets, scheduled jobs, server-side rendering, payments, or a non-OpenAI third-party product API. Team roles are retrieved but not enforced, so RBAC must not be claimed. Token counts are returned, but currency cost is not calculated or stored.

## Recommended viva order

Choose no more than ten concepts per attempt. A strong first set is Mongo schema, Mongo CRUD, problem modeling, REST design, request validation, structured outputs, prompt engineering, JWT, integration testing and closures. For each answer: name the file/function, trace data/control flow, describe a failure case, and state one trade-off.
