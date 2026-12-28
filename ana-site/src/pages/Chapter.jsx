import { useState } from "react";
import { Link } from "react-router-dom";
import { chapters } from "../chapters";
import { Visual } from "../components/Actuation/Actuation";
import Gallery from "../components/Gallery/Gallery";
import Contact from "../components/Contact/Contact";
import "./Chapter.scss";

function Demo() {
  const [i, change] = useState(-1);
  return (
    <div className="demo">
      <span className="eyebrow">Experimente · JavaScript</span>
      <p aria-live="polite">
        {i < 0
          ? "Qual será a mensagem da vez?"
          : ["Você teve sorte!", "Tente novamente!", "Acertou em cheio!"][i]}
      </p>
      <button
        onClick={() => change((i + 1 + Math.floor(Math.random() * 2)) % 3)}
      >
        Botão da Sorte ↗
      </button>
    </div>
  );
}
export default function Chapter({ chapter: c }) {
  return (
    <div className="chapter page-fade">
      <nav className="chapter-nav">
        <div className="wide">
          <Link to="/">← Ana Fernandes</Link>
          <div>
            {chapters.map((ch) => (
              <Link
                key={ch.path}
                aria-current={ch === c ? "page" : undefined}
                to={ch.path}
              >
                {ch.name}
              </Link>
            ))}
          </div>
        </div>
      </nav>
      <header>
        <div className="wide chapter-head">
          <div>
            <span className="eyebrow">{c.tag}</span>
            <h1>{c.name}</h1>
            <p>{c.intro}</p>
          </div>
          <Visual chapter={c} />
        </div>
      </header>
      <div className="wide passages">
        {c.sections.map((s, i) => (
          <div key={s.title}>
            <article id={s.id} className={"passage " + (i % 2 ? "reverse" : "")}>
              <div>
                <span className="eyebrow">{s.tag}</span>
                <h2>{s.title}</h2>
                {s.text && <p>{s.text}</p>}
                {s.note && <p>{s.note}</p>}
                {s.href && (
                  <a href={s.href} target="_blank" rel="noreferrer">
                    {s.label} ↗
                  </a>
                )}
              </div>
              {s.image && (
                <figure>
                  <img loading="lazy" src={s.image.src} alt={s.image.alt} />
                  <figcaption>{s.image.caption}</figcaption>
                </figure>
              )}
              {s.demo && <Demo />}
              {s.diagram && (
                <ol className="process">
                  {[
                    "Receber a pergunta",
                    "Buscar trechos relevantes",
                    "Gerar a resposta com contexto",
                  ].map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ol>
              )}
              {s.moments && (
                <div className="moments">
                  {s.moments.map(([t, p]) => (
                    <div key={t}>
                      <h3>{t}</h3>
                      <p>{p}</p>
                    </div>
                  ))}
                </div>
              )}
            </article>
            {i === 1 && c.reflection && (
              <aside>
                <span className="eyebrow">Reflexão de sala de aula</span>
                <p>{c.reflection}</p>
              </aside>
            )}
          </div>
        ))}
      </div>
      {c.media?.length > 0 && (
        <section className="wide features-list">
          <h2>
            Entrevistas e <em>vídeos</em>
          </h2>
          {c.media.map((m) => (
            <article key={m.url} className={m.reel ? "with-reel" : undefined}>
              <span className="eyebrow">
                {m.outlet} · {m.date}
              </span>
              <h3>{m.title}</h3>
              {m.description && <p>{m.description}</p>}
              <div className="media-actions"><a href={m.url} target="_blank" rel="noreferrer"><strong><span aria-hidden="true">▶</span> {m.label || "Abrir matéria"} ↗</strong></a>
              {m.duration && <small>{m.duration}</small>}
              {m.reel && <a href={m.reel} target="_blank" rel="noreferrer">Ver Reel do WIE ↗</a>}
              </div>
            </article>
          ))}
        </section>
      )}
      {c.albums && <Gallery key={c.path} albums={c.albums} />}
      <Contact />
    </div>
  );
}
