# Engine architecture

Role: request handling + routing + providers via vercel ai sdk
(OpenAI-compatible schema, many providers). Policy: `docs/architecture/error-handling.md`.

```
packages/Engine/
  schema/     contract only (plain TS; zod enters at external boundaries)
  core/       validation, errors, main
  unified/    chat() → ai sdk; calls core at the boundary
```

Config lives outside the layers: `packages/shared/config/` (zod-validated at startup;
provider list, storage choice, app settings — imported by all 3 packages).

## Message translation (layout B)
`Engine/unified` maps our messages → AI SDK `ModelMessage[]`, one pass, array order:

| ours | AI SDK |
|---|---|
| `system` (first) | `system`, single |
| `custom` | `user` at its chronological position (source stripped, not sent) |
| `user` / `assistant` (+ toolCalls) / `tool` | 1:1 |

Reason: injections can arrive mid-session (LLM guidance — idea stage). Appending at
their own position keeps the prefix stable so cached conversation isn't invalidated;
folding mid-session customs into the system block would shift everything after it.

## Validation
- `parse(unknown) → Result` at the boundary (trust boundary), sync.
- Provider/stream failures → typed EngineError (thrown / stream error event).
- No validation of our own in-process objects (types already enforce them).

## Errors (mechanism)
- Creation + transformation live in `Engine/errors/` (from_provider at the stream
  boundary, internal fallback); nothing outside constructs errors.
- `ErrorMessage { code, message, report? }` travels in the stream as its own type.
- Journey: `docs/flow/error.md`; policy: `docs/architecture/error-handling.md`.
