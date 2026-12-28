import { Link } from "react-router-dom";
import "./Portfolio.scss";

const projects = [
  {
    name: "Agents4Good",
    partners: "Kunumi",
    text: "Na equipe de Cidadania Digital, desenvolvo um chatbot sobre política. Uso Python e LangGraph para conectar as perguntas dos usuários a informações de documentos.",
    path: "/kunumi",
    label: "Conhecer o projeto",
  },
  {
    name: "Bolsa Futuro Digital",
    partners: "Softex, MCTI e AJURCC",
    text: "Fui tutora de duas turmas de desenvolvimento front-end. Acompanhei os alunos dos primeiros exercícios de lógica à criação de páginas interativas com JavaScript.",
    url: "https://github.com/anakfernandes/Bolsa-Futuro-Digital-Trilha--Front-End",
    label: "Ver exercícios",
  },
  {
    name: "Em Poder e Ação 1",
    partners: "AJURCC · Paraíba",
    text: "Na primeira edição, levamos oficinas de informática básica a cinco comunidades da Paraíba. Entre as turmas que acompanhei como educadora estava a de mulheres quilombolas de Santa Cruz, em Boa Vista.",
    path: "/ajurcc#em-poder-1",
    label: "Conhecer a primeira edição",
  },
  {
    name: "Em Poder e Ação 2",
    partners: "AJURCC · Campina Grande",
    text: "Na segunda edição, concentramos as atividades em Campina Grande. Trabalhei com jovens e mulheres negras em oficinas de informática e rodas de conversa sobre direitos, ancestralidade e inclusão digital.",
    path: "/ajurcc#em-poder-2",
    label: "Conhecer a segunda edição",
  },
];

export default function Portfolio() {
  return (
    <section className="work wide" id="portfolio">
      <h2>Projetos</h2>
      {projects.map(({ name, partners, text, path, url, label }) => (
        <article key={name}>
          <div>
            <span className="eyebrow">{partners}</span>
            <h3>{name}</h3>
          </div>
          <div>
            <p>{text}</p>
            {path && <Link to={path}>{label} →</Link>}
            {url && (
              <a href={url} target="_blank" rel="noopener noreferrer">
                {label} ↗
              </a>
            )}
          </div>
        </article>
      ))}
    </section>
  );
}
