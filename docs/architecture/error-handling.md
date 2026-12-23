# Error handling

```mermaid
sequenceDiagram
    participant F as foreign code
    participant A as local adapter (planned)
    participant S as shared makeError (existing)
    participant C as carrier
    participant U as UI (planned)

    F-->>A: failure (throw, reject, bad data)
    A->>S: makeError(code, detail?, report?)
    S-->>A: TravelError
    A-->>C: TravelError
    C-->>U: TravelError unchanged
    U->>U: print message, offer report copy block
```

## Rules

- Errors are created locally in a package's `errors/` folder; nothing else constructs or re-forms them.
- After `makeError`, the error is inert `TravelError` data. No exceptions cross package boundaries.
- The transport carries the envelope unchanged. It never creates or re-forms errors.
- If forwarding itself fails, log with `console.error` and swallow. Never produce a new user-facing error.
- Existing today: shared catalog, `makeError`, `TravelError`, and the config return-value path. Adapters, chat stream runtime, and UI rendering are planned.

## Contract

[packages/shared/errors](../../packages/shared/errors/) owns the shared error language and envelope.

```ts
export type ErrorCode = keyof typeof error_messages;

export type TravelError = {
  code: ErrorCode;
  message: string;
  report?: string;
};

export function makeError(
  code: ErrorCode,
  detail?: string,
  report?: string,
): TravelError;
```

Codes in [messages.ts](../../packages/shared/errors/messages.ts): `out_of_credit`, `network`, `rate_limit`, `invalid_config`, `storage`, `internal`. Adding a code adds its message and its type in one edit; an unknown code or missing message is a compile error. `makeError` omits `report` unless provided.

## Shown vs kept

| field | content | delivery |
|-|-|-|
| `message` | catalog sentence plus user-safe detail | always, primary text |
| `report?` | technical payload (stack, code, issues) | copyable block for internal or large failures |
| `cause` | raw internals | log and debug only; never in the envelope |

## User-facing rules

- The error is a separate message type, never mixed into chat messages.
- Never show raw error prose. For `internal`, show the generic sentence plus a report block.
- The renderer prints `message` and offers `report` as a copyable block. It never interprets error types.

## Adapters

| adapter | source | mapping | status |
|-|-|-|-|
| `Engine/errors/from_provider` | AI SDK and provider failures | 429 to `rate_limit`; 402 or credit failure to `out_of_credit`; fetch failure to `network`; else `internal` with stack in `report` | planned |
| `shared/config/from_zod` | zod issues | `invalid_config`, detail is joined issue paths | planned |
| `Interface/errors/from_storage` | IndexedDB and storage failures | `storage` with detail | planned |

Config `load` currently returns issue strings in `LoadResult` data; the zod adapter is planned. See [shared/config.md](shared/config.md).

## Carriers

| carrier | path | mechanism | status |
|-|-|-|-|
| stream part | Engine to Agent to Interface (chat) | `ErrorMessage` in the `StreamPart` stream; Agent passes it through untouched | contract exists; runtime planned |
| return value | shared/config to Interface bootstrap | `LoadResult` and `BackupResolution` as data, never thrown; see [startup.md](startup.md) | existing |
| direct call | Interface internal | `notify(err)` and channels | planned, next work item |

## Retry

The Vercel AI SDK retries `network` and `rate_limit` silently. On exhaustion, the final failure is transformed by the Engine adapter and surfaced through the stream carrier; the user always sees the outcome. Notifying on each retry is deferred in [docs/flow/todo.md](../flow/todo.md).

## Related

- Config contract: [shared/config.md](shared/config.md)
- Chat stream contract: [chat.md](chat.md)
- Engine overview: [engine/README.md](engine/README.md)
- Interface overview: [interface/README.md](interface/README.md)
- UI overview: [ui/README.md](ui/README.md)
