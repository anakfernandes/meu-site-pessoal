import { useState } from "react";
import WIE from "../../WiePhotos";
import AJ from "../../AjurccPhotos";
import "./Hero.scss";
const slides = [WIE[1], AJ[17], WIE[10], AJ[6]];
export default function Hero() {
  const [idx, set] = useState(0);
  const slide = slides[idx];
  return (
    <header className="cover" id="topo">
      <div className="wide split">
        <div>
          <span className="eyebrow">Campina Grande · Paraíba</span>
          <h1>
            Ana <em>Fernandes</em>
          </h1>
          <p>
            Comecei ensinando informática em comunidades da Paraíba. Hoje,
            desenvolvo agentes de IA para cidadania digital na{" "}
            <b>Kunumi Colab</b> e estudo Ciência da Computação na <b>UFCG</b>.
          </p>
          <div className="calls">
            <a href="#participacoes">
              Entrevistas e eventos <span>↓</span>
            </a>
            <a href="#galeria">Ver fotos ↗</a>
          </div>
        </div>
        <figure className="cover-photo">
          <img key={idx} src={slide.src} alt={slide.alt} />
          <figcaption aria-live="polite">
            <span>0{idx + 1} / 04</span>
            {slide.caption}
          </figcaption>
          <div>
            {[-1, 1].map((d) => (
              <button
                key={d}
                aria-label={d < 0 ? "Foto anterior" : "Próxima foto"}
                onClick={() => set((idx + 4 + d) % 4)}
              >
                {d < 0 ? "←" : "→"}
              </button>
            ))}
          </div>
        </figure>
      </div>
    </header>
  );
}
