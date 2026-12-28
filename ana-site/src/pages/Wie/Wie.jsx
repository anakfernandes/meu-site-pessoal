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


import PHOTOS from '../../WiePhotos';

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
                  ) : null}
                </article>
              </Reveal>
            ))}
          </div>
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
