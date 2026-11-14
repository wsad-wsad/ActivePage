export enum Role {
  system = "system",
  user = "user",
  assistant = "assistant",
  tool = "tool",
  skill = "skill",
}

type BaseMessage = {
  text: string,
  Role: Role,
}

export type Message =
  BaseMessage
  // | (BaseMessage & { type: messageRole.system | messageRole.user | messageRole.assistant | messageRole.reasoning | messageRole.tool_output | messageRole.skill })
  // | (BaseMessage & { type: messageRole.tool; Scheme: any })

export interface MessageRequest {
  messages: [Message],

  model: string,
  maxTokens: number,
  temperature: number,
}

export interface ProviderConfig {
  baseUrl: URL
  apiKey: string
}
