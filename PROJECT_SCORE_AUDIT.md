# Project Score Audit — Phase 7

Source code was treated as the source of truth. “Implemented” means runnable source evidence exists; live external services are listed separately.

| # | Mandatory Concept | Status | Exact Evidence | Viva Demonstration |
|---|---|---|---|---|
| 1 | React component composition | IMPLEMENTED | `App`, `ProtectedRoute`, `ValidationPanel`, `AIAnalysisPanel` | Navigate through composed protected editor UI. |
| 2 | useState | IMPLEMENTED | `EditorPage`, `AuthPage`, `AuthProvider` | Edit graph/form and observe state changes. |
| 3 | useEffect | IMPLEMENTED | `EditorPage` load effect; `AuthProvider` token check | Open project and show async load. |
| 4 | Async API fetching | IMPLEMENTED | `services/api.js` `request` | Show browser request to Express. |
| 5 | Client routing | IMPLEMENTED | `App.jsx` Routes | Navigate login/dashboard/editor routes. |
| 6 | Problem modeling | IMPLEMENTED | `Project` schema; components/connections | Explain graph as architecture project. |
| 7 | System design basics | IMPLEMENTED | `app.js`, Mongo/Postgres/OpenAI services | Explain client → API → databases/LLM. |
| 8 | REST endpoints | IMPLEMENTED | auth/team/project route modules | Demonstrate CRUD/validate/analyze endpoints. |
| 9 | HTTP statuses | IMPLEMENTED | controllers, `AppError`, routes | Show 201/400/401/404/409/503 paths. |
| 10 | Server error handling | IMPLEMENTED | `errorHandler` | Explain safe generic 500 response. |
| 11 | Middleware | IMPLEMENTED | `authenticate` | Call protected endpoint without Bearer token. |
| 12 | MongoDB schema | IMPLEMENTED | `models/Project.js` | Show graph, validation, analysis fields. |
| 13 | MongoDB CRUD | IMPLEMENTED | `projectService.js` Mongoose calls | Explain owner-scoped create/read/update/delete. |
| 14 | Relational PK/FK | IMPLEMENTED | `server/sql/schema.sql` | Explain users, teams, membership keys. |
| 15 | SQL JOIN | IMPLEMENTED | `teamService.listForUser` | Show parameterized team-membership JOIN. |
| 16 | LLM integration | IMPLEMENTED | `aiService.analyzeArchitecture` | Explain backend-only OpenAI request; missing key is 503. |
| 17 | Prompt engineering | IMPLEMENTED | `buildArchitecturePrompt` | Explain graph/data boundary and reviewer instructions. |
| 18 | Structured outputs | IMPLEMENTED | `analysisSchema`, `analysisJsonSchema` | Explain strict schema then Zod parse. |
| 19 | Git workflow | PARTIALLY IMPLEMENTED | README guidance; no `.git` directory | Explain environment blocked repository initialization. |
| 20 | Secrets management | IMPLEMENTED | `.env.example`, `config/env.js` | Show values are server environment only. |
| 21 | Event Loop | IMPLEMENTED | fetch, pg, Mongoose, OpenAI async I/O | Explain I/O completion schedules continuations. |
| 22 | Promises vs callbacks | IMPLEMENTED | `server/src/services/readArchitectureFixture.js`: callback `fs.readFile` adapter plus Promise wrapper, exercised by `server/tests/fixture-reader.test.js` | Callback reports I/O/JSON errors; Promise wrapper composes with async/await. |
| 23 | async/await | IMPLEMENTED | `authService`, `projectService`, `aiService` | Trace awaited DB/AI calls with error handling. |
| 24 | Closures | IMPLEMENTED | `createArchitectureValidator(rules)` | Explain returned validator retains configured rules. |
| 25 | Hoisting | IMPLEMENTED | `architectureValidator.createArchitectureValidator` calls `buildValidationResult` before its declaration | Run validator; function declaration hoisting makes the real summary helper available. |

## Strongest concepts

Full-stack graph problem modelling, protected REST design, PostgreSQL JOIN, Mongoose CRUD, deterministic validation closure, and backend-only structured AI integration.

## Concepts needing improvement

Add an honest Git history when filesystem permissions allow. Add a meaningful callback-based integration only if a product dependency genuinely requires it. Add focused automated tests.

## External services not live-tested

MongoDB and PostgreSQL CRUD/connectivity were not tested against live instances. OpenAI generation was not tested because no API key was supplied; the missing-key path was verified.

## Known engineering trade-offs

JWT is stored in localStorage for the student project; secure HTTP-only cookies would be safer. Architecture labels/descriptions are user-controlled prompt data; the prompt treats them as data but this is not complete prompt-injection protection. Analysis is synchronous and non-streaming.

## Recommended next phase

Add focused automated tests and run the app against development MongoDB/PostgreSQL, then establish real Git history.
