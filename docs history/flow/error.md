# Flow: error (creation → travel → user)

```mermaid
sequenceDiagram
    participant P as provider / foreign code
    participant Eg as errors/ (local adapter)
    participant En as Engine.unified
    participant Ag as Agent
    participant UI as Interface

    P-->>En: stream error part (or throw before first token)
    En->>Eg: classify (code, detail, report)
    Eg->>Eg: makeError(code, detail, report) — shared catalog
    Eg-->>En: TravelError { code, message, report? }
    En-->>Ag: yield { type: "error", ... } in StreamPart stream
    Ag-->>UI: pass-through, untouched
    UI->>UI: print message + copyable report block (channel TBD)
```

Rules:
- Creation + adaptation happen in the origin package's `errors/` folder only;
  wording comes from the shared catalog (`packages/shared/errors/`).
- After `makeError` the error is inert data; transport has no logic to fail.
- `cause` stays local (log/debug) — never in the envelope.
- If even rendering fails → `console.error`, swallow — never a new user-facing error.
- Startup errors take the `flow/startup.md` path instead (return value carrier).
- Retry: AI SDK retries silently, final failure always reaches the user.
