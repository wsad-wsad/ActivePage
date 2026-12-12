import { describe, it, expect } from "bun:test";
import { makeError } from "./make-error";
import { error_messages, type ErrorCode } from "./messages";

// Code-set snapshot: adding a code to the catalog must edit this list too.
const expected_codes: ErrorCode[] = [
  "out_of_credit",
  "network",
  "rate_limit",
  "invalid_config",
  "storage",
  "internal",
];

describe("error_messages", () => {
  it("returns a non-empty string for every entry", () => {
    for (const format of Object.values(error_messages)) {
      expect(format().length).toBeGreaterThan(0);
    }
  });

  it("matches the fixed code set", () => {
    expect(Object.keys(error_messages)).toEqual(expected_codes);
  });
});

describe("makeError", () => {
  it("sets report only when passed, omits it otherwise", () => {
    const with_report = makeError("storage", "disk full", "stack trace");
    expect(with_report.report).toBe("stack trace");

    const without_report = makeError("rate_limit");
    expect("report" in without_report).toBe(false);
  });
});
