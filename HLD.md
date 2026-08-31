# High-Level Design — System Design Visualizer

## System context

```mermaid
flowchart LR
  U[Browser user] -->|React UI| F[React + React Flow]
  F -->|REST / Bearer JWT| B[Express API]
  B -->|Graph documents| M[(MongoDB)]
  B -->|Users, teams, memberships| P[(PostgreSQL)]
  B -->|Guarded prompt + JSON Schema| O[OpenAI Responses API]
  O -->|Structured JSON + usage| B
```

The browser is an untrusted client. Express is the system boundary for authentication, request validation, authorization, persistence, deterministic rules, AI prompts and error normalization.

## Component responsibilities

- **React application:** routing, controlled forms, session context, dashboard, graph editing, and loading/error/result presentation.
- **Express API:** CORS/JSON middleware, fixed-window auth limiting, JWT authentication, REST routing and centralized error conversion.
- **Project service/MongoDB:** owner-scoped graph CRUD, embedded graph data, saved findings and aggregate statistics.
- **Auth/team services/PostgreSQL:** password hashes, normalized identity/team relations and membership JOINs.
- **Validation engine:** closure-configured pure rule functions and deterministic summaries.
- **AI service:** bounded prompt construction, injection-aware instruction/data separation, strict JSON Schema request, Zod validation and token-usage reporting.

## Main data flows

### Authentication

`controlled form → POST auth route → rate limiter → input validator → auth service → PostgreSQL/bcrypt → JWT → AuthContext`

Protected calls pass through JWT middleware, which puts the verified `sub` claim in `request.auth.userId`.

### Save project

`React Flow state → API client → JWT middleware → graph validator → project service → owner-scoped Mongoose update → JSON response`

Both request validation and Mongoose validators run. Owner ID is taken from the verified token, never from the request body.

### Analyze architecture

`persisted project → deterministic validation → guarded prompt → OpenAI structured response → Zod parse → save analysis → UI`

Deterministic findings become model context. User-entered text is serialized inside an explicit untrusted-data boundary. The service reports safe `502` errors for provider or parsing failures and never returns raw provider errors.

## Data ownership choices

Components and connections are embedded in a MongoDB project because they are loaded and saved as one bounded aggregate. `ownerId` and optional `teamId` are cross-database identifiers rather than MongoDB object references; MongoDB does not enforce PostgreSQL foreign keys. Users, teams and memberships remain normalized in PostgreSQL because uniqueness and referential integrity matter.

## Reliability, security and scaling

- Stateless JWT verification allows multiple API instances.
- Compound indexes support owner/team project ordering; SQL indexes support membership lookups.
- Request size limits and strict schemas bound graph and model work.
- Parameterized SQL and typed normalization reduce injection risk.
- bcrypt hashes passwords with 12 rounds.
- The in-memory limiter is correct for one API process; distributed instances require a shared Redis store.
- Synchronous AI calls can be moved to a queue with job status endpoints.
- MongoDB/PostgreSQL backups and observability are deployment concerns, not present repository features.

## Major trade-offs

Two persistence systems are more operationally complex than one. The split is deliberate: graph aggregates fit documents while user/team relationships fit relational constraints. Deterministic rules are explainable but incomplete; AI adds broader suggestions but is non-deterministic. The current editor is direct and learnable, but versioning and real-time collaboration would require more concurrency design.
