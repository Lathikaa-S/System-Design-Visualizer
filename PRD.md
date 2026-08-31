# Product Requirements Document — System Design Visualizer

## Problem and model

Software architectures become difficult to reason about when services, clients, databases, queues and external APIs are recorded only as notes or static diagrams. The product represents an architecture as a directed graph: typed components are nodes, connections are directed edges, deterministic rules identify structural problems, and an LLM supplies advisory feedback in a predictable schema.

This separation keeps visual state, persisted data, objective rules and non-deterministic advice distinct.

## Users

- Students practising how to explain system designs and trade-offs.
- Junior developers turning an informal design into an inspectable graph.
- Team members reviewing systems and dependencies under known ownership.

## Implemented goals and acceptance criteria

1. A user can register, log in, retain a session and log out.
2. An authenticated user can create, list, open, edit and delete only their own graph projects.
3. The editor can add typed components, connect them, edit metadata and save positions.
4. The API rejects invalid, oversized, duplicate or dangling graph data.
5. Deterministic rules report severity, explanation, recommendation and affected IDs.
6. AI analysis runs only on the backend, receives bounded graph context and returns strict schema-validated JSON.
7. The UI displays loading, error, empty, success and retry states on important asynchronous flows.
8. Secrets remain outside Git and are required explicitly at server startup.
9. Automated tests verify rules, input boundaries, authentication, REST flows and AI response parsing without external credentials.

## Non-functional requirements

- Owner scoping on every project database operation.
- Parameterized SQL for user and team queries.
- Predictable HTTP status codes and safe error bodies.
- Compound MongoDB and SQL indexes for current access patterns.
- Responsive layouts for desktop and narrow screens.
- Maximum 200 components and 500 connections per request to bound API/prompt work.
- AI findings are advisory and never bypass deterministic checks.

## Non-goals

- Generating or deploying production infrastructure.
- Replacing expert architecture/security review.
- Live collaborative editing, payments or social login.
- Uploading arbitrary files or executing user code.
- Treating an LLM response as a security guarantee.

## Main user flow

1. Register or log in.
2. Create a project from the dashboard.
3. Add components and connections in the visual editor.
4. Save the architecture to MongoDB.
5. Run deterministic validation and select affected nodes from the issue panel.
6. Request AI review; the backend validates the persisted graph, builds a guarded prompt, validates structured output, records usage and stores the report.

## Constraints and trade-offs

JavaScript is used end to end. MongoDB stores the variable nested graph aggregate, while PostgreSQL preserves identity/team referential integrity. Two databases increase setup cost but fit the two data shapes. Synchronous AI calls simplify the user flow but should become queued work under load. Local-storage JWTs are acceptable for this educational build but secure cookies are the production improvement.

## Future work

Graph version history, team project authorization, distributed rate limiting, collaborative WebSockets, deployment manifests, export/import, queued AI jobs and live-service end-to-end tests are intentionally not claimed as implemented.
