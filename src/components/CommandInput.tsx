import { useState } from 'react';
import { Send, Loader2 } from 'lucide-react';

interface CommandInputProps {
  onSubmit: (command: string) => void;
  isLoading: boolean;
}

export const CommandInput = ({ onSubmit, isLoading }: CommandInputProps) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSubmit(input.trim());
      setInput('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type a command... (e.g., 'Summarize this page' or 'Generate email about...')"
        disabled={isLoading}
        className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
      />
      <button
        type="submit"
        disabled={!input.trim() || isLoading}
        className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center gap-2"
      >
        {isLoading ? (
          <>
            <Loader2 size={20} className="animate-spin" />
            Processing
          </>
        ) : (
          <>
            <Send size={20} />
            Send
          </>
        )}
      </button>
    </form>
  );
};
