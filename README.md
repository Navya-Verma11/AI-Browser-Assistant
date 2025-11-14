# Browser Assistant

A powerful AI-powered browser assistant that handles natural language commands using the Grok API. This application provides an intuitive interface for interacting with AI to summarize content, generate emails, and handle general queries.

## Features

- **Natural Language Processing**: Type commands in plain English
- **Command Detection**: Automatically detects and processes different command types
- **Conversation History**: Maintains context across multiple interactions
- **Copy to Clipboard**: Easily copy AI responses with one click
- **Loading States**: Visual feedback during AI processing
- **Error Handling**: Graceful error messages and recovery
- **Responsive Design**: Works seamlessly on all screen sizes
- **Modular Architecture**: Easy to extend with new commands

## Supported Commands

The assistant can handle various types of commands:

### 1. Summarize Page Content
```
Summarize this page
```
Extracts and summarizes the current page content into a concise overview.

### 2. Generate Email
```
Generate email from this content: I need to inform the team about the Q4 project launch
```
Creates a professional email draft based on your input, complete with subject line, greeting, body, and closing.

### 3. General Queries
```
Explain how browser extensions work
What are the best practices for React development?
Help me understand async/await in JavaScript
```
Ask any question and get detailed, helpful responses.

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Grok API Key

You need a Grok API key to use this application:

1. Sign up for an API key at [x.ai](https://x.ai/)
2. Open the `.env` file in the project root
3. Replace `your-grok-api-key-here` with your actual API key:

```env
VITE_GROK_API_KEY=xai-your-actual-key-here
```

**Important**: Never commit your actual API key to version control. The `.env` file is gitignored by default.

### 3. Run the Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### 4. Build for Production

```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── CommandInput.tsx       # Input field and submit button
│   ├── ConversationHistory.tsx # Display chat history
│   ├── ExampleCommands.tsx    # Quick start example commands
│   └── MessageBubble.tsx      # Individual message component
├── services/
│   ├── grokApi.ts            # Grok API integration
│   └── commandProcessor.ts   # Command detection and processing
├── types/
│   └── index.ts             # TypeScript type definitions
├── App.tsx                  # Main application component
└── main.tsx                 # Application entry point
```

## Adding New Commands

The application is designed to be easily extensible. To add a new command type:

1. **Add the command type** in `src/types/index.ts`:
```typescript
export type CommandType = 'summarize' | 'email' | 'general' | 'yourNewCommand';
```

2. **Update command detection** in `src/services/commandProcessor.ts`:
```typescript
detectCommandType(input: string): CommandType {
  const lowerInput = input.toLowerCase();

  if (lowerInput.includes('your trigger word')) {
    return 'yourNewCommand';
  }
  // ... existing code
}
```

3. **Add processing logic** in the `processCommand` method:
```typescript
case 'yourNewCommand':
  systemPrompt = 'Your custom system prompt for this command type';
  break;
```

## Example Test Commands

Try these commands to see the assistant in action:

1. **Summarize**: "Summarize this page"
2. **Email**: "Generate email from this content: Schedule a team meeting for next Monday at 2 PM to discuss the new feature launch"
3. **Explanation**: "Explain what React hooks are and give examples"
4. **Code Help**: "How do I handle errors in async functions?"
5. **General**: "What are the best practices for API design?"

## Technology Stack

- **React 18**: Modern UI framework
- **TypeScript**: Type-safe development
- **Vite**: Fast build tool and dev server
- **Tailwind CSS**: Utility-first styling
- **Lucide React**: Beautiful icon library
- **Grok API**: AI-powered responses

## Error Handling

The application handles various error scenarios:

- **Missing API Key**: Clear message prompting you to add the key
- **API Errors**: Network issues or API failures are caught and displayed
- **Invalid Responses**: Graceful handling of unexpected API responses
- **User Errors**: Validation and helpful feedback

## Development

### Type Checking
```bash
npm run typecheck
```

### Linting
```bash
npm run lint
```

### Preview Production Build
```bash
npm run preview
```

## API Integration

The Grok API integration is located in `src/services/grokApi.ts`. Key points:

- **Endpoint**: `https://api.x.ai/v1/chat/completions`
- **Model**: `grok-beta`
- **Authentication**: Bearer token in Authorization header
- **Format**: OpenAI-compatible chat completions API

## Security Notes

- Never expose your API key in client-side code
- The current implementation uses environment variables that are bundled at build time
- For production use, consider implementing a backend proxy to keep API keys secure
- Rate limiting and usage monitoring should be implemented server-side

## Browser Compatibility

This application works in all modern browsers that support:
- ES2020 features
- Fetch API
- Clipboard API
- CSS Grid and Flexbox

## Troubleshooting

### "Please add your Grok API key" error
- Check that your `.env` file contains the correct API key
- Restart the dev server after adding the key
- Ensure the key starts with `xai-`

### API request fails
- Verify your API key is valid and active
- Check your internet connection
- Ensure you have API credits available

### Build errors
- Run `npm install` to ensure all dependencies are installed
- Check for TypeScript errors with `npm run typecheck`
- Clear node_modules and reinstall if needed

## License

MIT

## Contributing

Contributions are welcome! The modular architecture makes it easy to add new features:

- Add new command types
- Improve command detection
- Enhance the UI
- Add more example commands
- Improve error handling

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review the example commands
3. Ensure your API key is configured correctly
