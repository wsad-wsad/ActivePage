// Chat contract. Plain TS on purpose: these values are built and consumed
// inside the app, so compile-time checks are enough. Zod enters only where
// data crosses in from outside (storage reads, config load) — not here.

import type { TravelError } from "@active-page/shared";

export type Tool = {
  name: string;
  description: string;
  parameters: Record<string, unknown>; // JSON Schema
};

export type ToolCall = {
  id: string;
  name: string;
  arguments: Record<string, unknown>;
};

export type ChatMessage =
  | { id: string; createdAt: number; role: "system"; content: string }
  | { id: string; createdAt: number; role: "custom"; source?: string; content: string }
  | { id: string; createdAt: number; role: "user"; content: string }
  | { id: string; createdAt: number; role: "assistant"; content: string; toolCalls?: ToolCall[] }
  | { id: string; createdAt: number; role: "tool"; toolCallId: string; content: string };

export type ChatRequest = {
  messages: ChatMessage[];
  model?: string;
  stream: true;
  tools?: Tool[];
};

export type ChatChunk = {
  type: "chat";
  delta: string;
};

export type ErrorMessage = { type: "error" } & TravelError;

export type StreamPart = ChatChunk | ErrorMessage;
