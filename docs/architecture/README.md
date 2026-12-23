# Architecture

This folder describes how the app is put together. Start with the layer diagram, then open the layer folder or cross-layer topic for detail.

```mermaid
graph TD
  UI[UI] --> IF[Interface]
  UI --> SH[shared]
  IF --> AG[Agent]
  IF --> EN[Engine]
  IF --> SH
  AG --> EN
  AG --> SH
  EN --> SH
```

Imports only go down the diagram. `shared` is the leaf: any layer may import it, and it imports none of the app layers. [tests/import-direction.test.ts](../../tests/import-direction.test.ts) enforces this.

| layer | role |
|-|-|
| UI | Presentation only. |
| Interface | App logic and state. Calls Agent and Engine. |
| Agent | Model orchestration. Pass-through chat planned, agentic layer later. |
| Engine | Provider calls and message translation. |
| shared | Leaf contracts and policies. Currently errors and config. |

Only `shared` has implemented code today. The other layer packages are placeholders. Engine has the chat contract in `packages/Engine/schema/chat.ts`; its runtime is planned.

## Layer pages

- [UI](ui/README.md): presentation, planned reading view.
- [Interface](interface/README.md): headless app logic, state, triggers, scheduling.
- [Agent](agent/README.md): model orchestration, planned pass-through chat.
- [Engine](engine/README.md): provider calls, message translation.
- [shared](shared/README.md): leaf contracts and policies.

## Cross-layer topics

- [Error handling](error-handling.md): error policy, catalog, carriers, retry.
- [Config startup](startup.md): bootstrap sequence and backup states.
- [Chat flow](chat.md): chat sequence and contract.
- [Reading loop](reading-loop.md): planned reading and recall sequence.
