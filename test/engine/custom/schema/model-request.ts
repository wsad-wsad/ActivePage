import type { MessageRequest } from "../../schema/message-request"

enum ApiType {
  openai = "openai",
}

export interface CustomRequest extends Request {
  apiType: ApiType,
}
