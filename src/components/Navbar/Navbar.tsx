import ChatbotWidget from '../Chatbot/ChatbotWidget';
import { useState } from 'react';
import { FiMenu, FiX, FiSun, FiMoon, FiArrowUpRight } from 'react-icons/fi';
import { NAVIGATION_SECTIONS } from '../../utils/navigation';
import { useActiveSection } from '../../utils/useActiveSection';

interface Props {
  darkMode: boolean;
  onThemeChange: (dark: boolean) => void;
}

export default function Navbar({ darkMode, onThemeChange }: Props) {
  const { activeSection } = useActiveSection();
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <div className="wrap bar">
        <a
          className="brand"
          href="#about"
          onClick={() => setOpen(false)}
          aria-label="Biplab Mandal home"
        >
          <span>&lt;</span>BM<span>/&gt;</span>
        </a>
        <nav id="navigation" className={open ? 'open' : ''}>
          {NAVIGATION_SECTIONS.slice(0, -1).map(({ sectionId, label }) => (
            <a
              key={sectionId}
              href={'#' + sectionId}
              onClick={() => setOpen(false)}
              aria-current={activeSection === sectionId ? 'location' : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <div
          className="actions"
          onClick={(e) => {
            if (!(e.target as Element).closest('.menu')) setOpen(false);
          }}
        >
          <button
            className="icon"
            aria-label={darkMode ? 'Use light theme' : 'Use dark theme'}
            onClick={() => onThemeChange(!darkMode)}
          >
            {darkMode ? <FiSun /> : <FiMoon />}
          </button>
          <ChatbotWidget />
          <a href="#contact" className="btn compact" onClick={() => setOpen(false)}>
            Let's talk <FiArrowUpRight />
          </a>
          <button
            className="icon menu"
            aria-label="Toggle navigation"
            aria-controls="navigation"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>
    </header>
  );
}
