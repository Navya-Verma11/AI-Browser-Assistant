import { Sparkles } from 'lucide-react';

interface ExampleCommandsProps {
  onSelectCommand: (command: string) => void;
}

const examples = [
  {
    title: 'Summarize Page',
    command: 'Summarize this page',
    description: 'Get a concise summary of the current page content',
  },
  {
    title: 'Generate Email',
    command: 'Generate email from this content: I need to inform the team about the Q4 project launch',
    description: 'Create a professional email draft',
  },
  {
    title: 'Explain Concept',
    command: 'Explain how browser extensions work',
    description: 'Get clear explanations on any topic',
  },
];

export const ExampleCommands = ({ onSelectCommand }: ExampleCommandsProps) => {
  return (
    <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 mb-4">
      <div className="flex items-center gap-2 mb-3">
        <Sparkles size={18} className="text-blue-600" />
        <h3 className="font-semibold text-gray-800">Try these commands:</h3>
      </div>
      <div className="grid gap-2">
        {examples.map((example, index) => (
          <button
            key={index}
            onClick={() => onSelectCommand(example.command)}
            className="text-left p-3 bg-white rounded border border-gray-200 hover:border-blue-300 hover:shadow-sm transition-all"
          >
            <div className="font-medium text-sm text-gray-800 mb-1">
              {example.title}
            </div>
            <div className="text-xs text-gray-600">{example.description}</div>
          </button>
        ))}
      </div>
    </div>
  );
};
