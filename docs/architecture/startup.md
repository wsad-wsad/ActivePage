# Config startup

Status: shared/config is implemented. Interface bootstrap and backup store I/O are planned; the code has no orchestrator that wires `resolveWithBackup` and `setConfig` together.

```mermaid
sequenceDiagram
    participant App as Interface bootstrap (planned)
    participant Cfg as shared/config (existing)
    participant Bk as backup store (planned)

    App->>App: read primary_raw from app config source
    App->>Bk: read backup_raw
    Bk-->>App: backup_raw or null
    App->>Cfg: resolveWithBackup(primary_raw, backup_raw)
    Cfg->>Cfg: load(primary_raw): JSON.parse, zod validate, deep-freeze
    alt primary valid
        Cfg-->>App: source primary, config
    else primary invalid
        Cfg->>Cfg: load(backup_raw) when provided
        alt backup valid
            Cfg-->>App: source backup, config, primary issues
        else both invalid
            Cfg-->>App: source none, labelled primary and backup issues
        end
    end
    alt source primary or backup
        App->>Cfg: setConfig(chosen_raw)
        Cfg->>Cfg: load(chosen_raw), store on success
        Cfg-->>App: LoadResult
        App->>Cfg: getConfig()
        Cfg-->>App: frozen Config
        opt source backup
            Note over App: banner "config has an error" with copyable primary issues
        end
        opt source primary
            App->>Bk: write backup (planned app-side)
        end
    else source none
        App->>App: blocking screen with labelled issues, fix hint, copy
    end
```

## Rules

- Fail fast, no half-boot. Config is external data, validated before anything runs.
- `load` handles JSON.parse, zod validation, and deep-freeze. Validation failures are data, never thrown.
- Shared decides policy; the app owns I/O. `resolveWithBackup` picks the source; writing the backup is app-side and planned.
- Backup is written only when the primary validates. A broken save never poisons the backup; a fixed primary wins next load and refreshes it.
- Primary invalid, backup valid: boot from backup with a "config has an error" banner and copyable primary issues.
- Both invalid: blocking screen with labelled primary and backup issues, fix hint, and copy action.
- `setConfig` stores only on success, so a failed reload keeps the previous config. `getConfig` throws before `setConfig`; that is a programming error.
- Keys live in a separate secure place per app type. Research is pending; `load` receives raw values as arguments.

## Contract

Exact shapes and behavior: [shared/config.md](shared/config.md). Error return-value carrier: [error-handling.md](error-handling.md).
