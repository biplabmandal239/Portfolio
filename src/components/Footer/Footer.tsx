import { Bio } from '../../data/constants';
import { FiArrowUp } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="wrap">
      <span>© 2027 {Bio.name}</span>
      <div className="actions">
        <a href={Bio.github}>GitHub</a>
        <a href={Bio.linkedin}>LinkedIn</a>
        <a href={Bio.twitter}>X</a>
        <a href={Bio.facebook}>Facebook</a>
        <a className="icon" href="#about" aria-label="Back to top">
          <FiArrowUp />
        </a>
      </div>
    </footer>
  );
}
