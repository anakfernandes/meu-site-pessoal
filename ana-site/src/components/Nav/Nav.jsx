import './Nav.scss';

const LINKS = [
  { href: '#historia', label: 'História' },
  { href: '#atuacao', label: 'Atuação' },
  { href: '#portfolio', label: 'Portfólio' },
  { href: '#participacoes', label: 'Participações' },
  { href: '#galeria', label: 'Galeria' },
  { href: '#contato', label: 'Contato' },
];

export default function Nav() {
  return (
    <nav className="nav">
      <div className="nav__inner container">
        <a className="nav__brand" href="#topo">Ana Fernandes</a>
        <ul className="nav__links">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
        <div className="nav__social">
          <a href="https://www.linkedin.com/in/akfernandes/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="mailto:anakethylenfernandes@gmail.com">E-mail</a>
        </div>
      </div>
    </nav>
  );
}
