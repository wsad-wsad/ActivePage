import type { ErrorCode } from "./messages";

// Inert data: fully formed before it travels. `report` carries the technical
// payload for copy; `cause` stays at the origin (log/debug only).
export type TravelError = {
  code: ErrorCode;
  message: string;
  report?: string;
};
