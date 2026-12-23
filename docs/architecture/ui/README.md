# UI

Status: planned. [packages/UI/index.ts](../../../packages/UI/index.ts) is an empty entry today. UI is the top layer and presentation only: rendering, DOM, and input collection.

## Start here

- [Chat flow](../chat.md): how the UI consumes `StreamPart`.
- [Reading loop](../reading-loop.md): planned reading and recall loop.
- [Error handling](../error-handling.md): how errors are printed and how reports are offered.
- [Architecture layers](../README.md): import direction.

## Import rule

UI may import only Interface and shared, never Agent or Engine directly. Enforced by [tests/import-direction.test.ts](../../../tests/import-direction.test.ts).

## Planned scope

- Reading view, popup and quiz rendering, input collection.
- Data and actions come from Interface; user input goes back to Interface.
- Renderer rules: print `message`, offer `report` as a copyable block, never interpret error types. See [error-handling.md](../error-handling.md).

## Direct children

None yet. Planned UI detail lives in this file until it deserves its own topic.
