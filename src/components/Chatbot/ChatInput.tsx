import { FiArrowUp } from 'react-icons/fi';
import { useLayoutEffect, useRef } from 'react';

interface ChatInputProps {
  loading: boolean;
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
}

export default function ChatInput({ loading, value, onChange, onSubmit }: ChatInputProps) {
  const input = useRef<HTMLTextAreaElement>(null);
  useLayoutEffect(() => {
    const element = input.current;
    if (!element) return;
    element.style.height = 'auto';
    element.style.height = element.scrollHeight + 'px';
  }, [value]);

  return (
    <form
      className="composer"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
    >
      <textarea
        ref={input}
        rows={1}
        aria-label="Type your message"
        placeholder="Ask about Biplab…"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
            e.preventDefault();
            onSubmit();
          }
        }}
      />
      <button type="submit" aria-label="Send message" disabled={loading || !value.trim()}>
        <FiArrowUp />
      </button>
    </form>
  );
}
