# Product Requirements Document — System Design Visualizer

## Problem statement

Software architectures are difficult to reason about once they include multiple services, databases, APIs, queues, and dependencies. Text notes and static diagrams make it easy to miss disconnected components, unsafe dependencies, or unclear ownership. This product will provide a visual, structured model that users can create, inspect, validate, save, and analyze.

## Problem model

An architecture is modelled as a directed graph:

- **Nodes** represent systems such as clients, services, databases, APIs, queues, and external providers.
- **Edges** represent a dependency or data flow, with source, target, protocol, and optional label.
- **Rules** inspect graph structure and node metadata for deterministic issues.
- **Analysis** converts the graph into bounded context for a structured AI review; it does not replace deterministic checks.

This separates a design's visual shape, stored data, rule-based correctness, and advisory feedback.

## Target users and needs

| User | Need |
| --- | --- |
| Student | Practise explaining a system design and see concrete gaps. |
| Junior developer | Turn an informal design into an inspectable architecture graph. |
| Team member | Save a design and understand its systems and dependencies. |

## Goals

- Make architecture relationships visible and editable.
- Persist reusable architecture designs.
- Identify clear structural problems deterministically.
- Provide explainable, structured AI recommendations.
- Keep the product understandable enough for a student project and viva.

## Non-goals

- Automatically generating production infrastructure.
- Replacing security or architecture review by experts.
- Executing deployed systems or monitoring live traffic.
- Calling an LLM directly from the browser.

## User stories

- As a user, I want to add and connect architecture components so I can represent a system.
- As a user, I want to save and reopen a graph so I can iterate on a design.
- As a user, I want rule violations with explanations so I can correct obvious mistakes.
- As a user, I want structured analysis so I can discuss trade-offs and improvements.
- As a team member, I want designs associated with a team so ownership is clear.

## Functional requirements (planned)

1. Render an architecture editor with node and edge creation, editing, and deletion.
2. Support architecture project creation, retrieval, update, and deletion.
3. Run deterministic graph validation and return machine-readable issues.
4. Authenticate users and associate users with teams and team roles.
5. Request LLM analysis through the backend and validate its structured response.
6. Return predictable REST responses and error formats.

## Non-functional requirements (planned)

- Responsive editor interactions for typical student-sized graphs.
- Clear validation messages linked to relevant node or edge IDs.
- Input validation and safe error messages.
- Secrets retained only in backend environment configuration.
- Maintainable separation of routes, controllers, services, and persistence.

## Main features

Architecture editor, graph persistence, deterministic validation, accounts/teams, and AI-assisted analysis are the planned primary features.

## Constraints

- JavaScript is the planned implementation language.
- MongoDB is reserved for flexible graph documents; PostgreSQL is reserved for relational identities and memberships.
- The OpenAI API must be accessed only through the backend.
- AI output must conform to a backend-validated schema before it is returned.
- The project should avoid unnecessary infrastructure and remain explainable in a viva.

## Security requirements (planned)

- Hash passwords with bcrypt; issue and verify JWTs server-side.
- Require authorization before graph/team operations.
- Keep `.env` ignored and never expose API keys in client bundles.
- Validate request bodies, graph payloads, and LLM output.
- Use appropriate HTTP status codes without leaking internal errors.

## Future improvements

Graph version history, sharing controls, collaborative editing, richer rule packs, diagram import/export, and queued analysis for longer requests.
