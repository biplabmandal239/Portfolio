import { useEffect, useRef } from 'react';
import { FiArrowUpRight, FiCode, FiDownload, FiEdit, FiX } from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi';
import { ChatbotMessage } from '../../types/chatbot';
import ChatInput from './ChatInput';
import ChatMessage from './ChatMessage';
import { ChatDialog } from './style';

interface Props {
  messages: ChatbotMessage[];
  loading: boolean;
  input: string;
  onChange: (value: string) => void;
  onClose: () => void;
  onReset: () => void;
  onSend: (question: string) => void;
}

const prompts = [
  { Icon: HiSparkles, question: 'How did Biplab integrate AI?' },
  { Icon: FiCode, question: 'What are his core skills?' },
  { Icon: FiDownload, question: 'Download his resume' }
];

export default function ChatbotWindow({
  messages,
  loading,
  input,
  onChange,
  onClose,
  onReset,
  onSend
}: Props) {
  const list = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const windowRef = useRef<HTMLDivElement>(null);

  // Keep the composer above the on-screen keyboard, including browsers that pan the viewport.
  useEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport) return;
    const syncSize = () => {
      windowRef.current?.style.setProperty('--available', viewport.height + 'px');
      windowRef.current?.style.setProperty('--offset', viewport.offsetTop + 'px');
    };
    syncSize();
    viewport.addEventListener('resize', syncSize);
    viewport.addEventListener('scroll', syncSize);
    return () => {
      viewport.removeEventListener('resize', syncSize);
      viewport.removeEventListener('scroll', syncSize);
    };
  }, []);

  useEffect(() => {
    const log = list.current;
    if (!log) return;
    const last = log.lastElementChild;
    // Let short replies settle at the bottom but keep the start of long replies visible.
    log.scrollTop = last
      ? last.getBoundingClientRect().top - log.getBoundingClientRect().top + log.scrollTop - 28
      : 0;
  }, [messages, loading]);

  return (
    <ChatDialog
      open
      ref={windowRef}
      onClose={onClose}
      aria-labelledby="chat-title"
      maxWidth={false}
      transitionDuration={window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 190}
    >
      <div className="chat-top">
        <h2 id="chat-title">
          <HiSparkles /> Biplab’s AI assistant
        </h2>
        {messages.length > 0 && (
          <button
            disabled={loading}
            onClick={() => {
              closeButton.current?.focus();
              onReset();
            }}
            aria-label="New chat"
            title="New chat"
          >
            <FiEdit />
          </button>
        )}
        <button ref={closeButton} onClick={onClose} aria-label="Close chatbot">
          <FiX />
        </button>
      </div>

      {!messages.length ? (
        <div className="welcome">
          <div className="orb" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <h3>
            What would you like
            <br />
            to know?
          </h3>
          <p>Explore Biplab’s AI work, skills, and projects.</p>
          <div className="prompts">
            {prompts.map(({ Icon, question }) => (
              <button
                key={question}
                onClick={() => {
                  closeButton.current?.focus();
                  onSend(question);
                }}
              >
                <Icon />
                {question}
                <FiArrowUpRight />
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="conversation" role="log" aria-label="Conversation" ref={list} tabIndex={0}>
          {messages.map((item) => (
            <ChatMessage key={item.id} message={item} onClose={onClose} />
          ))}
          {loading && (
            <div className="thinking" role="status">
              <HiSparkles /> Thinking
              <i />
              <i />
              <i />
            </div>
          )}
        </div>
      )}
      <ChatInput
        loading={loading}
        value={input}
        onChange={onChange}
        onSubmit={() => onSend(input)}
      />
    </ChatDialog>
  );
}
