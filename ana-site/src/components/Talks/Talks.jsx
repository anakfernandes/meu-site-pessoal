import "./Talks.scss";
const links = [
  [
    "Podcast · Coffee Tech",
    "IA Nossa de Cada Dia",
    "No Coffee Tech, contei como desenvolvemos uma solução com inteligência artificial durante um hackathon.",
    "Assistir no YouTube",
    "https://www.youtube.com/watch?v=JK_OAWVS5b4",
    "/images/podcast-coffee-tech.jpeg",
  ],
  [
    "Roda de conversa · Acampamento Inclusivo",
    "Juventude e ancestralidade no mundo digital",
    "Conversei com jovens sobre como a ancestralidade ganha novas formas de expressão nas redes.",
    "Ver no Instagram",
    "https://www.instagram.com/p/DYmrQFAEaM3/",
    "/images/roda-de-conversa.jpeg",
  ],
  [
    "Palestra e bate-papo · UNINASSAU",
    "Abertura do DevGirls em Campina Grande",
    "Na abertura do DevGirls, grupo criado por 24 estudantes da UNINASSAU, compartilhei minha experiência em projetos de extensão e os desafios que enfrentei como mulher na tecnologia.",
    "Ler matéria de Renato Araújo",
    "https://www.uninassau.edu.br/noticias/alunas-universitarias-iniciam-grupo-feminino-na-area-da-tecnologia",
  ],
];
export default function Talks() {
  return (
    <section id="participacoes" className="media">
      <div className="wide">
        <div className="mediaHeading">
          <h2>
            Entrevistas e <em>eventos</em>
          </h2>
          <span>2026</span>
        </div>
        <div className="features">
          {links.map(([kind, title, desc, cta, url, img], i) => (
            <a key={title} href={url} target="_blank" rel="noopener noreferrer">
              {img ? (
                <img src={img} alt="" />
              ) : (
                <time dateTime="2026-03-10">
                  <b>10</b>MAR 2026
                </time>
              )}
              <div>
                <span className="eyebrow">{kind}</span>
                <h3>{title}</h3>
                <p>{desc}</p>
                <strong>
                  {i === 0 ? "▶  " : ""}
                  {cta} ↗
                </strong>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
