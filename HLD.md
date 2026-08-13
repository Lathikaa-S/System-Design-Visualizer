# High-Level Design — System Design Visualizer

## System overview

The planned system is a React single-page application backed by an Express REST API. The frontend renders and edits an architecture graph. The backend owns authorization, validation, persistence, and LLM access.

**Phase 3 implementation note:** React/Vite, Express, CORS, health checks, environment configuration, PostgreSQL-backed registration/login, bcrypt hashing, JWT middleware, protected user endpoints, and protected team-membership lookup now exist. The editor, MongoDB persistence operations, validation, and LLM functionality remain planned.

```mermaid
flowchart LR
  U[User] --> F[React Frontend]
  F -->|REST API / JWT| B[Express Backend]
  B -->|Architecture graph documents| M[(MongoDB)]
  B -->|Users, teams, memberships| P[(PostgreSQL)]
  B -->|Structured analysis request| L[LLM API]
  L -->|JSON response| B
```

## Frontend architecture

React pages will handle editor, project list, project detail, login, and team views. Reusable components will render the editor toolbar, graph nodes, issue panel, and analysis panel. A service layer will make API calls; routing will separate views.

## Backend architecture

Express routes delegate to controllers, which coordinate services. Middleware will authenticate requests, validate input, and normalize errors. Services will contain graph operations, deterministic validation, database access, and AI orchestration.

## Data responsibilities

- **MongoDB:** architecture graph documents have nested, variable-size nodes, edges, metadata, and validation results. A document model fits this flexible aggregate.
- **PostgreSQL:** users, teams, and memberships have stable relationships, constraints, and membership queries. Relational tables and joins fit this ownership model.

Keeping these responsibilities separate avoids forcing graph data into many relational tables while preserving integrity for identity and team membership.

## Authentication architecture

The backend will hash passwords with bcrypt and issue JWTs after login. The frontend will send the token with protected REST requests. Express middleware will verify the token and attach the authenticated user context before controllers run.

Phase 3 implements this flow. PostgreSQL is the source of truth for users and memberships; `GET /api/teams` uses a parameterized SQL JOIN to return a member's team roles. The browser stores the short-lived JWT in localStorage for this educational implementation; a hardened production version should use secure HTTP-only cookies instead.

## Architecture editor

React Flow will provide the planned graph canvas. The editor will translate user actions into a graph payload composed of typed nodes and directed edges. The API will be the persistence boundary; the browser will not connect to databases directly.

## Deterministic validation engine

The backend will evaluate explicit rules, such as required node fields, no dangling edges, unique node IDs, allowed connection types, reachable data stores, and no direct client-to-database edge. It will return issue objects with severity, message, rule ID, and affected element IDs.

## LLM integration

After deterministic validation, the backend may send a selected, sanitized graph summary and rule findings to the LLM API. The response must use a defined JSON shape and be schema-validated by the backend. AI feedback is advisory and must not be treated as a security guarantee.

## Data flow

1. A user edits nodes and edges in the frontend.
2. The frontend sends an authenticated REST request to Express.
3. The backend validates payload and authorization, then stores/retrieves graph documents from MongoDB and ownership data from PostgreSQL as needed.
4. A validation request runs deterministic rules and returns issues.
5. An analysis request additionally calls the LLM through the backend, validates its JSON, and returns structured recommendations.

## Error handling and security

Controllers will return correct HTTP status codes; centralized middleware will turn expected errors into a consistent JSON shape and hide internal details. Inputs, JWTs, permissions, graph payloads, and AI responses will be validated. Environment variables keep database URLs, JWT secrets, and OpenAI keys out of source control.

## Scalability considerations

The initial design targets modest graph sizes. Stateless API instances can scale horizontally, while MongoDB and PostgreSQL indexes should support project and membership lookups. Long-running AI requests may later move to a queue.

## Major trade-offs

- Two databases add operational complexity, but each matches a distinct data shape.
- Deterministic rules are transparent but cannot judge every architecture trade-off; AI adds perspective but is non-deterministic.
- Synchronous AI calls simplify the first version; background jobs may be needed later for reliability and latency.
