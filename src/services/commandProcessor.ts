import { CommandType, CommandResult } from '../types';
import { GrokAPIService } from './grokApi';

export class CommandProcessor {
  private grokService: GrokAPIService;
  private conversationHistory: Array<{ role: string; content: string }> = [];

  constructor(grokService: GrokAPIService) {
    this.grokService = grokService;
  }

  detectCommandType(input: string): CommandType {
    const lowerInput = input.toLowerCase();

    if (lowerInput.includes('summarize') && lowerInput.includes('page')) {
      return 'summarize';
    }

    if (lowerInput.includes('email') || lowerInput.includes('draft')) {
      return 'email';
    }

    return 'general';
  }

  async processCommand(userInput: string): Promise<CommandResult> {
    try {
      const commandType = this.detectCommandType(userInput);
      let systemPrompt = '';
      let processedInput = userInput;

      switch (commandType) {
        case 'summarize':
          systemPrompt = 'You are a helpful assistant that summarizes web page content. Create a concise, well-structured summary of the content provided.';
          processedInput = this.extractPageContent();
          break;

        case 'email':
          systemPrompt = 'You are a professional email writer. Create a well-formatted email based on the user\'s request. Include a subject line, greeting, body, and closing.';
          break;

        case 'general':
          systemPrompt = 'You are a helpful browser assistant. Assist the user with their request in a clear and concise manner.';
          break;
      }

      const messages = [
        { role: 'system', content: systemPrompt },
        ...this.conversationHistory,
        { role: 'user', content: processedInput },
      ];

      const response = await this.grokService.chat(messages);

      this.conversationHistory.push(
        { role: 'user', content: processedInput },
        { role: 'assistant', content: response }
      );

      if (this.conversationHistory.length > 10) {
        this.conversationHistory = this.conversationHistory.slice(-10);
      }

      return {
        success: true,
        content: response,
      };
    } catch (error) {
      return {
        success: false,
        content: '',
        error: error instanceof Error ? error.message : 'Unknown error occurred',
      };
    }
  }

  private extractPageContent(): string {
    const pageText = document.body.innerText;
    const preview = pageText.slice(0, 3000);
    return `Please summarize the following page content:\n\n${preview}${pageText.length > 3000 ? '...' : ''}`;
  }

  clearHistory(): void {
    this.conversationHistory = [];
  }

  getHistory(): Array<{ role: string; content: string }> {
    return [...this.conversationHistory];
  }
}
