import './Quotes.scss';

// Substitua pelos textos e frases reais da Ana.
// Cada item vira um bloco de destaque na página.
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
        <h2 className="section-title">Nas minhas palavras</h2>
        <div className="quotes__list">
          {QUOTES.map((quote, i) => (
            <blockquote className="quote" key={i}>
              <p>{quote.text}</p>
              <cite>{quote.context}</cite>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
