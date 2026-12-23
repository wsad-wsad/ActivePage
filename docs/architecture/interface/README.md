# Interface

Status: planned. [packages/Interface/index.ts](../../../packages/Interface/index.ts) is an empty entry today. Interface is headless app logic, state, triggers, and scheduling. UI owns presentation; Interface never imports UI.

## Start here

- [Chat flow](../chat.md): receives `ChatRequest` and stores messages with `id` and `createdAt`.
- [Startup](../startup.md): config bootstrap and backup states.
- [Error handling](../error-handling.md): error contract and `notify(err)` carrier.
- [Reading loop](../reading-loop.md): planned reading and recall sequence.
- [Architecture layers](../README.md): import direction.

## Planned scope

- App state and storage adapter per app type under `apps/`. First browser app planned as `apps/web` with IndexedDB; `storage.kind` in config selects the adapter. See [shared/config.md](../shared/config.md).
- Messages stored in app state with `id` and `createdAt` (epoch-ms).
- Triggers: hybrid time and position.
- Quiz: MCQ and short essay.
- FSRS schedule and streak tracking.
- All model calls go through Agent.
- `notify(err)` entry and channels: next work item in [docs/flow/todo.md](../../flow/todo.md).

## Import rules

Interface may import Agent, Engine, and shared. Interface must not import UI. Enforced by [tests/import-direction.test.ts](../../../tests/import-direction.test.ts).

## Direct children

None yet. Planned Interface detail lives in this file until it deserves its own topic.
