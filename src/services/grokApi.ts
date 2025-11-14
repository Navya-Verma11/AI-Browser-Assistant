import { GrokAPIResponse } from '../types';

const GROK_API_ENDPOINT = 'https://api.x.ai/v1/chat/completions';

export class GrokAPIService {
  private apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async chat(messages: Array<{ role: string; content: string }>): Promise<string> {
    if (!this.apiKey || this.apiKey === 'your-grok-api-key-here') {
      throw new Error('Please add your Grok API key in the .env file');
    }

    try {
      const response = await fetch(GROK_API_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          model: 'grok-beta',
          messages: messages,
          temperature: 0.7,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`API Error: ${response.status} - ${errorText}`);
      }

      const data: GrokAPIResponse = await response.json();
      return data.choices[0].message.content;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to communicate with Grok API: ${error.message}`);
      }
      throw new Error('Unknown error occurred while calling Grok API');
    }
  }
}

export const createGrokService = (apiKey: string) => {
  return new GrokAPIService(apiKey);
};
