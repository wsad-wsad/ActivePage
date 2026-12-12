import { load } from "./load";
import type { LoadResult } from "./load";
import type { Config } from "./schema";

// Singleton: set once at startup, get anywhere. Shallow-frozen on set;
// getConfig throwing when unset is a programming error, not a data error.
let stored_config: Config | undefined;

export function setConfig(raw: string): LoadResult {
  const result = load(raw);
  // Success path only: a failed reload must never wipe a working config.
  if (result.ok) stored_config = result.config;
  return result;
}

export function getConfig(): Config {
  if (stored_config === undefined) {
    throw new Error("getConfig() called before setConfig()");
  }
  return stored_config;
}

export * from "./backup";
export * from "./load";
export * from "./schema";
