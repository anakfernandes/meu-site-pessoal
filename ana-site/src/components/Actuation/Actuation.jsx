import './Actuation.scss';

// Troque `photo` pelo caminho de uma imagem real quando tiver
// (ex: '/images/ajurcc-01.jpg'), e complete/edite os textos com mais detalhes.
const PLACES = [
  {
    org: 'AJURCC',
    subtitle: 'Educação e cidadania',
    photo: '/images/ajurcc-em-poder-e-acao.jpeg',
    text: 'Conte aqui um pouco mais sobre o seu trabalho na Associação de Juventudes Cultura e Cidadania — o que te motivou a começar, como é o dia a dia, alguma história marcante.',
    items: [
      'Educadora social',
      'Professora de informática básica, incluindo comunidades de povos originários na Paraíba',
      'Educadora do projeto Em Poder e Ação (2ª edição)',
      'Tutora de front-end em parceria com Softex e MCTI',
    ],
  },
  {
    org: 'IEEE WIE UFCG',
    subtitle: 'Liderança estudantil',
    photo: '',
    text: 'Conte aqui um pouco mais sobre sua trajetória no grupo Women in Engineering — o que aprendeu em cada etapa, projetos que conduziu, o que a experiência significou pra você.',
    items: [
      'Webmaster',
      'Vice-presidente',
      'Presidente',
    ],
    ordered: true,
  },
];

export default function Actuation() {
  return (
    <section className="actuation section" id="atuacao">
      <h2 className="actuation__title section-title container">Minha atuação</h2>
      <div className="actuation__list">
        {PLACES.map((place) => (
          <article className="actuation-block" key={place.org}>
            <div className="container actuation-block__grid">
              <div className="actuation-block__photo">
                {place.photo ? (
                  <img src={place.photo} alt={place.org} />
                ) : (
                  <div className="actuation-block__placeholder" aria-hidden="true">
                    <span>Foto pendente</span>
                  </div>
                )}
              </div>
              <div className="actuation-block__body">
                <p className="actuation-block__subtitle">{place.subtitle}</p>
                <h3>{place.org}</h3>
                <p className="actuation-block__text">{place.text}</p>
                {place.ordered ? (
                  <ol className="actuation-block__list">
                    {place.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ol>
                ) : (
                  <ul className="actuation-block__list">
                    {place.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
