import { describe, it, expect } from "bun:test";
import { load } from "./load";

const valid_raw = JSON.stringify({
  defaultModel: "gpt-5",
  providers: [
    { name: "openai", baseURL: "https://api.openai.com/v1", models: ["gpt-5"] },
  ],
  storage: { kind: "indexeddb" },
});

describe("load", () => {
  it("returns ok with a deep-frozen config for valid input", () => {
    const result = load(valid_raw);
    if (!result.ok) throw new Error(`expected ok, got: ${result.issues.join("; ")}`);
    expect(Object.isFrozen(result.config)).toBe(true);
    expect(Object.isFrozen(result.config.providers)).toBe(true);
    expect(Object.isFrozen(result.config.providers[0])).toBe(true);
    expect(Object.isFrozen(result.config.storage)).toBe(true);
  });

  it("reports malformed JSON as a single config: issue", () => {
    const result = load("{ not json");
    if (result.ok) throw new Error("expected failure");
    expect(result.issues.length).toBe(1);
    expect(result.issues.join("\n")).toContain("config:");
  });

  it("reports schema violations with the exact path", () => {
    const raw = JSON.stringify({
      defaultModel: "gpt-5",
      providers: [{ name: "openai", baseURL: "not-a-url", models: ["gpt-5"] }],
      storage: { kind: "indexeddb" },
    });
    const result = load(raw);
    if (result.ok) throw new Error("expected failure");
    expect(result.issues).toEqual(["providers.0.baseURL: Invalid URL"]);
  });

  it("rejects unknown keys (strictObject)", () => {
    const raw = JSON.stringify({
      defaultModel: "gpt-5",
      providers: [],
      storage: { kind: "indexeddb" },
      providerz: true,
    });
    const result = load(raw);
    if (result.ok) throw new Error("expected failure");
    expect(result.issues.length).toBe(1);
    expect(result.issues.join("\n")).toContain("providerz");
  });

  it("reports missing required fields", () => {
    const raw = JSON.stringify({
      providers: [],
      storage: { kind: "indexeddb" },
    });
    const result = load(raw);
    if (result.ok) throw new Error("expected failure");
    expect(result.issues.join("\n")).toContain("defaultModel");
  });
});
