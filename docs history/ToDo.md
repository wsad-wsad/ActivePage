# ToDo

Skipped / deferred notes from sessions. Scope-level TBDs live in `docs/outline.md`.

## Now
- [ ] Interface error notification: `notify(err)` entry + channels — **work next**
- [ ] Research key store safety (per app type) — pick where keys live; user wants to
      learn the security basics first, blocks config key design
- [x] Test suite: `bun test` + `*.test.ts` — config/errors units, import-direction guard,
      type-level via `@ts-expect-error` (see `docs/tooling.md`)
- [x] `packages/shared/config/` — schema + startup load + backup resolution
- [x] Config strictness: `.strictObject` — unknown keys fail startup
- [x] Deep-freeze config (in `load()`, from creation)
- [ ] Config hot-reload watcher (detect file change at runtime, pi-style) — V1 scope?
      app-layer I/O, Interface decides; `setConfig` already reload-safe (tested)

## When it hurts
- [ ] Notify on each retry attempt (rare circumstance — AI SDK retries silently today)
- [ ] Prefix marker on translated `custom` messages (`[app injection]`) — only if the
      model starts reading mid-session injections as the human speaking
- [ ] Benchmark provider prefix caching: streaming vs non-streaming requests
- [ ] Zod validation for storage reads (when storage lands)

## Ideas (unvalidated)
- [ ] Mid-session LLM guidance: another LLM injects `custom` messages while reading

## By design, don't "clean up"
- `toolCalls` / `role: "tool"` are unused in V1 — declared so the agentic phase
  doesn't break the contract
