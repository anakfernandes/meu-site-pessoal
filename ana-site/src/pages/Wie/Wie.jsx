import SubpageNav from '../../components/SubpageNav/SubpageNav';
import OrgGallery from '../../components/OrgGallery/OrgGallery';
import Contact from '../../components/Contact/Contact';
import Reveal from '../../components/Reveal/Reveal';
import './Wie.scss';

// RASCUNHOS — a sequência de atividades por etapa é uma suposição razoável
// com base no que apareceu nas fotos. Ajuste à vontade se a ordem real foi
// diferente.
const STEPS = [
  {
    title: 'Webmaster',
    text: 'Comecei no grupo como webmaster, cuidando da presença digital do WIE UFCG e mantendo a comunicação do grupo em dia. Foi minha porta de entrada pra conhecer de perto o trabalho da diretoria e as ações que o grupo desenvolvia.',
  },
  {
    title: 'Vice-presidente',
    text: 'Como vice-presidente, passei a apoiar diretamente a gestão do grupo, ajudando a organizar atividades como o workshop de Power BI e as visitas à Casa da Criança Dr. João Moura.',
  },
  {
    title: 'Presidente',
    text: 'Como presidente, liderei o grupo, representando o WIE UFCG em encontros como o Encontro Nacional de Ramos Estudantis do IEEE e conduzindo o projeto que nos rendeu o 2º lugar no concurso Casos de Sucesso, na categoria Projeto WIE.',
  },
];

const PROJECTS = [
  {
    title: 'Visitas à Casa da Criança Dr. João Moura',
    text: 'Atividade de ação social do grupo, com visitas periódicas à instituição, unindo voluntariado e aproximação com a comunidade.',
    tag: 'Ação social',
    href: '',
  },
  {
    title: 'Workshop de Power BI',
    text: 'Workshop voltado à capacitação em Power BI, promovido pelo grupo como parte das atividades de formação técnica.',
    tag: 'Capacitação',
    href: '',
  },
  {
    title: 'Apresentação sobre causas sociais apoiadas pelo grupo',
    text: 'Apresentação institucional sobre as causas sociais que o WIE UFCG apoia e como o grupo estrutura suas atividades de impacto.',
    tag: 'Apresentação',
    href: '',
  },
  {
    title: 'Evento com domos geodésicos — WIE UFCG e Engenheiras da Borborema',
    text: 'Participação num evento em parceria com o grupo Engenheiras da Borborema, reunindo diferentes iniciativas de mulheres na engenharia.',
    tag: 'Parceria',
    href: '',
  },
  {
    title: 'Palestra sobre mulheres na inteligência artificial',
    text: 'Palestra sobre a presença e os desafios das mulheres na área de inteligência artificial.',
    tag: 'Palestra',
    href: '',
  },
  {
    title: 'Encontro de ramos estudantis do IEEE',
    text: 'Encontro nacional que reuniu ramos estudantis do IEEE de diversas universidades brasileiras, um momento de troca entre grupos de todo o país.',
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
    <div className="wie-page page-fade">
      <SubpageNav label="IEEE WIE UFCG" />

      <header className="wie-hero section">
        <div className="container">
          <Reveal>
            <p className="wie-hero__kicker">IEEE Women in Engineering — UFCG</p>
            <h1>IEEE WIE UFCG</h1>
            <p className="wie-hero__lede">
              {/* RASCUNHO — edite à vontade */}
              Entrei pro grupo Women in Engineering do IEEE na UFCG movida
              pela vontade de estar perto de outras mulheres da engenharia e
              da tecnologia. Ao longo de três anos, passei por diferentes
              papéis dentro do grupo até chegar à presidência — uma
              experiência que uniu liderança, representatividade e ação
              social dentro e fora da universidade.
            </p>
          </Reveal>
        </div>
      </header>

      <section className="section">
        <div className="container">
          <Reveal><h2 className="section-title">Minha trajetória</h2></Reveal>
          <div className="wie-journey">
            {STEPS.map((step, i) => (
              <Reveal delay={i * 100} key={step.title}>
                <article className="wie-step">
                  <div className="wie-step__num">{i + 1}</div>
                  <div className="wie-step__body">
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="wie-award">
              <span className="wie-award__badge">🏆 Reconhecimento</span>
              <p className="wie-award__text">
                2º lugar no concurso <strong>Casos de Sucesso</strong>, na
                categoria <strong>Projeto WIE</strong>, pelo IEEE Seção
                Nordeste Brasil.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <h2 className="section-title">Projetos, palestras e apresentações</h2>
            <p className="section-lede">
              Algumas das atividades que fizeram parte da minha trajetória no grupo.
            </p>
          </Reveal>
          <div className="wie-projects">
            {PROJECTS.map((project, i) => (
              <Reveal delay={i * 80} key={project.title}>
                <article className="wie-project-card">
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
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal><h2 className="section-title">Onde fui citada</h2></Reveal>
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
            <Reveal delay={80}>
              <p className="section-lede">
                Espaço reservado pra matérias, posts ou páginas onde você foi
                citada. Me manda os links quando tiver que eu já encaixo aqui.
              </p>
            </Reveal>
          )}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal><h2 className="section-title">Registros</h2></Reveal>
          <OrgGallery photos={PHOTOS} />
        </div>
      </section>

      <Contact />
    </div>
  );
}
