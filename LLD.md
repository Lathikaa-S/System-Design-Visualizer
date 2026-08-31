# Low-Level Design — System Design Visualizer

## Source organization

```text
client/src/
  components/   protected route and result panels
  context/      authenticated session state
  pages/        auth, dashboard, editor and profile flows
  services/     fetch boundary for REST endpoints
server/src/
  ai/           prompt and output contracts
  config/       environment and database connections
  controllers/  auth/team HTTP coordination
  middleware/   JWT, rate limiting and error handling
  models/       Mongoose graph document
  routes/       REST resource endpoints
  services/     auth, teams, projects, validation and AI
  validators/   request normalization and constraints
server/tests/   unit and authenticated API integration tests
```

## MongoDB project document

A project embeds `components[]`, `connections[]`, validation results and the latest AI analysis. Components contain a stable string ID, supported type, display metadata, finite canvas position and flexible configuration. Connections contain a unique string ID and source/target component IDs. The request validator enforces uniqueness and referential validity because MongoDB cannot enforce relationships between embedded array elements.

Indexes:

- `{ ownerId: 1, updatedAt: -1 }` supports the owner dashboard.
- `{ teamId: 1, updatedAt: -1 }` is sparse and prepares team ordering without indexing personal null values.

The statistics endpoint uses `$match`, `$project`, `$group` and final `$project` stages to compute counts and an average without loading all project documents into Node.js.

## PostgreSQL schema

`users` and `teams` each have UUID primary keys. `team_members` is the normalized many-to-many relationship with foreign keys, cascade deletion, a role check and a unique `(team_id, user_id)` constraint. User and team/role indexes match the membership filters. Queries use positional parameters.

## Request validation

Project requests are normalized into an allowlisted shape. Limits are 120 characters for names, 1,000 for project descriptions, 200 components and 500 connections. Component types are allowlisted. IDs must be non-empty and unique; every edge endpoint must exist. Unknown object properties are discarded rather than passed to MongoDB.

Auth validators trim/lowercase emails and check name, email and password bounds. Database uniqueness remains the final concurrent duplicate-account guard.

## Validation engine

`createArchitectureValidator(rules)` returns a function that closes over a rule array. The default rules detect direct client/database access, isolated nodes, self-edges, a missing backend, disconnected authentication, backend-without-persistence and potential single points of failure. Each issue contains severity, title, message, affected component IDs and recommendation. A hoisted helper calculates error/warning/info totals.

## AI contract

The prompt includes role, scope, explicit instruction/data separation, anti-injection guidance, assessment priorities and a 30,000-character bound. Only selected graph fields and deterministic results are serialized. OpenAI is asked for strict JSON Schema output. Zod independently checks nested fields, enums, lengths, array sizes and unknown keys. Successful results return the analysis plus model/input/output/total token metadata. Provider, JSON or schema errors become a safe `502`.

## HTTP and error paths

- `201` project/account creation.
- `200` reads, updates, validation and analysis.
- `204` successful delete with no response body.
- `400` malformed/invalid JSON or graph/auth input.
- `401` missing, expired or invalid authentication.
- `404` owner-scoped resource not found (also avoids revealing another owner's project).
- `409` duplicate account email.
- `413` graph exceeds supported limits.
- `429` auth request allowance exceeded.
- `502` AI provider/output failure.
- `503` AI is not configured.
- `500` unexpected failure with hidden internal details.

## Test design

Pure unit tests cover graph validation closures, request constraints, rate limiting, fixture callbacks/Promises, prompt boundaries and structured-output parsing. Supertest drives the real Express middleware/router stack with fake persistence/AI boundaries, verifying JWT rejection plus create/list/validate/analyze/delete behavior. Live infrastructure tests remain a future addition because they require provisioned services and credentials.
