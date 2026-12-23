# Error handling (policy + system)

## System
- Creation is **local**: each package's `errors/` folder classifies foreign errors
  and captures `cause`/`detail`. Nothing outside `errors/` constructs errors.
- The **language is shared**: `packages/shared/errors/` holds one catalog of
  code → message. `ErrorCode = keyof typeof error_messages` — adding a code adds
  its message and its type in a single edit; unknown code or missing message is a
  **compile error**.
- Transformation happens at origin: `makeError(code, detail?, report?)` returns
  `{ code, message, report? }`. After this the error is **inert data — no exceptions
  cross package boundaries**.
- The transport is only pre-existing channels, so it cannot be a source of errors:

| carrier | path | mechanism |
|---|---|---|
| stream part | Engine → Agent → Interface (chat) | `ErrorMessage` yielded in the `StreamPart` stream; Agent forwards untouched |
| return value | config → bootstrap (startup) | `load()` Result — see `flow/startup.md` |
| direct call | Interface internal | `notify(err)` — **TBD, work next** |

- Transport never creates or re-forms errors. If forwarding itself breaks →
  `console.error`, swallow. The error system never produces user-facing errors.

### Shown vs kept
| field | content | how it reaches the user |
|---|---|---|
| `message` | catalog sentence + user-safe detail | always, as the primary text |
| `report?` | technical payload (stack/code/issues) | copyable block — large/internal errors |
| `cause` | raw internals, log/debug only | never (not in the envelope) |

### Adapters — the only foreign→ours boundaries
- `Engine/errors/from_provider` — AI SDK errors → 429 `rate_limit`, 402/credit
  `out_of_credit`, fetch failure `network`, else `internal` (+ stack in `report`)
- `shared/config/from_zod` — zod issues → `invalid_config` (detail = joined paths)
- `Interface/errors/from_storage` — IndexedDB failures → `storage` (detail)

## Rules (user-facing)
- The error is a **separate message type**, never mixed into the chat message.
- The user **never sees a raw error** as prose: meaningful copyable message;
  internal → generic sentence + `report` block to copy for a report or an LLM.
- The renderer prints `message` and offers `report` — it never interprets error
  types itself.
- Reliability: fallback before failure (config boots from backup with a warning —
  `flow/startup.md`).

## Retry
- AI SDK retries `network`/`rate_limit` silently; on exhaustion the final failure
  is transformed and notified — the user always sees the outcome.
- Future change (rare circumstance): notify on each retry attempt. Revisit if
  retries become visible/long.
