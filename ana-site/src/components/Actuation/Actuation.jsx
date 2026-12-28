import { Link } from "react-router-dom";
import { chapters } from "../../chapters";
import "./Actuation.scss";

export function Visual({ chapter }) {
  return chapter.image ? (
    <img src={chapter.image.src} alt={chapter.image.alt} />
  ) : (
    <div className="network" aria-hidden="true">
      <svg viewBox="0 0 480 300" fill="none">
        {Array.from({ length: 27 }, (_, i) => (
          <path
            key={i}
            d={
              "M-20 " +
              (245 + i * 3) +
              " Q135 " +
              (100 - i * 7) +
              " 265 157 T510 " +
              (10 + i * 7)
            }
            stroke="#67e4a7"
            opacity=".36"
          />
        ))}
        <path
          d="M0 65L110 107 194 51 265 157 373 62 480 101M110 107L158 233 265 157 355 242 480 101M194 51L373 62 355 242 453 301M0 179L110 107 265 157"
          stroke="#96e7bc"
          opacity=".58"
        />
        {[
          [110, 107],
          [194, 51],
          [265, 157],
          [373, 62],
          [158, 233],
          [355, 242],
        ].map(([x, y]) => (
          <g key={x}>
            <circle cx={x} cy={y} r="14" stroke="#aeefb9" opacity=".52" />
            <circle cx={x} cy={y} r="6" fill="#cbf9b5" />
          </g>
        ))}
      </svg>
      <span>Agents4Good</span>
    </div>
  );
}
export default function Actuation() {
  return (
    <section className="paths wide" id="atuacao">
      <h2>
        Minha <em>atuação</em>
      </h2>
      <div className="paths-grid">
        {chapters.map((c, i) => (
          <Link key={c.path} to={c.path} className="path-card">
            <Visual chapter={c} />
            <div>
              <span className="eyebrow">
                0{i + 1} &nbsp; / &nbsp; {c.tag}
              </span>
              <h3>{c.name}</h3>
              <p>{c.tagline}</p>
              <strong>
                Conhecer minha trajetória <span>↗</span>
              </strong>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
