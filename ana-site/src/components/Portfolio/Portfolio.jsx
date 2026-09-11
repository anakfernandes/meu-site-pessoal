import Reveal from '../Reveal/Reveal';
import './Portfolio.scss';

// Projetos de código — troque pelos seus repositórios reais.
// `href` vazio mostra "Em breve" no lugar do link.
const CODE_PROJECTS = [
  {
    title: 'Nome do projeto',
    text: 'Descreva em uma ou duas frases o que o projeto faz e quais tecnologias você usou.',
    tags: ['React', 'Node.js'],
    href: '',
  },
  {
    title: 'Nome do projeto',
    text: 'Descreva em uma ou duas frases o que o projeto faz e quais tecnologias você usou.',
    tags: ['Python'],
    href: '',
  },
  {
    title: 'Solução do hackathon',
    text: 'Descreva a solução de IA apresentada no podcast Coffee Tech: IA Nossa de Cada Dia.',
    tags: ['IA'],
    href: '',
  },
];

// Projetos sociais e comunitários — troque pelas informações reais de cada um.
const COMMUNITY_PROJECTS = [
  {
    title: 'Em Poder e Ação — 2ª edição',
    text: 'Descreva o impacto do projeto: quantas pessoas participaram, o que foi trabalhado, resultados alcançados.',
    tags: ['AJURCC'],
    href: '',
  },
  {
    title: 'Oficinas de informática em comunidades indígenas',
    text: 'Descreva as oficinas: comunidades atendidas, conteúdo ensinado, resultados observados.',
    tags: ['Educação'],
    href: '',
  },
  {
    title: 'Trilha de front-end — Softex/MCTI',
    text: 'Descreva a trilha que você tutorou: número de turmas, conteúdo, projetos finais dos alunos.',
    tags: ['Tutoria'],
    href: '',
  },
];

function ProjectCard({ project, variant }) {
  return (
    <article className={`project-card${variant ? ` project-card--${variant}` : ''}`}>
      <h3>{project.title}</h3>
      <p>{project.text}</p>
      <div className="project-card__tags">
        {project.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
      {project.href ? (
        <a
          className="project-card__link"
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          Ver projeto
        </a>
      ) : (
        <span className="project-card__link project-card__link--pending">
          Link em breve
        </span>
      )}
    </article>
  );
}

export default function Portfolio() {
  return (
    <section className="portfolio section" id="portfolio">
      <div className="container">
        <h2 className="section-title">Portfólio</h2>
        <p className="section-lede">
          Uma seleção de projetos de código e de projetos sociais que fazem
          parte da minha trajetória.
        </p>

        <h3 className="portfolio__group-title">Projetos de código</h3>
        <div className="portfolio__grid">
          {CODE_PROJECTS.map((project, i) => (
            <Reveal delay={i * 80} key={project.title}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        <h3 className="portfolio__group-title portfolio__group-title--spaced">
          Projetos sociais e comunitários
        </h3>
        <div className="portfolio__grid">
          {COMMUNITY_PROJECTS.map((project, i) => (
            <Reveal delay={i * 80} key={project.title}>
              <ProjectCard project={project} variant="community" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
