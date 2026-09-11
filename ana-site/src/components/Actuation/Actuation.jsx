import { Link } from 'react-router-dom';
import Reveal from '../Reveal/Reveal';
import './Actuation.scss';

// Troque `photo` pelo caminho de uma imagem real quando tiver
// (ex: '/images/ajurcc-01.jpg'), e complete/edite os textos com mais detalhes.
const PLACES = [
  {
    org: 'AJURCC',
    subtitle: 'Educação e cidadania',
    photo: '/images/ajurcc-em-poder-e-acao.jpeg',
    text: 'Educadora social e professora de informática, com atuação no projeto Em Poder e Ação — já na sua 2ª edição, em diversas comunidades da Paraíba.',
    items: [
      'Educadora social',
      'Professora de informática básica, incluindo comunidades de povos originários na Paraíba',
      'Educadora do projeto Em Poder e Ação (2ª edição)',
      'Tutora de front-end em parceria com Softex e MCTI',
    ],
    href: '/ajurcc',
  },
  {
    org: 'IEEE WIE UFCG',
    subtitle: 'Liderança estudantil',
    photo: '',
    text: 'Três anos de atuação no grupo Women in Engineering do IEEE na UFCG, passando por diferentes responsabilidades até a presidência.',
    items: [
      'Webmaster',
      'Vice-presidente',
      'Presidente',
    ],
    ordered: true,
    href: '/wie',
  },
];

export default function Actuation() {
  return (
    <section className="actuation section" id="atuacao">
      <h2 className="actuation__title section-title container">Minha atuação</h2>
      <div className="actuation__list">
        {PLACES.map((place, i) => (
          <Reveal as="article" delay={i * 100} className="actuation-block" key={place.org}>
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
                <Link to={place.href} className="actuation-block__link">
                  Ver página completa
                </Link>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
