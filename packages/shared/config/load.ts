import { config_schema } from "./schema";
import type { Config } from "./schema";

// Deep-freeze at creation: config is validated once, then read-only everywhere
// (a shallow freeze would still let nested values be mutated at runtime).
function deepFreeze<T>(value: T): T {
  if (value !== null && typeof value === "object") {
    for (const key of Object.keys(value as object)) {
      deepFreeze((value as Record<string, unknown>)[key]);
    }
    Object.freeze(value);
  }
  return value;
}

// Result-style: validation failures are data (readable issue lines), never
// thrown — config → bootstrap travels as a return value (docs/flow/startup.md).
export type LoadResult =
  | { ok: true; config: Config }
  | { ok: false; issues: string[] };

export function load(raw: string): LoadResult {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch (parse_error) {
    const message =
      parse_error instanceof Error ? parse_error.message : String(parse_error);
    return { ok: false, issues: [`config: ${message}`] };
  }

  const result = config_schema.safeParse(parsed);
  if (result.success) return { ok: true, config: deepFreeze(result.data) };
  return {
    ok: false,
    issues: result.error.issues.map(
      (issue) => `${issue.path.join(".") || "config"}: ${issue.message}`,
    ),
  };
}
