// Compile-time negatives: each @ts-expect-error below must fail to compile,
// otherwise `tsc --noEmit` reports TS2578 (unused directive) and fails.
import { makeError, type ErrorCode } from "./errors";

// @ts-expect-error — codes outside the shared catalog are rejected
const unknown_code_error = makeError("made_up_code");

// @ts-expect-error — ErrorCode is keyof typeof error_messages only
const unknown_error_code: ErrorCode = "made_up_code";
