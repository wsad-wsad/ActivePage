# Interface architecture

Role: UI + all app logic — reading view, recall triggers, quiz, scheduling, state.
State lives per app under `apps/` (differs per app type, e.g. future `apps/web`),
first app: browser (IndexedDB). Static site served from a server; user fetches
their page. All model calls go through Agent (simple chat, pass-through for now).

Error notification (`notify(err)` + channels): **TBD — next work item.**

```mermaid
graph TD;
  A[PDF upload] --> B[reading view]
  B --> C{recall trigger}
  C -->|hybrid: time + position| D[quiz: MCQ / short essay]
  C -->|daily schedule| D
  D --> E[FSRS schedule]
  E --> F[streak]
```
