import { useEffect, useState } from 'react';
import { FiArrowUpRight, FiCheck, FiCopy, FiDownload } from 'react-icons/fi';
import type { ReplyLink } from './replyLinks';

type Props = ReplyLink & { download?: boolean; onClick?: () => void };

export default function ChatLink({ href, label, download, onClick }: Props) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'manual'>('idle');
  const external = !download && !onClick;
  const copied = status === 'copied';

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setStatus('idle'), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(href);
      setStatus('copied');
    } catch {
      setStatus('manual');
    }
  }

  return (
    <span className="chat-link">
      <a
        className="chat-action"
        href={href}
        download={download ? 'Biplab-Mandal-CV.pdf' : undefined}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        onClick={onClick}
      >
        {download && <FiDownload aria-hidden="true" />}
        <span>{label}</span>
        {!download && <FiArrowUpRight aria-hidden="true" />}
      </a>
      <button
        type="button"
        onClick={copy}
        className="copy-link"
        aria-label={copied ? 'Link copied' : 'Copy link for ' + label}
        title={copied ? 'Link copied' : 'Copy link'}
      >
        {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
        <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
      </button>
      {status === 'manual' && (
        <label className="manual-copy">
          Select and copy the link
          <input readOnly autoFocus value={href} onFocus={(event) => event.target.select()} />
        </label>
      )}
    </span>
  );
}
