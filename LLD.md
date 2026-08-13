# Low-Level Design — System Design Visualizer

## Planned frontend structure

```
client/src/
  pages/          # Dashboard, Editor, Project, Login, Team
  components/     # Canvas, typed nodes, toolbar, issue/analysis panels
  services/       # REST client and endpoint-specific calls
  hooks/          # Graph, auth, and data-fetching hooks
  routes/         # React Router route definitions and guards
```

Components will compose the editor page; hooks will keep UI state and side effects close to their consumers. Services will isolate HTTP details from presentation components.

## Planned backend structure

```
server/src/
  routes/         # Endpoint registration
  controllers/    # Request/response coordination
  services/       # Projects, auth, validation, AI orchestration
  middleware/     # Auth, request validation, error handling
  validators/     # Request and graph schemas
  models/         # MongoDB graph model and PostgreSQL access models
  ai/             # Prompt construction and structured-output validation
  config/         # Environment configuration
```

**Phase 3 implementation note:** auth routes/controllers/services, request validators, JWT authentication middleware, and team service/routes now exist alongside the Phase 2 foundation. MongoDB project models, project services, validation, and AI files remain unimplemented.

## MongoDB architecture project schema (planned)

```json
{
  "_id": "ObjectId",
  "ownerId": "postgres-user-uuid",
  "teamId": "postgres-team-uuid | null",
  "name": "Checkout platform",
  "description": "...",
  "nodes": [{ "id": "api", "type": "service", "label": "API", "data": {} }],
  "edges": [{ "id": "web-api", "source": "web", "target": "api", "protocol": "HTTPS" }],
  "createdAt": "ISO date",
  "updatedAt": "ISO date"
}
```

`nodes.id` is unique within a project; every edge source and target must reference an existing node.

## PostgreSQL schema (planned)

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE teams (
  id UUID PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE team_members (
  id UUID PRIMARY KEY,
  team_id UUID NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role VARCHAR(30) NOT NULL CHECK (role IN ('owner', 'member')),
  UNIQUE (team_id, user_id)
);
```

Planned membership lookup:

```sql
SELECT t.id, t.name, tm.role
FROM teams t
JOIN team_members tm ON tm.team_id = t.id
WHERE tm.user_id = $1;
```

## Planned REST API

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/auth/register` | Create a user, bcrypt hash, and JWT |
| POST | `/api/auth/login` | Authenticate using bcrypt and return a JWT |
| GET | `/api/auth/me` | Return authenticated user |
| GET | `/api/projects` | List accessible projects |
| POST | `/api/projects` | Create a graph project |
| GET | `/api/projects/:id` | Fetch one project |
| PUT | `/api/projects/:id` | Replace/update a project graph |
| DELETE | `/api/projects/:id` | Delete a project |
| POST | `/api/projects/:id/validate` | Run deterministic validation |
| POST | `/api/projects/:id/analyze` | Request structured AI analysis |
| GET | `/api/teams` | List authenticated user's teams/roles using SQL JOIN |

Example validation response:

```json
{
  "valid": false,
  "issues": [{
    "ruleId": "NO_CLIENT_DATABASE_EDGE",
    "severity": "error",
    "message": "Clients must not connect directly to databases.",
    "elementIds": ["web-db"]
  }]
}
```

## Architecture validation rules (planned)

1. Project name, node IDs, node types, and edge endpoints are required.
2. Node IDs must be unique; edge IDs must be unique.
3. Every edge must point to existing source and target nodes.
4. An edge may not connect a node to itself unless an explicit future rule permits it.
5. Client nodes may not connect directly to database nodes.
6. Database nodes must have at least one service dependency to be considered connected.
7. Protocol values must be appropriate for the connected node types.

Rules will report issues, not silently change a user's design.

## AI structured output schema (planned)

```json
{
  "summary": "string",
  "strengths": ["string"],
  "risks": [{ "title": "string", "severity": "low|medium|high", "explanation": "string" }],
  "recommendations": [{ "priority": "low|medium|high", "action": "string", "rationale": "string" }],
  "assumptions": ["string"]
}
```

The backend will constrain the prompt to this schema, parse JSON, validate required fields and enums, and reject or retry invalid model output without exposing raw provider errors.

## Error handling paths (planned)

- Invalid JSON or request schema: `400 Bad Request`.
- Missing/invalid JWT: `401 Unauthorized`.
- Authenticated user lacks ownership or membership: `403 Forbidden`.
- Unknown project: `404 Not Found`.
- Duplicate account email: `409 Conflict`.
- Database, validation-service, or LLM-provider failure: normalized `500`/`502` responses with a safe error code and server logging.
