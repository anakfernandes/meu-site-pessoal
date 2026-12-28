import { useRef, useState } from "react";
import WIE from "../../WiePhotos";
import AJ from "../../AjurccPhotos";
import "./Gallery.scss";
const defaults = {
  Todas: [AJ[6], WIE[9], AJ[17], WIE[11], AJ[0], WIE[6], ...AJ, ...WIE],
  "Em Poder e Ação e AJURCC": AJ,
  "IEEE WIE": WIE,
};
defaults.Todas = [...new Set(defaults.Todas)];
export default function Gallery({ albums }) {
  const groups = albums
    ? { Todas: Object.values(albums).flat(), ...albums }
    : defaults;
  const [group, select] = useState("Todas"),
    [limit, show] = useState(6),
    [index, set] = useState(0);
  const dialog = useRef(null),
    photos = groups[group],
    active = photos[index];
  const step = (d) => set((i) => (i + d + photos.length) % photos.length);
  return (
    <section id="galeria" className="album wide">
      <h2>
        Projetos em <em>fotos</em>
      </h2>
      <div className="filters">
        {Object.keys(groups).map((name) => (
          <button
            key={name}
            aria-pressed={group === name}
            onClick={() => {
              select(name);
              show(6);
              set(0);
            }}
          >
            {name} · {groups[name].length}
          </button>
        ))}
      </div>
      <div className="tiles">
        {photos.slice(0, limit).map(({ src, alt, caption }, i) => (
          <button
            key={src}
            onClick={() => {
              set(i);
              dialog.current.showModal();
            }}
          >
            <img src={src} loading="lazy" alt={alt} />
            <span>{caption}</span>
          </button>
        ))}
      </div>
      {photos.length > limit && (
        <button className="more" onClick={() => show(limit + 6)}>
          Ver mais fotos ↓
        </button>
      )}
      <dialog
        ref={dialog}
        aria-label="Foto ampliada"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <button
          className="close"
          aria-label="Fechar"
          onClick={() => dialog.current.close()}
        >
          ×
        </button>
        <img src={active.src} alt={active.alt} />
        <div>
          <button aria-label="Anterior" onClick={() => step(-1)}>
            ←
          </button>
          <span aria-live="polite">
            {index + 1} / {photos.length} · {active.caption}
          </span>
          <button aria-label="Próxima" onClick={() => step(1)}>
            →
          </button>
        </div>
      </dialog>
    </section>
  );
}
