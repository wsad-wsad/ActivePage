import type { TravelError } from "./envelope";
import { error_messages, type ErrorCode } from "./messages";

export function makeError(
  code: ErrorCode,
  detail?: string,
  report?: string,
): TravelError {
  const err: TravelError = { code, message: error_messages[code](detail) };
  if (report !== undefined) err.report = report;
  return err;
}
