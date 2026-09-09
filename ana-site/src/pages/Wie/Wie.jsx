import SubpageNav from '../../components/SubpageNav/SubpageNav';
import OrgGallery from '../../components/OrgGallery/OrgGallery';
import Contact from '../../components/Contact/Contact';
import './Wie.scss';

const STEPS = [
  {
    title: 'Webmaster',
    text: '[Conte como foi assumir esse primeiro papel: o que você fazia, o que aprendeu, algum projeto que tocou.]',
  },
  {
    title: 'Vice-presidente',
    text: '[Conte como foi a transição pra esse papel de mais responsabilidade — o que mudou na sua rotina e na forma de enxergar o grupo.]',
  },
  {
    title: 'Presidente',
    text: '[Conte como foi liderar o grupo: principais projetos conduzidos, desafios, conquistas, o que você mais tem orgulho de ter feito.]',
  },
];

// Baseado no que aparece nas próprias fotos/slides — edite os textos e
// adicione um `href` quando tiver um link (post, artigo, gravação etc).
const PROJECTS = [
  {
    title: 'Visitas à Casa da Criança Dr. João Moura',
    text: '[Conte mais sobre essa atividade: com que frequência, o que era feito nas visitas, o que isso significou pro grupo.]',
    tag: 'Ação social',
    href: '',
  },
  {
    title: 'Workshop de Power BI',
    text: '[Descreva o workshop: pra quem foi, o que foi ensinado, quantas pessoas participaram.]',
    tag: 'Capacitação',
    href: '',
  },
  {
    title: 'Apresentação sobre causas sociais apoiadas pelo grupo',
    text: '[Conte em que evento essa apresentação aconteceu e quais causas foram destacadas.]',
    tag: 'Apresentação',
    href: '',
  },
  {
    title: 'Evento com domos geodésicos — WIE UFCG e Engenheiras da Borborema',
    text: '[Conte sobre essa parceria/evento: o que rolou, com quem, e por que foi especial.]',
    tag: 'Parceria',
    href: '',
  },
  {
    title: 'Palestra sobre mulheres na inteligência artificial',
    text: '[Descreva a palestra: tema abordado, público, sua participação.]',
    tag: 'Palestra',
    href: '',
  },
  {
    title: 'Encontro de ramos estudantis do IEEE',
    text: '[Conte sobre esse encontro nacional: quantos ramos estiveram presentes, o que foi discutido, o que você levou de aprendizado.]',
    tag: 'Encontro nacional',
    href: '',
  },
];

// Espaço pra links de matérias, posts ou páginas onde você foi citada.
// Adicione um objeto pra cada menção: { title, source, href }.
const MENTIONS = [];

