export default function PaperPlane() {
  return (
    <svg className="flight" viewBox="0 0 440 184" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="wing" x1="0" x2=".9" y1="0" y2=".8">
          <stop stopColor="#C1ECFF" />
          <stop offset=".54" stopColor="#889FFF" />
          <stop offset="1" stopColor="#7554EB" />
        </linearGradient>
        <linearGradient id="fold" x1=".25" x2=".9" y1="0" y2="1">
          <stop stopColor="#5777EC" />
          <stop offset="1" stopColor="#4830AB" />
        </linearGradient>
        <path id="glint" d="M0 -8Q1 -1 7 0Q1 1 0 8Q-1 1 -7 0Q-1 -1 0 -8Z" fill="currentColor" />
      </defs>
      <path
        className="trail"
        d="M2 73 C46 173 192 175 197 94 C200 32 114 57 143 107 C173 160 253 137 305 86"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.8"
        strokeDasharray="4 8"
      />
      <g className="stars">
        <use href="#glint" x="76" y="73" />
        <use href="#glint" x="249" y="49" />
        <use href="#glint" x="380" y="131" />
        <circle cx="299" cy="155" r="2.5" fill="currentColor" />
        <circle cx="105" cy="120" r="2" fill="currentColor" />
        <circle cx="215" cy="20" r="2" fill="currentColor" />
      </g>
      <g className="plane">
        <path d="M270 48L402 12L309 66Z" fill="url(#wing)" />
        <path d="M309 66L402 12L318 104Z" fill="url(#fold)" />
        <path d="M318 104L324 73L351 84Z" fill="#89A5FF" />
        <path d="M324 73L402 12L369 112Z" fill="url(#wing)" />
        <path d="M270 48L402 12L324 73" stroke="#DDEAFF" strokeWidth="1.5" strokeLinejoin="round" />
      </g>
    </svg>
  );
}
