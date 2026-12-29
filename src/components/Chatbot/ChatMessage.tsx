import { HiSparkles } from 'react-icons/hi';
import { ChatbotMessage } from '../../types/chatbot';
import { chatbotProfile } from '../../data/chatbotProfile';
import ChatLink from './ChatLink';
import { parseReply } from './replyLinks';

const clock = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' });

function Reply({ text, actionHref }: { text: string; actionHref?: string }) {
  return (
    <>
      {parseReply(text, actionHref).map(({ bullet, parts }, index) => (
        <p key={index} className={bullet ? 'bullet' : undefined}>
          {parts.map((part) =>
            typeof part === 'string' ? (
              part
                .split(/\*\*(.+?)\*\*/g)
                .map((value, i) => (i % 2 ? <strong key={i}>{value}</strong> : value))
            ) : (
              <ChatLink key={part.href} {...part} />
            )
          )}
        </p>
      ))}
    </>
  );
}

export default function ChatMessage({
  message,
  onClose
}: {
  message: ChatbotMessage;
  onClose: () => void;
}) {
  const assistant = message.role === 'assistant';
  const actionHref = message.action
    ? new URL(
        message.action === 'resume' ? chatbotProfile.cvDownloadPath : '#contact',
        document.baseURI
      ).href
    : undefined;
  return (
    <article
      className={'chat-message ' + message.role}
      aria-label={assistant ? 'Biplab’s AI' : 'You'}
    >
      {assistant && <HiSparkles className="reply-icon" aria-hidden="true" />}
      <div>
        <div className="bubble">
          {assistant ? <Reply text={message.content} actionHref={actionHref} /> : message.content}
          {assistant && actionHref && (
            <ChatLink
              href={actionHref}
              label={message.action === 'resume' ? 'Download CV' : 'Open contact form'}
              download={message.action === 'resume'}
              onClick={message.action === 'contact' ? onClose : undefined}
            />
          )}
        </div>
        <time dateTime={message.createdAt}>{clock.format(new Date(message.createdAt))}</time>
      </div>
    </article>
  );
}
