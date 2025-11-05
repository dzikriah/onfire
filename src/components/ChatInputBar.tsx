// This is a placeholder component. We can build it out in the next steps.
import { useState } from 'react';
import { Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface ChatInputBarProps {
    onSendMessage: (content: string) => void;
    disabled: boolean;
    currentRole: string;
}

export default function ChatInputBar({ onSendMessage, disabled, currentRole }: ChatInputBarProps) {
    const [input, setInput] = useState('');

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        onSendMessage(input);
        setInput('');
    }

    return (
        <div className="border-t bg-card p-4">
            <form
              onSubmit={handleSubmit}
              className="relative mx-auto max-w-4xl"
            >
              <Input
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Ask about workplace culture, etiquette, or communication..."
                className="pr-12"
                disabled={disabled}
              />
              <Button
                type="submit"
                size="icon"
                className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8"
                disabled={disabled || !input.trim()}
              >
                <Send className="h-4 w-4" />
                <span className="sr-only">Send</span>
              </Button>
            </form>
          </div>
    );
}
