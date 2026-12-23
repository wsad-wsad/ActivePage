# Flow: chat (simple chat — V1)

```mermaid
sequenceDiagram
    participant UI as Interface
    participant Ag as Agent (simple chat)
    participant En as Engine.unified
    participant P as provider

    UI->>Ag: ChatRequest (system first, then history)
    Ag->>En: pass-through, no logic
    En->>En: translate (layout B — see engine overview)
    En->>P: streamText (vercel ai sdk)
    P-->>En: model stream
    En-->>UI: StreamPart stream (via Agent pass-through)
    loop per StreamPart
        alt ChatChunk
            UI->>UI: append delta → chat message (rendered)
        else ErrorMessage
            UI->>UI: separate error bubble + copy (never mixed into chat)
        end
    end
```

Rules:
- No zod here: all in-process, types enforce the shapes (zod only at external boundaries).
- Agent adds nothing in V1 — it forwards the stream untouched (profiles/agentic later).
- Messages stored by Interface with `id` + `createdAt` (epoch-ms) in per-app state.
