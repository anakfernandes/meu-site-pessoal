import Reveal from '../Reveal/Reveal';
import './Statement.scss';

export default function Statement() {
  return (
    <section className="statement">
      <div className="container">
        <Reveal>
          <p className="statement__text">
            Acredito que tecnologia só transforma quando chega a quem mais
            precisa dela — e que ensinar é, antes de tudo, um ato de escuta.
          </p>
          <div className="statement__links">
            <a href="#portfolio">Portfólio</a>
            <a href="#participacoes">Participações</a>
            <a href="#historia">Minha história</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
