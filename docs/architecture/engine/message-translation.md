# Message translation

Status: planned in `Engine/unified`. The chat contract exists in [packages/Engine/schema/chat.ts](../../../packages/Engine/schema/chat.ts).

## Layout B

`Engine/unified` maps our messages to AI SDK `ModelMessage[]` in one pass, in array order:

| ours | AI SDK | mapping |
|-|-|-|
| `system` (first) | `system` | single system message |
| `custom` | `user` | at its chronological position; `source` stripped |
| `user` | `user` | 1:1 |
| `assistant` (with optional `toolCalls`) | `assistant` | 1:1 |
| `tool` | `tool` | 1:1 |

Reason: injections can arrive mid-session (LLM guidance). Keeping each `custom` at its chronological position keeps the prefix stable, so cached conversation is not invalidated. Folding mid-session customs into the system block would shift every later message.

## Provider response

Provider output maps to `StreamPart` in [packages/Engine/schema/chat.ts](../../../packages/Engine/schema/chat.ts):

| provider event | our part |
|-|-|
| text delta | `ChatChunk { type: "chat", delta: string }` |
| provider failure | `ErrorMessage { type: "error" } & TravelError` |

Error mapping and retry rules: [error-handling.md](../error-handling.md). Chat sequence: [chat.md](../chat.md).
