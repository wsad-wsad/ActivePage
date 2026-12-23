# shared

Status: leaf layer with implemented contracts in [packages/shared](../../../packages/shared/). Imported by all four app layers; imports nothing from UI, Interface, Agent, or Engine.

Role: shared contracts and policies that every layer uses: error language, config schema and validation.

## Boundary rule

- zod only at external boundaries: config load today; storage reads and user input planned.
- In-process objects use plain TypeScript types, for example [packages/Engine/schema/chat.ts](../../../packages/Engine/schema/chat.ts).
- Boundary parsing returns a result object; failures are data, never thrown. Exact `LoadResult` shape: [config.md](config.md).

## Start here

- [Config](config.md): schema, load, backup resolution, singleton.
- [Error handling](../error-handling.md): shared error catalog, envelope, adapters, carriers.

## Direct children

- [Config](config.md)
