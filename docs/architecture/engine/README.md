# Engine

Status: the chat contract exists in [packages/Engine/schema/chat.ts](../../../packages/Engine/schema/chat.ts). [packages/Engine/index.ts](../../../packages/Engine/index.ts) is an empty entry; the runtime is planned.

Role: request handling, routing, and provider calls through the Vercel AI SDK (OpenAI-compatible schema, many providers). Config lives outside the layers in [packages/shared/config](../../../packages/shared/config/).

## Layout

```text
packages/Engine/
  index.ts          placeholder entry
  schema/
    chat.ts         implemented contract, plain TS
  core/             planned: validation, errors, main
  unified/          planned: chat() -> AI SDK, calls core at the boundary
```

`core/` and `unified/` do not exist yet.

## Start here

- [Message translation](message-translation.md): layout B, caching reason, provider response mapping.
- [Chat flow](../chat.md): sequence and policy.
- [Error handling](../error-handling.md): shared error contract and Engine adapter mapping.

## Boundary states

- In-process objects use plain TypeScript types; no zod here.
- Provider and stream failures map through the planned Engine adapter to `ErrorMessage`, which travels in `StreamPart`. See [error-handling.md](../error-handling.md).
- Runtime error adapter: planned (`Engine/errors/from_provider`).
