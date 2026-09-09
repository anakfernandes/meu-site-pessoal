import SubpageNav from '../../components/SubpageNav/SubpageNav';
import OrgGallery from '../../components/OrgGallery/OrgGallery';
import Contact from '../../components/Contact/Contact';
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
    <>
      <SubpageNav label="AJURCC" />

      <header className="ajurcc-hero section">
        <div className="container">
          <p className="ajurcc-hero__kicker">Associação de Juventudes Cultura e Cidadania</p>
          <h1>AJURCC</h1>
          <p className="ajurcc-hero__lede">
            [Escreva aqui uma introdução maior sobre a AJURCC: quando você
            começou, o que a associação faz, e por que esse trabalho é
            importante pra você. Esse é o primeiro texto que quem visitar a
            página vai ler — vale a pena capturar o essencial da sua história
            aqui.]
          </p>
        </div>
      </header>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Minha jornada na AJURCC</h2>
          <div className="ajurcc-story">
            <p>
              [Conte aqui como você chegou na AJURCC, o que te motivou a
              começar, e como seu papel foi mudando ao longo do tempo —
              de educadora social a professora de informática, passando
              pelo Em Poder e Ação.]
            </p>
            <p>
              [Se quiser, adicione um segundo parágrafo sobre algum momento
              ou comunidade que marcou você — como as oficinas com as
              quilombolas de Boa Vista, a parceria com a Associação das
              Trabalhadoras Domésticas, ou o Festival Conecta Juventudes.]
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Em Poder e Ação</h2>
          <p className="section-lede">
            [Descreva o projeto Em Poder e Ação: objetivo, quem participa,
            como ele já está na 2ª edição, e o que muda na vida das pessoas
            que passam por ele.]
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Registros</h2>
          <p className="section-lede">
            Alguns momentos das turmas, oficinas e parcerias da AJURCC.
          </p>
          <OrgGallery photos={PHOTOS} />
        </div>
      </section>

      <Contact />
    </>
  );
}
