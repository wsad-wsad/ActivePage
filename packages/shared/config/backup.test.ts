import { describe, it, expect } from "bun:test";
import { resolveWithBackup } from "./backup";

const valid_raw = JSON.stringify({
  defaultModel: "gpt-5",
  providers: [
    { name: "openai", baseURL: "https://api.openai.com/v1", models: ["gpt-5"] },
  ],
  storage: { kind: "indexeddb" },
});

const invalid_primary_raw = JSON.stringify({
  defaultModel: "gpt-5",
  providers: [{ name: "openai", baseURL: "not-a-url", models: ["gpt-5"] }],
  storage: { kind: "indexeddb" },
});

const invalid_backup_raw = "{ not json";

describe("resolveWithBackup", () => {
  it("prefers a valid primary", () => {
    const resolution = resolveWithBackup(valid_raw, null);
    if (resolution.source !== "primary") {
      throw new Error(`expected primary, got ${resolution.source}`);
    }
    expect(resolution.config.defaultModel).toBe("gpt-5");
  });

  it("falls back to the backup and carries the primary's own issues", () => {
    const resolution = resolveWithBackup(invalid_primary_raw, valid_raw);
    if (resolution.source !== "backup") {
      throw new Error(`expected backup, got ${resolution.source}`);
    }
    expect(resolution.issues).toEqual(["providers.0.baseURL: Invalid URL"]);
    expect(resolution.config.defaultModel).toBe("gpt-5");
  });

  it("reports both sides labelled when both are invalid", () => {
    const resolution = resolveWithBackup(invalid_primary_raw, invalid_backup_raw);
    if (resolution.source !== "none") {
      throw new Error(`expected none, got ${resolution.source}`);
    }
    expect(resolution.issues.length).toBe(2);
    const joined = resolution.issues.join("\n");
    expect(joined).toContain("primary: providers.0.baseURL: Invalid URL");
    expect(joined).toContain("backup: config:");
  });

  it("says the backup was not provided when it is missing", () => {
    const resolution = resolveWithBackup(invalid_primary_raw, null);
    if (resolution.source !== "none") {
      throw new Error(`expected none, got ${resolution.source}`);
    }
    expect(resolution.issues).toContain("backup: not provided");
  });
});
