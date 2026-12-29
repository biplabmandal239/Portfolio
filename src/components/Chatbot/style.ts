import { Dialog } from '@mui/material';
import styled from 'styled-components';

export const AssistantButton = styled.button.attrs({ className: 'btn primary compact' })`
  &.btn {
    color: white;
    background: var(--fill);
    border-color: transparent;
  }
  &:hover svg {
    animation: spark 0.5s ease-out;
  }
  @keyframes spark {
    50% {
      transform: scale(1.22) rotate(-15deg);
    }
  }
`;

export const ChatDialog = styled(Dialog)`
  &.MuiModal-root {
    --gutter: 22px;
    --available: 100dvh;
    --offset: 0px;
    top: var(--offset);
    height: var(--available);
  }
  .MuiBackdrop-root {
    background: transparent;
  }
  .MuiDialog-container {
    justify-content: flex-end;
    align-items: flex-start;
  }
  .MuiPaper-root {
    --top: clamp(14px, calc(var(--available) - 680px), 88px);
    width: min(430px, calc(100vw - 32px));
    max-width: none;
    height: min(660px, calc(var(--available) - var(--top) - 16px));
    max-height: none;
    margin: var(--top) 16px 0 0;
    color: var(--ink);
    font: inherit;
    border: 1px solid color-mix(in srgb, var(--accent) 27%, transparent);
    border-radius: 26px;
    background: radial-gradient(ellipse at 50% 5%, var(--glow), transparent 55%), var(--panel);
    box-shadow: 0 28px 100px #03071c55;
    overflow: hidden;
    animation: chat-in 0.3s cubic-bezier(0.22, 0.86, 0.22, 1);
  }
  @keyframes chat-in {
    from {
      transform: translateY(12px) scale(0.98);
      opacity: 0;
    }
  }
  .chat-top,
  .chat-top h2,
  .chat-top button,
  .prompts button,
  .chat-action,
  .thinking,
  .composer,
  .composer button {
    display: flex;
    align-items: center;
  }
  .chat-top {
    padding: 13px 14px 13px var(--gutter);
    border-bottom: 1px solid var(--line);
    flex: none;
  }
  .chat-top h2 {
    font-size: 16px;
    flex: 1;
    gap: 9px;
    font-weight: 750;
    letter-spacing: -0.025em;
  }
  .chat-top h2 svg {
    font-size: 22px;
    color: var(--accent);
  }
  .chat-top button {
    border-radius: 12px;
    justify-content: center;
    width: 40px;
    height: 40px;
    font-size: 20px;
    color: var(--muted);
    transition:
      background 0.2s,
      color 0.2s;
  }
  .chat-top button:hover {
    background: var(--raised);
    color: var(--ink);
  }
  .chat-top button:disabled {
    opacity: 0.45;
    cursor: default;
  }

  .welcome,
  .conversation {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    overflow-x: hidden;
    overscroll-behavior: contain;
    scrollbar-color: color-mix(in srgb, var(--muted) 42%, transparent) transparent;
    scrollbar-width: thin;
    padding: var(--gutter);
  }
  .welcome {
    text-align: center;
    display: flex;
    flex-direction: column;
  }
  .welcome h3 {
    font-size: 27px;
    font-weight: 800;
    line-height: 1.16;
    letter-spacing: -0.045em;
    animation: rise 0.4s both;
  }
  .welcome p {
    color: var(--muted);
    font-size: 14px;
    margin: 10px auto 21px;
    max-width: 260px;
  }
  .orb {
    width: 78px;
    aspect-ratio: 1;
    position: relative;
    flex: none;
    margin: auto auto 20px;
    border-radius: 50%;
    background: radial-gradient(
      ellipse at 27% 24%,
      #d1fcff 0%,
      #6fc1ff 17%,
      #6363f8 46%,
      #6235cb 72%,
      #c88dff
    );
    box-shadow:
      inset 1px 2px 8px #defdffb0,
      0 8px 36px #7758ff54;
    animation: levitate 5s ease-in-out infinite;
  }
  .orb::after,
  .orb i {
    position: absolute;
    inset: 0;
    border-radius: 50%;
  }
  .orb::after {
    content: '';
    box-shadow:
      inset -3px -5px 10px #efadff80,
      inset 0 1px 4px #fff9;
  }
  .orb i {
    background: radial-gradient(
      ellipse 70% 63% at 48% 12%,
      transparent 56%,
      #ffffffae 62%,
      #57e4ff57 68%,
      transparent 83%
    );
    animation: spin 7s linear infinite;
  }
  .orb i:nth-child(2) {
    animation: spin 11s linear infinite reverse;
    filter: hue-rotate(90deg);
  }
  .orb i:nth-child(3) {
    animation: spin 14s -8s linear infinite;
    filter: blur(2px);
  }
  @keyframes levitate {
    50% {
      transform: translateY(-5px) scale(1.04);
    }
  }
  .prompts {
    display: grid;
    gap: 9px;
    margin-bottom: auto;
  }
  .prompts button {
    gap: 12px;
    text-align: left;
    font-size: 14px;
    font-weight: 650;
    background: color-mix(in srgb, var(--raised) 70%, var(--panel));
    padding: 14px;
    border-radius: 14px;
    border: 1px solid var(--line);
    animation: rise 0.35s backwards;
    transition:
      border-color 0.2s,
      transform 0.2s;
  }
  .prompts button:nth-child(2) {
    animation-delay: 70ms;
  }
  .prompts button:nth-child(3) {
    animation-delay: 140ms;
  }
  .prompts button:hover {
    border-color: var(--accent);
    transform: translateY(-2px);
  }
  .prompts svg {
    color: var(--accent);
    font-size: 18px;
  }
  .prompts svg:last-child {
    margin-left: auto;
    color: var(--muted);
  }

  .conversation:focus-visible {
    outline-offset: -4px;
  }
  .chat-message {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    font-size: 15px;
    line-height: 1.68;
    overflow-wrap: anywhere;
    animation: chat-in 0.26s both;
  }
  .chat-message + .chat-message,
  .thinking {
    margin-top: 22px;
  }
  .assistant > div {
    flex: 1;
    min-width: 0;
  }
  .reply-icon,
  .thinking svg {
    color: var(--accent);
    font-size: 20px;
    margin-top: 3px;
  }
  .bubble {
    white-space: pre-wrap;
  }
  .bubble p + p {
    margin-top: 10px;
  }
  .bubble .bullet {
    position: relative;
    padding-left: 16px;
  }
  .bullet::before {
    content: '';
    position: absolute;
    top: 0.68em;
    left: 0;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent);
  }
  .assistant:last-child .bullet {
    animation: reveal-line 0.35s ease-out backwards;
  }
  .assistant:last-child .bullet:nth-child(2) {
    animation-delay: 50ms;
  }
  .assistant:last-child .bullet:nth-child(3) {
    animation-delay: 100ms;
  }
  .assistant:last-child .bullet:nth-child(n + 4) {
    animation-delay: 150ms;
  }
  @keyframes reveal-line {
    from {
      opacity: 0;
      transform: translateY(5px);
    }
  }
  .user {
    justify-content: flex-end;
  }
  .user > div {
    max-width: 88%;
  }
  .user .bubble {
    border-radius: 18px 18px 5px 18px;
    color: white;
    background: var(--fill);
    padding: 10px 15px;
  }
  time {
    display: block;
    font-size: 11px;
    margin-top: 5px;
    color: var(--muted);
  }
  .user time {
    text-align: right;
  }
  .chat-link {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: center;
    width: 100%;
    margin: 6px 0;
    padding: 4px;
    color: var(--accent);
    background: var(--raised);
    border-radius: 12px;
    border: 1px solid var(--line);
    white-space: normal;
  }
  .chat-link:only-child {
    margin: 0;
  }
  .bubble > .chat-link {
    margin-top: 12px;
  }
  .chat-link:focus-within {
    border-color: currentColor;
  }
  .chat-action {
    gap: 6px;
    min-height: 40px;
    padding: 6px 9px;
    font-size: 14px;
    font-weight: 700;
    line-height: 1.45;
    border-radius: 8px;
  }
  .chat-action:hover span {
    text-decoration: underline;
    text-underline-offset: 3px;
  }
  .copy-link {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 5px;
    min-height: 40px;
    min-width: 76px;
    padding: 0 6px;
    border-radius: 8px;
    background: var(--panel);
    color: var(--ink);
    font-weight: 650;
    font-size: 12px;
  }
  .copy-link svg {
    color: var(--accent);
    font-size: 15px;
  }
  .copy-link:hover {
    background: var(--bg);
  }
  .manual-copy {
    grid-column: 1 / -1;
    padding: 6px;
    font-size: 13px;
    color: var(--muted);
  }
  .manual-copy input {
    width: 100%;
    padding: 8px;
    border: 1px solid var(--line);
    border-radius: 6px;
    font-size: 16px;
    background: var(--panel);
    color: var(--ink);
  }
  .thinking {
    gap: 4px;
    font-size: 14px;
    color: var(--muted);
  }
  .thinking svg {
    margin: 0 5px 0 0;
  }
  .thinking i {
    width: 4px;
    height: 4px;
    background: var(--accent);
    border-radius: 50%;
    animation: bounce 1s infinite;
  }
  .thinking i:nth-child(3) {
    animation-delay: 0.12s;
  }
  .thinking i:nth-child(4) {
    animation-delay: 0.24s;
  }
  @keyframes bounce {
    35% {
      transform: translateY(-4px);
    }
  }

  .composer {
    flex: none;
    align-items: flex-end;
    gap: 8px;
    padding: 8px;
    margin: 0 var(--gutter) max(var(--gutter), env(safe-area-inset-bottom));
    border-radius: 19px;
    background: var(--bg);
    border: 1px solid color-mix(in srgb, var(--accent) 28%, transparent);
    transition:
      box-shadow 0.2s,
      border-color 0.2s;
  }
  .composer:focus-within {
    border-color: var(--accent);
    box-shadow: 0 0 0 4px var(--glow);
  }
  .composer textarea {
    flex: 1;
    min-width: 0;
    max-height: clamp(44px, 18dvh, 126px);
    background: none;
    border: none;
    outline: none;
    resize: none;
    font-size: 16px;
    line-height: 24px;
    padding: 9px 0 9px 7px;
  }
  .composer textarea::placeholder {
    color: var(--muted);
  }
  .composer button {
    width: 42px;
    height: 42px;
    justify-content: center;
    font-size: 21px;
    background: var(--fill);
    border-radius: 13px;
    color: white;
    transition:
      opacity 0.2s,
      transform 0.2s;
  }
  .composer button:disabled {
    opacity: 0.55;
    cursor: default;
  }
  .composer button:enabled:hover {
    transform: translateY(-2px);
  }
  @media (max-width: 600px) {
    &.MuiModal-root {
      --gutter: 16px;
    }
    .MuiPaper-root {
      width: 100%;
      height: var(--available);
      border: none;
      border-radius: 0;
      margin: 0;
    }
    .chat-top {
      padding-top: max(10px, env(safe-area-inset-top));
    }
    .welcome h3 {
      font-size: 25px;
    }
    .prompts button {
      padding: 13px 11px;
      font-size: 13px;
      gap: 9px;
    }
  }
  @media (max-height: 610px) {
    .chat-top {
      padding-block: 5px;
    }
    .orb {
      width: 48px;
      margin-bottom: 10px;
    }
    .welcome p {
      margin: 6px auto 12px;
    }
    .composer {
      margin-bottom: 10px;
    }
  }
`;