const PHOTOS = [
  { src: '/images/wie/bandeiras-wie-varias-universidades.jpeg', alt: 'Bandeiras do WIE de diversas universidades brasileiras', caption: 'Bandeiras do WIE de várias universidades' },
  { src: '/images/wie/apresentacao-causas-sociais.jpeg', alt: 'Apresentação sobre causas sociais apoiadas pelo grupo', caption: 'Apresentação sobre causas sociais' },
  { src: '/images/wie/apresentacao-casa-da-crianca-power-bi.jpeg', alt: 'Slide sobre visitas à Casa da Criança Dr. João Moura e workshop de Power BI', caption: 'Visitas à Casa da Criança e workshop de Power BI' },
  { src: '/images/wie/photobooth-ieee.jpeg', alt: 'Ana e colega em photobooth do IEEE', caption: 'Evento IEEE' },
  { src: '/images/wie/photobooth-ieee-solo.jpeg', alt: 'Ana em photobooth do IEEE', caption: 'Evento IEEE' },
  { src: '/images/wie/oficina-comunidade-escola.jpeg', alt: 'Grupo do WIE UFCG em atividade com bandeiras do IEEE em escola', caption: 'Atividade em escola, com a Universidade Federal de Campina Grande' },
  { src: '/images/wie/apresentacao-ingenheiras-borborema.jpeg', alt: 'Apresentação do grupo Ingenheiras da Borborema', caption: 'Ingenheiras da Borborema' },
  { src: '/images/wie/domo-geodesico-ieee.jpeg', alt: 'Grupo em frente a domo geodésico com bandeiras do IEEE e da UFCG', caption: 'Evento com domos geodésicos' },
  { src: '/images/wie/domo-geodesico-grupo.jpeg', alt: 'Grupo das Ingenheiras da Borborema em frente a domo geodésico', caption: 'Ingenheiras da Borborema' },
  { src: '/images/wie/premio-casos-de-sucesso.jpeg', alt: 'Certificado de 2º lugar no concurso Casos de Sucesso, categoria Projeto WIE', caption: '2º lugar — Casos de Sucesso, categoria Projeto WIE' },
  { src: '/images/wie/encontro-nacional-ramos-ieee.jpeg', alt: 'Grande grupo com bandeiras de diversos ramos estudantis do IEEE', caption: 'Encontro de ramos estudantis do IEEE' },
  { src: '/images/wie/palestra-mulheres-ia.jpeg', alt: 'Grupo com bandeiras do WIE UFCG e do IEEE em palestra sobre mulheres na IA', caption: 'Palestra sobre mulheres na IA' },
];

export default function Wie() {
  return (
    <div className="wie-page">
      <SubpageNav label="IEEE WIE UFCG" />

      <header className="wie-hero section">
        <div className="container">
          <p className="wie-hero__kicker">IEEE Women in Engineering — UFCG</p>
          <h1>IEEE WIE UFCG</h1>
          <p className="wie-hero__lede">
            [Escreva aqui uma introdução maior sobre sua passagem pelo WIE:
            quando você entrou, o que te atraiu pro grupo, e o que esses três
            anos representaram pra sua formação e sua visão sobre mulheres
            na engenharia e na tecnologia.]
          </p>
        </div>
      </header>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Minha trajetória</h2>
          <div className="wie-journey">
            {STEPS.map((step, i) => (
              <article className="wie-step" key={step.title}>
                <div className="wie-step__num">{i + 1}</div>
                <div className="wie-step__body">
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="wie-award">
            <span className="wie-award__badge">🏆 Reconhecimento</span>
            <p className="wie-award__text">
              2º lugar no concurso <strong>Casos de Sucesso</strong>, na
              categoria <strong>Projeto WIE</strong>, pelo IEEE Seção
              Nordeste Brasil.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Projetos, palestras e apresentações</h2>
          <p className="section-lede">
            Algumas das atividades que fizeram parte da minha trajetória no grupo.
          </p>
          <div className="wie-projects">
            {PROJECTS.map((project) => (
              <article className="wie-project-card" key={project.title}>
                <span className="wie-project-card__tag">{project.tag}</span>
                <h3>{project.title}</h3>
                <p>{project.text}</p>
                {project.href ? (
                  <a href={project.href} target="_blank" rel="noopener noreferrer" className="wie-project-card__link">
                    Ver mais
                  </a>
                ) : (
                  <span className="wie-project-card__link wie-project-card__link--pending">
                    Link em breve
                  </span>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Onde fui citada</h2>
          {MENTIONS.length > 0 ? (
            <div className="wie-mentions">
              {MENTIONS.map((mention) => (
                <a
                  className="wie-mention"
                  key={mention.title}
                  href={mention.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="wie-mention__source">{mention.source}</span>
                  <span className="wie-mention__title">{mention.title}</span>
                </a>
              ))}
            </div>
          ) : (
            <p className="section-lede">
              Espaço reservado pra matérias, posts ou páginas onde você foi
              citada. Me manda os links quando tiver que eu já encaixo aqui.
            </p>
          )}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Registros</h2>
          <OrgGallery photos={PHOTOS} />
        </div>
      </section>

      <Contact />
    </div>
  );
}
