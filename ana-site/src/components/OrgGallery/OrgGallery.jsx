import './OrgGallery.scss';

export default function OrgGallery({ photos }) {
  return (
    <div className="org-gallery">
      {photos.map((photo) => (
        <figure className="org-gallery__item" key={photo.src}>
          <img src={photo.src} alt={photo.alt} loading="lazy" />
          {photo.caption && <figcaption>{photo.caption}</figcaption>}
        </figure>
      ))}
    </div>
  );
}
