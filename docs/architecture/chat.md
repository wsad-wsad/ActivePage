# Chat flow

Status: runtime planned. Only the chat contract exists in [packages/Engine/schema/chat.ts](../../packages/Engine/schema/chat.ts).

```mermaid
sequenceDiagram
    participant UI as UI (planned)
    participant I as Interface (planned)
    participant A as Agent simple chat (planned)
    participant E as Engine unified (planned)
    participant P as provider

    UI->>I: ChatRequest (system first, then history)
    I->>I: store messages with id and createdAt (epoch-ms) in app state
    I->>A: ChatRequest
    A->>E: pass-through
    E->>E: translate layout B
    E->>P: stream via Vercel AI SDK
    P-->>E: model stream
    E-->>A: StreamPart stream
    A-->>I: StreamPart stream (pass-through)
    I-->>UI: StreamPart stream
    loop per StreamPart
        alt ChatChunk
            UI->>UI: append delta to chat message
        else ErrorMessage
            UI->>UI: render separate error message
        end
    end
```

## Rules

- Contract types are plain TypeScript. They are built and consumed in process, so compile-time checks are enough; zod enters only at external boundaries. See [shared/README.md](shared/README.md).
- Agent is a pass-through in V0. Profiles and agentic behavior are later; see [agent/README.md](agent/README.md).
- Interface stores messages with `id` and `createdAt` (epoch-ms) in per-app state; see [interface/README.md](interface/README.md).
- Translation: [engine/message-translation.md](engine/message-translation.md). Error path: [error-handling.md](error-handling.md).

## Contract

```ts
export type Tool = {
  name: string;
  description: string;
  parameters: Record<string, unknown>; // JSON Schema
};

export type ToolCall = {
  id: string;
  name: string;
  arguments: Record<string, unknown>;
};

export type ChatMessage =
  | { id: string; createdAt: number; role: "system"; content: string }
  | { id: string; createdAt: number; role: "custom"; source?: string; content: string }
  | { id: string; createdAt: number; role: "user"; content: string }
  | { id: string; createdAt: number; role: "assistant"; content: string; toolCalls?: ToolCall[] }
  | { id: string; createdAt: number; role: "tool"; toolCallId: string; content: string };

export type ChatRequest = {
  messages: ChatMessage[];
  model?: string;
  stream: true;
  tools?: Tool[];
};

export type ChatChunk = {
  type: "chat";
  delta: string;
};

export type ErrorMessage = { type: "error" } & TravelError;

export type StreamPart = ChatChunk | ErrorMessage;
```

`toolCalls` and `role: "tool"` are unused in V0. They are declared so the agentic phase keeps the same contract.

## States

- `ChatChunk`: append `delta` to the UI chat message.
- `ErrorMessage`: a separate error bubble with a copyable report; never mixed into chat text. See [error-handling.md](error-handling.md).
- Provider or stream failure before first token: the same `ErrorMessage` part; see [error-handling.md](error-handling.md).
