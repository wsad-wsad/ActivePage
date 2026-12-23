# Agent

Status: planned. [packages/Agent/index.ts](../../../packages/Agent/index.ts) is an empty entry today. Agent is model orchestration with no recall logic and no provider access. It is custom-built, not Vercel AI SDK.

## Start here

- [Chat flow](../chat.md): simple chat pass-through and `StreamPart` handling.
- [Error handling](../error-handling.md): Agent passes errors through untouched.

## Scope

- Now (planned): simple chat pass-through to Engine. No added logic in V0.
- Later (planned): agentic layer with tools, skills, and profiles.

```mermaid
graph TD
  I["Interface"] --> S["simple chat: now"]
  I --> G["agentic: later"]
  S --> E["Engine"]
  G --> L["agent loop"]
  L --> T["tools"]
```

Errors pass through untouched in V0. The runtime graph and agent loop are planned; see [error-handling.md](../error-handling.md).

## Import rule

Agent may import Engine and shared. Enforced by [tests/import-direction.test.ts](../../../tests/import-direction.test.ts).

## Direct children

None yet. Planned Agent detail lives in this file until it deserves its own topic.
