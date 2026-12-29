import { useState } from 'react';
import { HiSparkles } from 'react-icons/hi';
import { chatbotProfile } from '../../data/chatbotProfile';
import { getChatbotReply } from '../../services/geminiChatbot';
import { ChatbotMessage } from '../../types/chatbot';
import ChatbotWindow from './ChatbotWindow';
import { AssistantButton } from './style';

function message(
  role: ChatbotMessage['role'],
  content: string,
  action?: ChatbotMessage['action']
): ChatbotMessage {
  return {
    role,
    content,
    action,
    id: role + Date.now(),
    createdAt: new Date().toISOString()
  };
}

export default function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatbotMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  async function send(question: string) {
    const text = question.trim();
    if (!text || loading) return;
    setMessages([...messages, message('user', text)]);
    setInput('');
    setLoading(true);
    try {
      const reply = await getChatbotReply(text, messages, chatbotProfile);
      setMessages((current) => [...current, message('assistant', reply.text, reply.action)]);
    } catch {
      setMessages((current) => [
        ...current,
        message(
          'assistant',
          'I couldn’t reach the AI service. You can still ask about projects, skills, or experience, or request a résumé.'
        )
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <AssistantButton
        type="button"
        aria-label="Open portfolio chatbot"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        <HiSparkles size={21} /> Ask AI
      </AssistantButton>
      {open && (
        <ChatbotWindow
          messages={messages}
          loading={loading}
          input={input}
          onChange={setInput}
          onSend={send}
          onReset={() => {
            setMessages([]);
            setInput('');
          }}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}
