import {
  FiArrowDownRight,
  FiDownload,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin
} from 'react-icons/fi';
import Portrait from './Portrait';
import { chatbotProfile as profile } from '../../data/chatbotProfile';

export default function HeroSection() {
  return (
    <section id="about" className="hero">
      <div className="wrap intro">
        <div className="copy">
          <div className="eyebrow">
            <i /> Hello, I'm
          </div>
          <h1>
            {profile.name}
            <span>.</span>
          </h1>
          <p className="hero-headline">
            Frontend Engineer <span>|</span> React &amp; TypeScript
            <span className="headline-divider"> | </span>
            <span className="headline-focus">AI-Powered Web &amp; Mobile Applications</span>
          </p>
          <p className="summary">
            Frontend Developer skilled in{' '}
            <strong>React.js, TypeScript, JavaScript, and Ionic</strong>. Experienced in responsive
            web and mobile applications, <span>REST APIs</span>, and interactive maps. Proficient in
            performance optimization, <span>AI integration, and Git.</span>
          </p>
          <div className="actions">
            <a className="btn primary" href="#projects">
              View projects <FiArrowDownRight />
            </a>
            <a className="btn" href={profile.cvDownloadPath} download>
              <FiDownload /> Resume
            </a>
          </div>
          <div className="socials">
            <a aria-label="GitHub" href={profile.socialLinks.github}>
              <FiGithub />
            </a>
            <a aria-label="LinkedIn" href={profile.socialLinks.linkedin}>
              <FiLinkedin />
            </a>
            <a aria-label="Contact Biplab" href="#contact">
              <FiMail />
            </a>
            <span>
              <FiMapPin /> {profile.location}
            </span>
          </div>
        </div>
        <Portrait name={profile.name} />
      </div>
    </section>
  );
}
