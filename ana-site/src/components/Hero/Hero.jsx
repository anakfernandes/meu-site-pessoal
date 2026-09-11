import './Hero.scss';

export default function Hero() {
  return (
    <header className="hero" id="topo">
      <div className="hero__shapes" aria-hidden="true">
        <span className="hero__blob hero__blob--a" />
        <span className="hero__blob hero__blob--b" />
      </div>

      <div className="container hero__content">
        <p className="hero__kicker">Olá, eu sou</p>

        <h1 className="hero__name">
          Ana Fernandes
          <svg
            className="hero__underline"
            viewBox="0 0 320 20"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M4 14 Q 80 2, 160 13 T 316 12" />
          </svg>
        </h1>

        <p className="hero__lede">
          Estudante de Ciência da Computação, educadora social e apaixonada
          por levar tecnologia a <span className="accent-word">quem mais precisa dela</span>.
        </p>

        <div className="hero__links">
          <a className="btn btn--primary" href="mailto:anakethylenfernandes@gmail.com">
            Enviar e-mail
          </a>
          <a className="btn" href="https://www.linkedin.com/in/akfernandes/" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a className="btn" href="https://github.com/anakfernandes" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </div>
      </div>
    </header>
  );
}
