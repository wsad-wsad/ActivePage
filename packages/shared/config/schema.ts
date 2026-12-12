// Config v1 — the zod schema is the single source of truth: Config is inferred
// from it, so validation and type can never drift. External data only; keys
// live in a separate secure place and are deliberately absent.

import { z } from "zod";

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
