import { OpenAI } from 'openai';

import type { MessageRequest, ProviderConfig } from '../../schema/message-request';
import type { MessageResponse } from '../../schema/message-response';

let client: null | OpenAI = null

export function openaiInit(config: ProviderConfig): void {
  client = new OpenAI({apiKey: config.apiKey, baseURL: String(config.baseUrl)})
}

export function openaiRequest(content: MessageRequest): MessageResponse {
  if (client !== null) {
    let openaiMessages: [{role: string, content: string}] | [] = []
    for (message in content.messages) {
      openaiMessages.push()
    }

    client.responses.create({
      input: openaiMessages
    })
  }
}
