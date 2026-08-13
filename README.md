# System Design Visualizer

## Overview

System Design Visualizer is a planned full-stack learning and developer tool for modelling software architectures as interactive graphs. Users will be able to draw services, databases, APIs, queues, and their dependencies; save a design; run deterministic validation; and request structured AI feedback.

**Current status: Phase 3 — authentication and relational user/team foundation.** Authentication, protected user access, and team-membership retrieval are implemented; architecture-product features remain planned.

## Planned features

- Visual architecture editor using nodes and edges
- Saved architecture graph documents
- Deterministic checks for invalid or risky designs
- User and team ownership of designs
- Structured AI architecture analysis, requested through the backend

## Planned stack

| Area | Planned technology |
| --- | --- |
| Frontend | React, Vite, JavaScript, React Router, React Flow |
| Backend | Node.js, Express |
| Graph documents | MongoDB |
| Users and teams | PostgreSQL |
| Authentication | bcrypt, JWT |
| AI | OpenAI API via backend, validated structured JSON |
| Testing | Vitest, Supertest |

## Architecture overview

The browser application will call an Express REST API. The backend will store flexible graph documents in MongoDB and relational user/team data in PostgreSQL. It will be the only component permitted to call the LLM API, so API keys and output validation remain server-side.

See [HLD.md](HLD.md) and [LLD.md](LLD.md) for the planned design.

## Development phases

1. **Foundation (current):** documentation, ignores, and secret-free environment template.
2. Frontend editor and client routing.
3. Backend REST API, validation, and persistence.
4. Authentication, teams, and AI analysis.
5. Tests, hardening, and deployment preparation.

## Implemented in Phase 2

- React/Vite client with React Router placeholder routes.
- Express API with JSON parsing, CORS, centralized fallback error handling, and `GET /api/health`.
- A real browser health request that shows whether the API is reachable.
- Mongoose and PostgreSQL connection foundations, configured from backend environment variables.
- Initial PostgreSQL schema for users, teams, and memberships only; no account or team features exist.

## Implemented in Phase 3

- Registration, login, and current-user REST endpoints backed by PostgreSQL.
- bcrypt password hashing; only `password_hash` is stored and it is never returned.
- JWT issuance and reusable Bearer-token authentication middleware.
- Protected dashboard and profile pages, login/register forms, logout, loading, and error states.
- `GET /api/teams`, backed by a parameterized PostgreSQL `JOIN`, returns the authenticated user's team roles.

For this student project the JWT is kept in `localStorage` to make client state understandable. This is not the most secure production pattern because an XSS vulnerability could expose it. A future production design should consider secure, HTTP-only, same-site cookies with CSRF protections.

## Planned for future phases

The visual editor, project persistence, validation rules, LLM analysis, advanced team management, and automated tests are not implemented yet.

## Prerequisites

- Node.js 18 or later
- npm
- A reachable MongoDB instance and PostgreSQL instance for starting the full backend

## Setup and development

1. Copy `.env.example` to `.env` at the repository root and provide local database connection strings.
2. In `client/`, run `npm install`, then `npm run dev`.
3. In `server/`, run `npm install`, then `npm run dev`.

The client runs on Vite's local URL (normally `http://localhost:5173`) and calls the server at `http://localhost:5000` by default. Set `VITE_API_BASE_URL` only when the API uses another address; it must never contain server secrets.

## Environment variables

| Variable | Used by | Purpose |
| --- | --- | --- |
| `PORT` | Server | Express listening port; defaults to `5000` |
| `CLIENT_ORIGIN` | Server | Allowed local frontend origin |
| `MONGODB_URI` | Server | MongoDB connection string for future graph documents |
| `DATABASE_URL` | Server | PostgreSQL connection string for users and teams |
| `JWT_SECRET` | Server | Signs and verifies authentication tokens |
| `OPENAI_API_KEY` | Future server phase | Reserved for future backend-only AI calls |

`.env` is ignored. Do not commit credentials.

## Database setup

The backend verifies MongoDB and PostgreSQL during startup. Missing values or failed connections stop startup with a clear error; it never reports an unavailable database as connected. Apply `server/sql/schema.sql` to PostgreSQL before using authentication. PostgreSQL is the source of truth for users, teams, and memberships; MongoDB has no model or CRUD code in this phase.

## Authentication API

| Method | Endpoint | Result |
| --- | --- | --- |
| POST | `/api/auth/register` | Creates user and returns `201` with user and JWT |
| POST | `/api/auth/login` | Returns `200` with user and JWT |
| GET | `/api/auth/me` | Returns authenticated user; requires `Bearer <token>` |
| GET | `/api/teams` | Returns authenticated user's teams and roles via SQL JOIN |

## Health endpoint

`GET http://localhost:5000/api/health` returns `200 OK` with:

```json
{ "status": "ok" }
```

## Testing

Phase 2 is verified through startup/build and health-check checks. Vitest and Supertest remain planned for a later testing phase.

## Git workflow

- Git is initialized on `main` with the honest initial commit `ee1c45e` (`Initial project implementation`).
- Work in small, focused branches.
- Use descriptive commits tied to an observable change.
- Review changes before merging.
- Keep secrets out of Git; `.env.example` contains keys only.
- Do not manufacture history or claim unimplemented work.

The repository currently has an initial-commit workflow only. Feature branches are recommended for future work, but no feature-branch history is claimed.

## Project score concept coverage

The planned evidence for all 25 required viva concepts is tracked honestly in [VIVA_CONCEPT_MAP.md](VIVA_CONCEPT_MAP.md). Every concept is currently marked **PLANNED — NOT IMPLEMENTED YET**.

## Future improvements

Potential later additions include graph versioning, collaborative editing, role-based access, custom validation packs, export/import, and asynchronous analysis jobs for large architectures.
