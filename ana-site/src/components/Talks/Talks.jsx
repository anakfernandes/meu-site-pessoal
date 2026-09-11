import Reveal from '../Reveal/Reveal';
import './Talks.scss';

const TALKS = [
  {
    year: '2026',
    kind: 'Podcast',
    title: 'Coffee Tech: IA Nossa de Cada Dia',
    text: 'Apresentei uma solução desenvolvida em hackathon usando inteligência artificial.',
    href: 'https://www.youtube.com/watch?v=JK_OAWVS5b4',
    cta: 'Assistir no YouTube',
    photo: '/images/podcast-coffee-tech.jpeg',
  },
  {
    year: '2026',
    kind: 'Bate-papo',
    title: 'Vivência DevGirls — UNINASSAU Campina Grande',
    text: 'Bate-papo sobre minha atuação em projetos de extensão voltados à inserção de mulheres na tecnologia, no encontro do grupo DevGirls – Mulheres na Tecnologia.',
    href: 'https://www.uninassau.edu.br/noticias/alunas-universitarias-iniciam-grupo-feminino-na-area-da-tecnologia',
    cta: 'Ler matéria',
    photo: '',
  },
  {
    year: '2026',
    kind: 'Roda de conversa',
    title: 'Como os jovens reescrevem sobre ancestralidade no mundo digital',
    text: 'Roda de conversa no Acampamento Inclusivo, discutindo a relação entre juventude, ancestralidade e presença digital.',
    href: 'https://www.instagram.com/p/DYmrQFAEaM3/',
    cta: 'Ver no Instagram',
    photo: '/images/roda-de-conversa.jpeg',
  },
];

export default function Talks() {
  return (
    <section className="talks section" id="participacoes">
      <div className="container">
        <h2 className="section-title">Participações especiais</h2>
        <div className="talks__list">
          {TALKS.map((talk, i) => (
            <Reveal delay={i * 100} key={talk.title}>
              <a
                className="talk"
                href={talk.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="talk__photo" aria-hidden={talk.photo ? undefined : 'true'}>
                  {talk.photo ? (
                    <img src={talk.photo} alt={talk.title} />
                  ) : (
                    <span>Imagem pendente</span>
                  )}
                </div>
                <div className="talk__meta">
                  <span className="talk__kind">{talk.kind}</span>
                  <span className="talk__year">{talk.year}</span>
                </div>
                <h3 className="talk__title">{talk.title}</h3>
                <p className="talk__text">{talk.text}</p>
                <span className="talk__cta">{talk.cta}</span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
