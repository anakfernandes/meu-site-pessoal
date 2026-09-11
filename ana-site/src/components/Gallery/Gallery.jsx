import Reveal from '../Reveal/Reveal';
import './Gallery.scss';

// Troque cada `src` por uma foto real em /public/images/ (ex: '/images/oficina-01.jpg').
// O `alt` deve descrever a cena para quem usa leitor de tela.
const PHOTOS = [
  { src: '', alt: 'Oficina de informática básica em comunidade da Paraíba', caption: 'Oficina de informática básica' },
  { src: '', alt: 'Ana ministrando aula em comunidade de povos originários', caption: 'Aula em comunidade indígena' },
  { src: '', alt: 'Equipe do projeto Em Poder e Ação', caption: 'Projeto Em Poder e Ação' },
  { src: '', alt: 'Turma de tutoria de front-end', caption: 'Trilha de front-end — Softex/MCTI' },
  { src: '', alt: 'Ana como presidente do IEEE WIE UFCG', caption: 'IEEE WIE UFCG' },
  { src: '', alt: 'Bate-papo no evento DevGirls da UNINASSAU', caption: 'DevGirls — UNINASSAU' },
];

export default function Gallery() {
  return (
    <section className="gallery section" id="galeria">
      <div className="container">
        <h2 className="section-title">Galeria</h2>
        <p className="section-lede">
          Alguns registros dos projetos e das comunidades por onde passei.
        </p>
        <div className="gallery__grid">
          {PHOTOS.map((photo, i) => (
            <Reveal delay={i * 60} key={photo.caption}>
              <figure className="gallery__item">
                {photo.src ? (
                  <img src={photo.src} alt={photo.alt} />
                ) : (
                  <div className="gallery__placeholder" aria-hidden="true">
                    <span>Foto pendente</span>
                  </div>
                )}
                <figcaption>{photo.caption}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
