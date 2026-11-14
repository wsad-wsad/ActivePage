 import OpenAI from "openai";

import type { CustomRequest } from "./schema/model-request";
import type { Response } from "../schema/message-response";

// ToDo change from per model new client to stratup client
export function ModelRequest(Request: CustomRequest): Response {
  const client = new OpenAI({apiKey: Request.apiKey})
}
