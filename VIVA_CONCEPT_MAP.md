# Project Score — 63-Concept Evidence Map

Audited against the current Project Score list. **IMPLEMENTED** means runnable source evidence exists on `main`; documentation alone does not qualify. Actual credit is awarded only after the concept is demonstrated successfully in the viva.

## Score summary

- Mandatory: **25/25 concepts implemented = 4.6 points available**.
- Optional: **17 concepts implemented = 3.6 points available**.
- Total repository-backed score available: **8.2 points**.
- Remaining optional concepts are explicitly marked **NOT IMPLEMENTED** or **PARTIAL — DO NOT CLAIM**.

## Complete concept list

| # | Bucket | Concept | Mandatory | Score | Repository status | Exact evidence |
| ---: | --- | --- | :---: | ---: | --- | --- |
| 1 | Frontend | React component composition | Yes | 0.2 | IMPLEMENTED | `client/src/App.jsx:40-59`; `client/src/components/ValidationPanel.jsx`; `AIAnalysisPanel.jsx` |
| 2 | Frontend | State management with useState | Yes | 0.2 | IMPLEMENTED | `client/src/pages/DashboardPage.jsx:9-15`; `EditorPage.jsx:15-21` |
| 3 | Frontend | Side effects with useEffect | Yes | 0.2 | IMPLEMENTED | `client/src/context/AuthContext.jsx:10-23`; `DashboardPage.jsx:17-29` |
| 4 | Frontend | Async data fetching from API | Yes | 0.2 | IMPLEMENTED | `client/src/services/api.js:7-23`; `DashboardPage.jsx:19-27` |
| 5 | Frontend | Loading & error UI states | No | 0.2 | IMPLEMENTED | `DashboardPage.jsx:11-12,60-63`; `EditorPage.jsx:64-65`; result panels |
| 6 | Frontend | Form handling — controlled inputs | No | 0.2 | IMPLEMENTED | `AuthPage.jsx:8,32-37`; `DashboardPage.jsx:55-59` |
| 7 | Frontend | Form validation | No | 0.2 | IMPLEMENTED | `AuthPage.jsx:33-35`; `server/src/validators/authValidator.js` |
| 8 | Frontend | Client-side routing | Yes | 0.2 | IMPLEMENTED | `client/src/App.jsx:50-59`; `components/ProtectedRoute.jsx` |
| 9 | Frontend | Responsive layout & styling competence | No | 0.2 | IMPLEMENTED | `client/src/styles.css:11-55`, especially the narrow-screen media query |
| 10 | Frontend | Frontend deployment | No | 0.2 | NOT IMPLEMENTED | No hosting configuration or verified deployed frontend URL |
| 11 | Backend & System Design | Problem modeling | Yes | 0.2 | IMPLEMENTED | `PRD.md`; graph aggregate in `server/src/models/Project.js:3-40` |
| 12 | Backend & System Design | System design basics: Frontend, backend, DB and other systems integration | Yes | 0.2 | IMPLEMENTED | `HLD.md`; composition root in `server/src/app.js:11-21` |
| 13 | Backend & System Design | RESTful endpoint design | Yes | 0.2 | IMPLEMENTED | `server/src/routes/projectRoutes.js:8-49`; auth/team route modules |
| 14 | Backend & System Design | HTTP status codes used correctly | Yes | 0.2 | IMPLEMENTED | `projectRoutes.js:11-47`; `middleware/errorHandler.js:1-10`; `LLD.md` |
| 15 | Backend & System Design | Request body validation | No | 0.2 | IMPLEMENTED | `server/src/validators/projectValidator.js:14-64`; `authValidator.js`; validation tests |
| 16 | Backend & System Design | Server-side error handling | Yes | 0.2 | IMPLEMENTED | `server/src/middleware/errorHandler.js:1-10`; `errors/AppError.js` |
| 17 | Backend & System Design | Middleware | Yes | 0.2 | IMPLEMENTED | `server/src/app.js:15-21`; `middleware/authenticate.js`; `rateLimit.js` |
| 18 | Backend & System Design | File upload handling | No | 0.2 | NOT IMPLEMENTED | No upload endpoint, multipart parser, storage or file validation |
| 19 | Backend & System Design | Backend deployment | No | 0.2 | NOT IMPLEMENTED | No hosting configuration or verified deployed API URL |
| 20 | NoSQL (Mongo) | Schema modeling (Mongo) | Yes | 0.2 | IMPLEMENTED | `server/src/models/Project.js:3-46` |
| 21 | NoSQL (Mongo) | CRUD operations (Mongo) | Yes | 0.2 | IMPLEMENTED | `server/src/services/projectService.js:7-30`; project REST routes |
| 22 | NoSQL (Mongo) | Embedding vs referencing relationships | No | 0.2 | IMPLEMENTED | Embedded components/connections and external owner/team identifiers in `models/Project.js:24-40`; rationale in `LLD.md` |
| 23 | NoSQL (Mongo) | Aggregation pipelines | No | 0.2 | IMPLEMENTED | `$match/$project/$group` pipeline in `projectService.js:32-38`; `/stats` route |
| 24 | NoSQL (Mongo) | Indexing for query performance (Mongo) | No | 0.2 | IMPLEMENTED | Compound owner/team indexes in `models/Project.js:42-44` |
| 25 | SQL (Postgres) | Relational schema design with PK/FK | Yes | 0.2 | IMPLEMENTED | `server/sql/schema.sql:1-21` |
| 26 | SQL (Postgres) | SQL JOINs | Yes | 0.2 | IMPLEMENTED | Parameterized JOIN in `server/src/services/teamService.js:3-11` |
| 27 | SQL (Postgres) | Indexing for query performance (SQL) | No | 0.2 | IMPLEMENTED | Membership access-path indexes in `server/sql/schema.sql:23-24` |
| 28 | SQL (Postgres) | Filtering, ordering, grouping | No | 0.2 | NOT IMPLEMENTED | SQL filtering exists, but there is no defensible SQL ordering and grouping flow covering the full concept |
| 29 | SQL (Postgres) | Normalization basics | No | 0.2 | IMPLEMENTED | Separate `users`, `teams`, and junction `team_members` tables in `server/sql/schema.sql:1-21` |
| 30 | SQL (Postgres) | ORM usage (Prisma/Sequelize) | No | 0.2 | NOT IMPLEMENTED | PostgreSQL uses parameterized `pg` queries, not an ORM |
| 31 | SQL (Postgres) | Transactions | No | 0.2 | NOT IMPLEMENTED | No `BEGIN/COMMIT/ROLLBACK` unit of work |
| 32 | Auth & Security | Password hashing | No | 0.2 | IMPLEMENTED | bcrypt with 12 rounds in `server/src/services/authService.js:6,15-27,34-45` |
| 33 | Auth & Security | JWT issuance & verification | No | 0.2 | IMPLEMENTED | `authService.js:9-12`; `middleware/authenticate.js:4-18` |
| 34 | Auth & Security | Role-based authorization checks | No | 0.2 | NOT IMPLEMENTED | Roles are retrieved but not enforced on protected actions |
| 35 | Auth & Security | OAuth / 3rd-party login | No | 0.2 | NOT IMPLEMENTED | Only email/password authentication exists |
| 36 | Auth & Security | Input sanitization & injection awareness | No | 0.2 | IMPLEMENTED | Allowlisted normalization in `projectValidator.js:8-64`; parameterized SQL; guarded prompt data boundary |
| 37 | Auth & Security | Rate limiting | No | 0.2 | IMPLEMENTED | Fixed-window closure in `middleware/rateLimit.js:3-16`; applied to auth routes |
| 38 | AI App Eng | LLM API integration | Yes | 0.2 | IMPLEMENTED | Backend OpenAI Responses call in `server/src/services/aiService.js:8-22` |
| 39 | AI App Eng | Prompt engineering | Yes | 0.2 | IMPLEMENTED | Role, constraints, review priorities and bounded data in `server/src/ai/architecturePrompt.js:3-20` |
| 40 | AI App Eng | Structured outputs | Yes | 0.2 | IMPLEMENTED | Strict provider JSON Schema plus Zod validation in `analysisSchema.js` and `aiService.js:14-17` |
| 41 | AI App Eng | Streaming responses | No | 0.3 | NOT IMPLEMENTED | AI analysis returns one completed JSON response |
| 42 | AI App Eng | Function calling / tool use | No | 0.3 | NOT IMPLEMENTED | Model is not given callable tools/functions |
| 43 | AI App Eng | RAG — embeddings & vector retrieval | No | 0.5 | NOT IMPLEMENTED | No embeddings, vector store or retrieval stage |
| 44 | AI App Eng | LLM eval sets | No | 0.5 | NOT IMPLEMENTED | AI contract tests are not a maintained quality eval dataset |
| 45 | AI App Eng | Prompt injection awareness & defenses | No | 0.3 | IMPLEMENTED | Instruction/data separation and adversarial test in `architecturePrompt.js:10-18`; `tests/ai-service.test.js:9-13` |
| 46 | AI App Eng | Token & cost monitoring | No | 0.3 | PARTIAL — DO NOT CLAIM | `aiService.js:15-18` returns token counts, but cost is not calculated, persisted or aggregated |
| 47 | AI App Eng | Multi-step agent | No | 1.0 | NOT IMPLEMENTED | Validation followed by one LLM call is orchestration, not an autonomous tool-using agent |
| 48 | Engineering Practices | Git workflow | Yes | 0.3 | IMPLEMENTED | Incremental commits `6bb48e9` and `3c6e671`; clean synchronized `main` |
| 49 | Engineering Practices | Environment variables & secrets management | Yes | 0.2 | IMPLEMENTED | `.gitignore`; `.env.example`; `server/src/config/env.js` |
| 50 | Engineering Practices | Writing unit tests | No | 0.3 | IMPLEMENTED | Validator, rate-limit, AI and callback/Promise unit tests under `server/tests/` |
| 51 | Engineering Practices | Containerization with Docker | No | 0.5 | NOT IMPLEMENTED | No Dockerfile or Compose configuration |
| 52 | Engineering Practices | Automated API testing / integration tests | No | 0.2 | IMPLEMENTED | Authenticated Supertest flow in `server/tests/api.integration.test.js:23-40` |
| 53 | System & Integration | Caching with Redis | No | 0.4 | NOT IMPLEMENTED | No Redis client or cache-aside flow |
| 54 | System & Integration | WebSocket / real-time communication | No | 0.5 | NOT IMPLEMENTED | No WebSocket server/client or event protocol |
| 55 | System & Integration | Scheduled jobs / cron | No | 0.3 | NOT IMPLEMENTED | No scheduler or repeatable background job |
| 56 | System & Integration | Server-side rendering | No | 0.5 | NOT IMPLEMENTED | Vite serves a client-rendered SPA |
| 57 | System & Integration | Payment gateway integration | No | 0.5 | NOT IMPLEMENTED | No payment provider or webhook flow |
| 58 | System & Integration | 3rd-party API integration | No | 0.3 | NOT IMPLEMENTED | OpenAI is counted under the dedicated AI concept; no separate product API integration exists |
| 59 | Frontend | JavaScript — Event loop | Yes | 0.1 | IMPLEMENTED | Async fetch lifecycle in `DashboardPage.jsx:17-28`; SQL/bcrypt I/O in `authService.js:15-27` |
| 60 | Frontend | JavaScript — Promises vs callbacks | Yes | 0.1 | IMPLEMENTED | `server/src/services/readArchitectureFixture.js`; `tests/fixture-reader.test.js` |
| 61 | Frontend | JavaScript — async/await | Yes | 0.1 | IMPLEMENTED | `DashboardPage.jsx:31-47`; `authService.js:15-51`; project routes |
| 62 | Frontend | JavaScript — Closures | Yes | 0.1 | IMPLEMENTED | Validator factory in `architectureValidator.js:10-11`; rate-limiter factory in `rateLimit.js:3-16` |
| 63 | Frontend | JavaScript — Hoisting | Yes | 0.1 | IMPLEMENTED | `architectureValidator.js:10` calls nested `buildValidationResult` before its declaration |

## Viva claim rules

1. Select only rows marked **IMPLEMENTED**.
2. Do not select concept 46: token usage alone does not satisfy both token and cost monitoring.
3. Documentation explains the design, but the cited source file/function is the primary evidence.
4. For each answer: identify the exact file and function, trace the data/control flow, cover one failure case, explain the design reason, and state one trade-off.
5. External MongoDB, PostgreSQL and OpenAI connectivity still requires configured development services; isolated tests use injected fakes at those boundaries.

## Recommended first ten concepts

For a high-evidence attempt: Mongo schema, Mongo CRUD, problem modeling, REST endpoint design, request validation, LLM integration, prompt engineering, structured outputs, JWT, and automated API integration tests.
