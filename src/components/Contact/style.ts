import styled from 'styled-components';

export const ContactSection = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 0.84fr) minmax(0, 1.16fr);
  gap: clamp(38px, 6vw, 90px);
  align-items: center;
  --error: #ff96a6;
  .light & {
    --error: #af2440;
  }

  .invitation {
    position: relative;
  }
  .kicker {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 12px;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.17em;
    color: var(--accent);
  }
  .kicker::before {
    content: '';
    width: 30px;
    height: 2px;
    background: currentColor;
  }
  h2 {
    margin: 14px 0 18px;
    font-size: clamp(44px, 5vw, 74px);
  }
  .intro-text {
    max-width: 380px;
    font-size: 17px;
    color: var(--muted);
    line-height: 1.8;
  }
  .networks {
    display: flex;
    gap: 20px;
    margin-top: 25px;
    flex-wrap: wrap;
  }
  .networks a {
    display: flex;
    gap: 9px;
    align-items: center;
    font-size: 14px;
    font-weight: 700;
    padding: 7px 0;
    transition: color 0.2s;
  }
  .networks a:hover {
    color: var(--accent);
  }
  .networks svg {
    font-size: 18px;
    color: var(--accent);
  }
  .networks svg:last-child {
    color: var(--muted);
    font-size: 15px;
    transition: transform 0.2s;
  }
  .networks a:hover svg:last-child {
    transform: translate(2px, -2px);
  }

  .flight {
    width: 100%;
    display: block;
    color: var(--accent);
    margin-top: 28px;
    overflow: visible;
    pointer-events: none;
  }
  .plane {
    transform-box: fill-box;
    transform-origin: center;
    filter: drop-shadow(0 12px 18px #5670ff44);
    animation: glide 5s ease-in-out infinite;
  }
  .trail {
    opacity: 0.6;
    animation: trace 4s linear infinite;
  }
  .stars use {
    animation: twinkle 3s ease-in-out infinite alternate;
  }
  .stars use:nth-child(2) {
    animation-delay: -1.4s;
  }
  .stars use:last-of-type {
    animation-delay: -2.1s;
  }
  &[data-status='sent'] .plane {
    animation:
      deliver 1.35s ease-in-out,
      glide 5s 1.35s ease-in-out infinite;
  }
  @keyframes glide {
    0%,
    100% {
      transform: translate(0, 0) rotate(0);
    }
    50% {
      transform: translate(-7px, -10px) rotate(-5deg);
    }
  }
  @keyframes trace {
    to {
      stroke-dashoffset: -48;
    }
  }
  @keyframes twinkle {
    from {
      opacity: 0.15;
    }
    to {
      opacity: 1;
    }
  }
  @keyframes deliver {
    25% {
      transform: translate(44px, -26px) scale(0.75);
      opacity: 0;
    }
    26% {
      transform: translate(-240px, 32px) scale(0.5);
      opacity: 0;
    }
    60% {
      opacity: 1;
    }
  }

  form {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    padding: clamp(22px, 3vw, 36px);
    gap: 21px 16px;
    border: 1px solid transparent;
    border-radius: 26px;
    background:
      linear-gradient(var(--panel), var(--panel)) padding-box,
      linear-gradient(130deg, #93acff66, var(--line) 45%, #a886ff4a) border-box;
    box-shadow:
      0 18px 70px #040b2412,
      0 0 45px var(--glow);
  }
  form > :not(.from_email, .from_name) {
    grid-column: 1/-1;
  }
  h3 {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 4px;
  }
  h3 svg {
    color: var(--accent);
  }
  label {
    display: flex;
    align-items: center;
    gap: 9px;
    margin-bottom: 8px;
    font-size: 14px;
    font-weight: 700;
  }
  label span {
    color: var(--muted);
    font-size: 12px;
    font-weight: 500;
  }
  .control {
    position: relative;
  }
  .control svg {
    position: absolute;
    left: 14px;
    top: 50%;
    transform: translateY(-50%);
    color: var(--muted);
    pointer-events: none;
    transition: color 0.2s;
  }
  .control:focus-within svg {
    color: var(--accent);
  }
  input,
  textarea {
    display: block;
    width: 100%;
    padding: 12px 14px;
    background: color-mix(in srgb, var(--bg) 82%, var(--panel));
    border: 1px solid var(--line);
    border-radius: 12px;
    font-size: 16px;
    line-height: 1.55;
    transition:
      border-color 0.2s,
      box-shadow 0.2s,
      background-color 0.2s;
  }
  svg + input {
    padding-left: 40px;
  }
  textarea {
    min-height: 108px;
    resize: vertical;
  }
  input::placeholder,
  textarea::placeholder {
    color: var(--muted);
    opacity: 0.78;
    font-size: 14px;
  }
  input:hover,
  textarea:hover {
    border-color: color-mix(in srgb, var(--accent) 40%, transparent);
  }
  input:focus,
  textarea:focus {
    outline: none;
    background: var(--bg);
    border-color: var(--accent);
    box-shadow: 0 0 0 4px var(--glow);
  }
  [aria-invalid='true'] {
    border-color: var(--error);
  }
  .error {
    color: var(--error);
    margin-top: 6px;
    font-size: 13px;
    animation: rise 0.2s;
  }
  form > .error {
    margin: 0;
  }
  button {
    min-height: 52px;
    margin-top: 3px;
  }
  button svg {
    transition: transform 0.25s;
  }
  button:enabled:hover svg {
    transform: translate(3px, -3px);
  }
  button:disabled {
    transform: none;
    cursor: default;
  }
  &[data-status='sending'] button svg {
    animation: spin 1s linear infinite;
  }
  &[data-status='sent'] button {
    background: #11745d;
  }
  &[data-status='sent'] button svg {
    animation: rise 0.35s;
  }

  @media (max-width: 960px) {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.5fr);
    gap: 32px;
    .field {
      grid-column: 1/-1;
    }
  }
  @media (max-width: 740px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
    h2 {
      font-size: clamp(36px, 9vw, 48px);
    }
    .flight {
      width: 35%;
      position: absolute;
      right: 0;
      top: 0;
      margin: 0;
    }
    .intro-text {
      font-size: 15px;
      max-width: 470px;
    }
    .networks {
      margin-top: 12px;
    }
    form {
      padding: clamp(16px, 5vw, 26px);
      gap: 16px;
      border-radius: 20px;
    }
    h3 {
      font-size: 19px;
    }
  }
`;
