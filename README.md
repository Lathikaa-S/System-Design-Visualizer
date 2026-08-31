# System Design Visualizer

System Design Visualizer is a full-stack application for modelling software architecture as an interactive directed graph. Authenticated users can create projects, add and connect typed components, save designs, run deterministic validation, and request schema-validated AI feedback.

## Implemented architecture

| Area | Technology | Responsibility |
| --- | --- | --- |
| Frontend | React, Vite, React Router, React Flow | Auth, dashboard, visual editing, validation and analysis UI |
| API | Node.js, Express | REST boundary, authentication, validation, errors and orchestration |
| Graph persistence | MongoDB/Mongoose | Embedded components, connections, validation and analysis |
| Identity and teams | PostgreSQL | Normalized users, teams and memberships |
| AI | OpenAI Responses API, JSON Schema, Zod | Backend-only structured architecture review |

The backend owns database and OpenAI access. The browser only calls REST endpoints and never receives database credentials or the OpenAI key.

## Features

- Registration/login with bcrypt password hashing and one-hour JWTs.
- Protected routes and owner-scoped project operations.
- Visual component/connection editing with React Flow.
- MongoDB create, list, read, update and delete operations.
- Deterministic graph rules with element-linked errors and warnings.
- Structured AI review with prompt-injection boundaries and token-usage metadata.
- PostgreSQL team-membership JOIN and relational constraints.
- Owner dashboard statistics using a MongoDB aggregation pipeline.
- Loading, error, retry, controlled-form and responsive UI states.
- Unit and authenticated API integration tests.

## Local setup

Prerequisites: Node.js 18+, npm, MongoDB and PostgreSQL.

1. Copy `.env.example` to `.env` and fill in the required values.
2. Apply `server/sql/schema.sql` to PostgreSQL.
3. Run `npm ci` then `npm run dev` inside `server/`.
4. Run `npm ci` then `npm run dev` inside `client/`.
5. Open `http://localhost:5173`.

The API defaults to `http://localhost:5000`. `VITE_API_BASE_URL` may point the client to another API origin; it must never contain a secret.

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `MONGODB_URI` | Yes | MongoDB connection string |
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `JWT_SECRET` | Yes | JWT signing/verification secret |
| `OPENAI_API_KEY` | For AI analysis | Server-only OpenAI credential |
| `PORT` | No | API port; defaults to `5000` |
| `CLIENT_ORIGIN` | No | Allowed browser origin |
| `VITE_API_BASE_URL` | No | Public API base URL used by the client |

`.env` and local variants are ignored. Only placeholder names belong in `.env.example`.

## API

| Method | Endpoint | Result |
| --- | --- | --- |
| `GET` | `/api/health` | Service health |
| `POST` | `/api/auth/register` | Create account and issue JWT |
| `POST` | `/api/auth/login` | Verify password and issue JWT |
| `GET` | `/api/auth/me` | Current authenticated user |
| `GET` | `/api/teams` | User's teams and roles via SQL JOIN |
| `GET/POST` | `/api/projects` | List/create projects |
| `GET` | `/api/projects/stats` | Aggregated project/component/connection counts |
| `GET/PUT/DELETE` | `/api/projects/:id` | Owner-scoped project lifecycle |
| `POST` | `/api/projects/:id/validate` | Run and persist deterministic validation |
| `POST` | `/api/projects/:id/analyze` | Validate, request AI review, validate output and persist report |

Protected endpoints require `Authorization: Bearer <token>`. Expected errors use safe JSON messages and appropriate `4xx`/`5xx` status codes.

## Verification

```bash
cd server && npm ci && npm test
cd client && npm ci && npm run build
```

External MongoDB, PostgreSQL and OpenAI calls require local credentials and are not executed by the isolated test suite. The tests inject fakes at those boundaries and verify API, ownership, validation, prompt, schema and usage behavior.

## Project Score coverage

The repository was re-audited against the exact 63-concept list:

- **25/25 mandatory concepts implemented** — 4.6 available points.
- **17 optional concepts implemented** — 3.6 available points.
- **8.2 total repository-backed points available**, subject to successful viva demonstration.

This does not mean all 63 concepts are implemented. Unrelated features such as payments, OAuth, RAG, Redis, WebSockets and SSR are intentionally not fabricated. See [VIVA_CONCEPT_MAP.md](VIVA_CONCEPT_MAP.md) for all 63 rows, exact evidence, partial work that must not be claimed, and the recommended viva selection.

## Security and trade-offs

- Auth endpoints have an in-memory fixed-window rate limiter. A distributed deployment should replace it with Redis-backed limiting.
- JWTs are stored in `localStorage` for an understandable student implementation. Production should prefer secure HTTP-only same-site cookies plus CSRF protection.
- User graph text is bounded and isolated as untrusted prompt data, but LLM output remains advisory.
- MongoDB and PostgreSQL add operational complexity, but each matches a distinct graph-document or relational workload.
- AI analysis is synchronous. A queue is appropriate if request volume or latency grows.

## Documentation

- [PRD.md](PRD.md) — product requirements and implemented acceptance criteria.
- [HLD.md](HLD.md) — system boundaries and data flow.
- [LLD.md](LLD.md) — schemas, endpoints, validation and error paths.
- [VIVA_CONCEPT_MAP.md](VIVA_CONCEPT_MAP.md) — exact source evidence and claims to avoid.
