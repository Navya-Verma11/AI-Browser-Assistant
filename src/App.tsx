import { useState, useEffect, useRef } from 'react';
import { Message } from './types';
import { ConversationHistory } from './components/ConversationHistory';
import { CommandInput } from './components/CommandInput';
import { ExampleCommands } from './components/ExampleCommands';
import { createGrokService } from './services/grokApi';
import { CommandProcessor } from './services/commandProcessor';
import { Bot, Trash2, AlertCircle } from 'lucide-react';

function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const commandProcessorRef = useRef<CommandProcessor | null>(null);

  useEffect(() => {
    const apiKey = import.meta.env.VITE_GROK_API_KEY || 'your-grok-api-key-here';
    const grokService = createGrokService(apiKey);
    commandProcessorRef.current = new CommandProcessor(grokService);
  }, []);

  const handleCommand = async (command: string) => {
    setError(null);
    setIsLoading(true);

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: command,
      timestamp: new Date(),
      command: commandProcessorRef.current?.detectCommandType(command),
    };

    setMessages((prev) => [...prev, userMessage]);

    try {
      const result = await commandProcessorRef.current?.processCommand(command);

      if (result?.success) {
        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: result.content,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, assistantMessage]);
      } else {
        setError(result?.error || 'An unknown error occurred');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to process command');
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearHistory = () => {
    setMessages([]);
    commandProcessorRef.current?.clearHistory();
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col">
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-600 rounded-lg">
              <Bot size={24} className="text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">Browser Assistant</h1>
              <p className="text-sm text-gray-500">AI-powered command interface</p>
            </div>
          </div>
          {messages.length > 0 && (
            <button
              onClick={handleClearHistory}
              className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              <Trash2 size={16} />
              Clear History
            </button>
          )}
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6 flex flex-col">
        {error && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
            <AlertCircle size={20} className="text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <div className="font-medium text-red-900">Error</div>
              <div className="text-sm text-red-700">{error}</div>
            </div>
          </div>
        )}

        <div className="flex-1 bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden flex flex-col mb-4">
          <div className="flex-1 overflow-y-auto">
            <ConversationHistory messages={messages} />
          </div>
        </div>

        {messages.length === 0 && (
          <ExampleCommands onSelectCommand={handleCommand} />
        )}

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <CommandInput onSubmit={handleCommand} isLoading={isLoading} />
        </div>
      </main>

      <footer className="bg-white border-t border-gray-200 py-3">
        <div className="max-w-6xl mx-auto px-4 text-center text-sm text-gray-500">
          Powered by Grok AI • Type commands in natural language
        </div>
      </footer>
    </div>
  );
}

export default App;
