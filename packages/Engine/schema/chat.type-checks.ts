// Compile-time negatives for the chat contract (see chat.ts). Every
// ts-expect-error directive below must fail to compile, or tsc --noEmit
// reports TS2578 (unused directive) and the check is void.
import type { ChatMessage } from "./chat";

// @ts-expect-error — "bot" is not one of the roles
const bot_message: ChatMessage = { id: "m1", createdAt: 0, role: "bot", content: "hi" };

// @ts-expect-error — tool messages must carry toolCallId
const tool_message: ChatMessage = { id: "m2", createdAt: 0, role: "tool", content: "done" };
