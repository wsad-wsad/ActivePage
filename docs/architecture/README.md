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

Only `shared` has implemented code today. The other layer packages are placeholders. Layer pages and cross-layer topics will be linked here as they are written.
