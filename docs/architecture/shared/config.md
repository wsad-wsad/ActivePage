# Config

Status: implemented in [packages/shared/config](../../../packages/shared/config/). Shared owns the schema, validation, freeze, and backup policy. The app owns I/O.

## Schema

The zod schema is the single source of truth. `Config` is inferred from it, so validation and type cannot drift. External data only; keys live in a separate secure place and are absent here.

```ts
export const config_schema = z.strictObject({
  defaultModel: z.string(),
  providers: z.array(
    z.strictObject({
      name: z.string(),
      baseURL: z.url(),
      models: z.array(z.string()),
    }),
  ),
  storage: z.discriminatedUnion("kind", [
    z.strictObject({ kind: z.literal("indexeddb") }),
  ]),
});

export type Config = z.infer<typeof config_schema>;
```

Strict objects reject unknown keys at startup.

## Public API

```ts
export type LoadResult =
  | { ok: true; config: Config }
  | { ok: false; issues: string[] };

export function load(raw: string): LoadResult;

export type BackupResolution =
  | { source: "primary"; config: Config }
  | { source: "backup"; config: Config; issues: string[] }
  | { source: "none"; issues: string[] };

export function resolveWithBackup(
  primary_raw: string,
  backup_raw: string | null,
): BackupResolution;

export function setConfig(raw: string): LoadResult;

export function getConfig(): Config;
```

## Behavior

`load(raw)` runs `JSON.parse`, then `config_schema.safeParse`, then recursively freezes the parsed config. Validation failures are data, never thrown. Malformed JSON yields `config: <message>`. A zod issue yields `<path>: <message>`, or `config: <message>` when the path is empty.

`resolveWithBackup(primary_raw, backup_raw)` decides the winning source:

| primary | backup | result |
|-|-|-|
| valid | any | `source: "primary"` |
| invalid | valid | `source: "backup"` with unlabelled primary issues for the banner |
| invalid | invalid or `null` | `source: "none"` with primary and backup issues labelled |

When no backup is provided, its issue is `backup: not provided`.

`setConfig(raw)` calls `load`. It updates the singleton only on success, so a failed reload keeps the previous config. `getConfig()` throws `Error("getConfig() called before setConfig()")` when unset; that is a programming error, not a data error.

Writing the backup store is app-side and planned. Shared only resolves which source wins; see [startup.md](../startup.md). Boundary validation rules are in [shared/README.md](README.md).
