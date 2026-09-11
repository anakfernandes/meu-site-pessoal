import Reveal from '../Reveal/Reveal';
import './Quotes.scss';

const QUOTES = [
  {
    text: 'Escreva aqui uma frase ou reflexão sua — algo que resuma por que você faz o que faz.',
    context: 'Adicione o contexto (ex: sobre educação popular, sobre tecnologia, sobre comunidade)',
  },
];

export default function Quotes() {
  return (
    <section className="quotes section" id="frases">
      <div className="container">
        <Reveal><h2 className="section-title">Nas minhas palavras</h2></Reveal>
        <div className="quotes__list">
          {QUOTES.map((quote, i) => (
            <Reveal delay={i * 100} key={quote.text}>
              <blockquote className="quote">
                <p>{quote.text}</p>
                <cite>{quote.context}</cite>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
