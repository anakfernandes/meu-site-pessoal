import './Hero.scss';

export default function Hero() {
  return (
    <header className="hero" id="topo">
      <div className="container hero__grid">
        <div className="hero__text">
          <p className="hero__kicker">Ana Fernandes</p>
          <h1 className="hero__title">Oi, eu sou a Ana!</h1>
          <p className="hero__lede">
            Estudante de Ciência da Computação na UFCG, educadora social e
            professora de informática. Uso o que aprendo em sala de aula para
            levar tecnologia, autonomia e cidadania a comunidades da Paraíba —
            inclusive povos originários.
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
        <div className="hero__photo">
          {/* Troque por uma foto real: <img src="/images/ana-hero.jpg" alt="Ana Fernandes" /> */}
          <div className="hero__photo-placeholder" aria-hidden="true">
            <span>Sua foto aqui</span>
          </div>
        </div>
      </div>
    </header>
  );
}
