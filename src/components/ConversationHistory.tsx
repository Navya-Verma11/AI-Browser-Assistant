import { Message } from '../types';
import { MessageBubble } from './MessageBubble';
import { useEffect, useRef } from 'react';

interface ConversationHistoryProps {
  messages: Message[];
}

export const ConversationHistory = ({ messages }: ConversationHistoryProps) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (messages.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-gray-400">
        <div className="text-center">
          <p className="text-lg font-medium mb-2">No conversation yet</p>
          <p className="text-sm">Start by typing a command below</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2 p-4">
      {messages.map((message) => (
        <MessageBubble key={message.id} message={message} />
      ))}
      <div ref={messagesEndRef} />
    </div>
  );
};
