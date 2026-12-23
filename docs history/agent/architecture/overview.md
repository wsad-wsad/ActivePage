# Agent architecture

Role: no recall logic, no provider access. Custom-built (no Vercel AI SDK).
Now: simple chat — pass-through to Engine.
Later: agentic layer (tools + skills), chat with different profiles.
V1: no local error system — errors pass through untouched (`flow/error.md`).

```mermaid
graph TD;
  A[Interface] --> B[simple chat - now]
  A --> C[agentic - later]
  B --> D[Engine]
  C --> E[agent loop]
  E --> F[tools]
```
