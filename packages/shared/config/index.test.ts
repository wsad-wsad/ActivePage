import { describe, it, expect } from "bun:test";
import { getConfig, setConfig } from "./index";
import type { Config } from "./schema";

const first_raw = JSON.stringify({
  defaultModel: "first-model",
  providers: [],
  storage: { kind: "indexeddb" },
});

const second_raw = JSON.stringify({
  defaultModel: "second-model",
  providers: [{ name: "openai", baseURL: "https://api.openai.com/v1", models: ["gpt-5"] }],
  storage: { kind: "indexeddb" },
});

// Written by the reload test, read by the failed-reload test: same reference.
let config_before_failure: Config | undefined;

// Order matters: the singleton is module state, so the "before setConfig"
// case must run first and every setConfig stays inside its own `it`.
describe("setConfig / getConfig", () => {
  it("throws when getConfig runs before setConfig", () => {
    expect(() => getConfig()).toThrow("getConfig() called before setConfig()");
  });

  it("stores a valid config", () => {
    const result = setConfig(first_raw);
    if (!result.ok) throw new Error(`expected ok, got: ${result.issues.join("; ")}`);
    expect(getConfig()).toBe(result.config);
  });

  it("replaces the stored config on a valid reload and keeps it frozen", () => {
    const result = setConfig(second_raw);
    if (!result.ok) throw new Error(`expected ok, got: ${result.issues.join("; ")}`);
    config_before_failure = result.config;
    expect(getConfig()).toBe(result.config);
    expect(getConfig().defaultModel).toBe("second-model");
    expect(Object.isFrozen(getConfig())).toBe(true);
  });

  it("keeps the previous config when a reload fails", () => {
    const result = setConfig("{ not json");
    expect(result.ok).toBe(false);
    expect(getConfig()).toBe(config_before_failure);
  });
});
