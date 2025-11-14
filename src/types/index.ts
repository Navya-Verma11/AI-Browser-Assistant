export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  command?: string;
}

export interface ConversationHistory {
  messages: Message[];
}

export type CommandType = 'summarize' | 'email' | 'general';

export interface CommandResult {
  success: boolean;
  content: string;
  error?: string;
}

export interface GrokAPIResponse {
  choices: Array<{
    message: {
      content: string;
    };
  }>;
}
