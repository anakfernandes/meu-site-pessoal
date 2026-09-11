import Reveal from '../Reveal/Reveal';
import './OrgGallery.scss';

export default function OrgGallery({ photos }) {
  return (
    <div className="org-gallery">
      {photos.map((photo, i) => (
        <Reveal delay={(i % 6) * 60} key={photo.src}>
          <figure className="org-gallery__item">
            <img src={photo.src} alt={photo.alt} loading="lazy" />
            {photo.caption && <figcaption>{photo.caption}</figcaption>}
          </figure>
        </Reveal>
      ))}
    </div>
  );
}
