// The app's error language: one catalog, every user-facing error sentence.
// Adding a code adds its message and its type in a single edit.

export const error_messages = {
  out_of_credit: (provider?: string) =>
    `Out of credit — top up your ${provider ?? "provider"} account`,
  network: () => "Internet unavailable — check your connection",
  rate_limit: () => "Too many requests — try again in a minute",
  invalid_config: (detail?: string) =>
    `Config has an error${detail ? `:\n${detail}` : ""}`,
  storage: (detail?: string) => `Could not save data${detail ? `: ${detail}` : ""}`,
  internal: () => "Something went wrong — copy the details to report it",
} as const;

export type ErrorCode = keyof typeof error_messages;
