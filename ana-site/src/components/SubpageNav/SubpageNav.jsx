import { Link } from 'react-router-dom';
import './SubpageNav.scss';

export default function SubpageNav({ label }) {
  return (
    <nav className="subpage-nav">
      <div className="container subpage-nav__inner">
        <Link to="/" className="subpage-nav__back">← Ana Fernandes</Link>
        <span className="subpage-nav__label">{label}</span>
      </div>
    </nav>
  );
}
