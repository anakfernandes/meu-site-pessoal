import SubpageNav from '../../components/SubpageNav/SubpageNav';
import OrgGallery from '../../components/OrgGallery/OrgGallery';
import Contact from '../../components/Contact/Contact';
import Reveal from '../../components/Reveal/Reveal';
import './Ajurcc.scss';

// Legendas tiradas do que aparece nas próprias fotos (faixas, banners).
// Fique à vontade pra reescrever cada uma com mais contexto quando for editar.
const PHOTOS = [
  { src: '/images/ajurcc/em-poder-e-acao-varanda.jpeg', alt: 'Equipe da AJURCC e do Em Poder e Ação com as faixas da associação', caption: 'AJURCC e Em Poder e Ação — 2ª edição' },
  { src: '/images/ajurcc/ajurcc-certificados-turma.jpeg', alt: 'Entrega de certificados a uma turma da AJURCC', caption: 'Entrega de certificados' },
  { src: '/images/ajurcc/festival-conecta-juventudes.jpeg', alt: 'Palco do 2º Festival Conecta Juventudes, em Barra de São Miguel', caption: '2º Festival Conecta Juventudes — Inclusão e Cultura Digital' },
  { src: '/images/ajurcc/em-poder-e-acao-quilombolas-boa-vista.jpeg', alt: 'Turma de certificados com bandeira dos Quilombolas de Santa Cruz, Boa Vista', caption: 'Em Poder e Ação com quilombolas de Boa Vista' },
  { src: '/images/ajurcc/em-poder-e-acao-quilombos-paraiba.jpeg', alt: 'Grupo com bandeira dos Quilombos da Paraíba', caption: 'Em Poder e Ação — Quilombos da Paraíba' },
  { src: '/images/ajurcc/em-poder-e-acao-certificados-mulheres.jpeg', alt: 'Mulheres com certificados do Em Poder e Ação', caption: 'Turma de mulheres formada' },
  { src: '/images/ajurcc/ajurcc-oficina-informatica-turma.jpeg', alt: 'Turma em oficina de informática com notebooks', caption: 'Oficina de informática' },
  { src: '/images/ajurcc/em-poder-e-acao-certificados-grupo.jpeg', alt: 'Grupo posando com certificados do Em Poder e Ação', caption: 'Formatura de turma' },
  { src: '/images/ajurcc/em-poder-e-acao-certificados-varanda.jpeg', alt: 'Grupo com certificados em ambiente coberto', caption: 'Entrega de certificados' },
  { src: '/images/ajurcc/ajurcc-em-poder-e-acao-sala-verde.jpeg', alt: 'Grupo segurando faixas da AJURCC e do Em Poder e Ação em sala verde', caption: 'AJURCC e Em Poder e Ação' },
  { src: '/images/ajurcc/em-poder-e-acao-roda-de-conversa-sala.jpeg', alt: 'Roda de conversa em sala de aula com faixa do Em Poder e Ação', caption: 'Roda de conversa em sala de aula' },
  { src: '/images/ajurcc/em-poder-e-acao-encontro-mulheres-premiacao.jpeg', alt: 'Encontro Mulheres em Mandato, com entrega de presente', caption: 'Programa Encontro Mulheres em Mandato' },
  { src: '/images/ajurcc/em-poder-e-acao-certificados-comunidade.jpeg', alt: 'Grupo com certificados em telhado de madeira', caption: 'Certificados em comunidade' },
  { src: '/images/ajurcc/ajurcc-trabalhadoras-domesticas.jpeg', alt: 'Encontro com a Associação das Trabalhadoras Domésticas de Campina Grande', caption: 'Parceria com a Associação das Trabalhadoras Domésticas de Campina Grande' },
  { src: '/images/ajurcc/em-poder-e-acao-reuniao-juventude.jpeg', alt: 'Roda de conversa com jovens do Em Poder e Ação', caption: 'Roda de conversa com a juventude' },
  { src: '/images/ajurcc/ajurcc-em-poder-e-acao-mulheres.jpeg', alt: 'Grupo de mulheres com faixas da AJURCC e do Em Poder e Ação', caption: 'AJURCC e Em Poder e Ação' },
  { src: '/images/ajurcc/roda-de-conversa-ancestralidade.jpeg', alt: 'Roda de conversa sobre ancestralidade no mundo digital', caption: 'Roda de conversa — Acampamento Inclusivo' },
  { src: '/images/ajurcc/oca-dos-encantados-1.jpeg', alt: 'Ana em frente à Oca dos Encantados', caption: 'Oca dos Encantados' },
  { src: '/images/ajurcc/oca-dos-encantados-2.jpeg', alt: 'Ana caminhando em direção à Oca dos Encantados', caption: 'Oca dos Encantados' },
];

export default function Ajurcc() {
  return (
    <div className="page-fade">
      <SubpageNav label="AJURCC" />

      <header className="ajurcc-hero section">
        <div className="container">
          <Reveal>
            <p className="ajurcc-hero__kicker">Associação de Juventudes Cultura e Cidadania</p>
            <h1>AJURCC</h1>
            <p className="ajurcc-hero__lede">
              {/* RASCUNHO — edite à vontade */}
              Sou educadora social e professora de informática básica na
              AJURCC. Ao longo desse caminho, dei aula em salas de aula, em
              quilombos e em comunidades de povos originários da Paraíba, e
              ajudei a levar tecnologia pra quem muitas vezes nunca teve
              acesso a ela. Foi essa organização que me ensinou que educação
              e cidadania andam sempre juntas.
            </p>
          </Reveal>
        </div>
      </header>

      <section className="section">
        <div className="container">
          <Reveal><h2 className="section-title">Minha jornada na AJURCC</h2></Reveal>
          <div className="ajurcc-story">
            <Reveal delay={80}>
              <p>
                {/* RASCUNHO — edite à vontade */}
                Comecei como educadora social, ensinando informática básica
                pra jovens e adultos. Com o tempo, passei a integrar o
                projeto Em Poder e Ação — hoje já na sua 2ª edição — e a
                levar oficinas de tecnologia pra comunidades de povos
                originários na Paraíba, sempre com a mesma ideia: tecnologia
                só faz sentido quando chega a quem mais precisa dela.
              </p>
            </Reveal>
            <Reveal delay={160}>
              <p>
                {/* RASCUNHO — edite à vontade */}
                Ao longo do caminho, tive a oportunidade de estar perto de
                histórias que me marcaram: as oficinas com as quilombolas de
                Boa Vista e dos Quilombos da Paraíba, a parceria com a
                Associação das Trabalhadoras Domésticas de Campina Grande, e
                o 2º Festival Conecta Juventudes, em Barra de São Miguel.
                Cada uma dessas comunidades me mostrou um jeito diferente de
                pensar cidadania e tecnologia juntas.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <h2 className="section-title">Em Poder e Ação</h2>
            <p className="section-lede">
              {/* RASCUNHO — edite à vontade */}
              O Em Poder e Ação é um projeto da AJURCC voltado para os
              direitos e a cidadania de jovens e mulheres negras, hoje já na
              sua 2ª edição. Ao longo da sua trajetória, passou por
              diferentes comunidades da Paraíba, formando turmas, entregando
              certificados e promovendo rodas de conversa sobre temas como
              ancestralidade, direitos e inclusão digital.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <h2 className="section-title">Registros</h2>
            <p className="section-lede">
              Alguns momentos das turmas, oficinas e parcerias da AJURCC.
            </p>
          </Reveal>
          <OrgGallery photos={PHOTOS} />
        </div>
      </section>

      <Contact />
    </div>
  );
}
