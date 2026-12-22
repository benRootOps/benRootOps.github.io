import { useEffect, useRef, useState } from "react";
import SafeImage from "./SafeImage.jsx";
import { asset } from "../utils/asset.js";
import { STATUS_LABEL } from "../utils/projectMeta.js";

const svgProps = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, "aria-hidden": true };
const CHECK = (
  <svg {...svgProps}>
    <polyline points="20 6 9 17 4 12" />
  </svg>
);
const SHIELD = (
  <svg {...svgProps}>
    <path d="M12 2 3 6v6c0 5 4 8.5 9 10 5-1.5 9-5 9-10V6l-9-4z" />
  </svg>
);
const PLANNED = (
  <svg {...svgProps}>
    <circle cx="12" cy="12" r="9" strokeDasharray="3 3" />
  </svg>
);

// **gras** dans un texte du JSON -> <strong>, sans jamais injecter de HTML.
function inline(text) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));
}

function Column({ title, items, icon, className }) {
  return (
    <div className="project-col">
      <h4>{title}</h4>
      <ul className={className}>
        {items.map((item) => (
          <li key={item}>
            {icon}
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Shot({ item, title, mobile }) {
  const [ok, setOk] = useState(true);
  if (!ok) return null;
  return (
    <div className={mobile ? undefined : "shot-card"}>
      <a href={asset(item.src)} target="_blank" rel="noopener noreferrer">
        <SafeImage src={item.src} alt={item.alt || item.caption || title} onFail={() => setOk(false)} />
      </a>
      {item.caption && <div className="shot-cap">{item.caption}</div>}
    </div>
  );
}

function Architecture({ data, title }) {
  const [ok, setOk] = useState(true);
  if (!ok) return null;
  return (
    <div className="arch-wrap">
      <h4>Architecture</h4>
      <a href={asset(data.src)} target="_blank" rel="noopener noreferrer" className="arch-image-wrap">
        <SafeImage src={data.src} alt={data.alt || `Architecture de ${title}`} onFail={() => setOk(false)} />
      </a>
      {data.caption && <p className="arch-caption">{data.caption}</p>}
    </div>
  );
}

function Highlight({ data, title }) {
  const [ok, setOk] = useState(true);
  if (!ok) return null;
  return (
    <div className="siem-block">
      {data.title && <h4>{data.title}</h4>}
      <div className="siem-frame">
        {data.frameTitle && (
          <div className="terminal-bar">
            <span className="r" />
            <span className="y" />
            <span className="g" />
            <span className="title">{data.frameTitle}</span>
          </div>
        )}
        <a href={asset(data.image)} target="_blank" rel="noopener noreferrer">
          <SafeImage src={data.image} alt={data.alt || title} onFail={() => setOk(false)} />
        </a>
      </div>
      {data.note && <p className="siem-note">{inline(data.note)}</p>}
    </div>
  );
}

export default function ProjectDetail({ project, onClose }) {
  const p = project;
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const columns = [
    p.features.length > 0 && { title: "Features", items: p.features, icon: CHECK, cls: "feature-list" },
    p.achievements.length > 0 && { title: "Achievements", items: p.achievements, icon: SHIELD, cls: "achieve-list" },
    p.details.length > 0 && { title: "Details", items: p.details, icon: CHECK, cls: "feature-list" },
    p.planned.length > 0 && { title: "Roadmap // à venir", items: p.planned, icon: PLANNED, cls: "feature-list" },
  ].filter(Boolean);

  const desktopShots = p.gallery.filter((g) => g.kind !== "mobile");
  const mobileShots = p.gallery.filter((g) => g.kind === "mobile");

  return (
    <dialog
      ref={ref}
      className="project-dialog"
      aria-labelledby="project-dialog-title"
      onClose={onClose}
      onClick={(e) => {
        // clic sur le fond (le <dialog> lui-même) = fermer
        if (e.target === ref.current) ref.current.close();
      }}
    >
      <div className="dialog-bar">
        <button type="button" className="icon-btn" onClick={() => ref.current.close()} aria-label="Fermer le détail">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="project-card">
        <div className="project-top">
          <div className="project-tag">
            {p.category} · {STATUS_LABEL[p.status]}
            {p.featured ? " · ★ Featured" : ""}
          </div>
          <h3 id="project-dialog-title">{p.title}</h3>
          {p.subtitle && <p className="proj-subtitle">{p.subtitle}</p>}
          <p className="proj-lead">{inline(p.description)}</p>
          {p.technologies.length > 0 && (
            <div className="stack-row">
              {p.technologies.map((t) => (
                <span className="chip" key={t}>{t}</span>
              ))}
            </div>
          )}
          {(p.github || p.demo || p.isPrivate) && (
            <div className="proj-actions" style={{ marginBottom: 28 }}>
              {p.github && (
                <a className="btn btn-ghost btn-sm" href={p.github} target="_blank" rel="noopener noreferrer">
                  GitHub ↗
                </a>
              )}
              {p.demo && (
                <a className="btn btn-ghost btn-sm" href={p.demo} target="_blank" rel="noopener noreferrer">
                  Démo ↗
                </a>
              )}
              {p.isPrivate && !p.github && <span className="badge private">Dépôt privé</span>}
            </div>
          )}
        </div>

        {columns.length > 0 && (
          <div className="project-body" style={{ "--cols": Math.min(columns.length, 3) }}>
            {columns.map((c) => (
              <Column key={c.title} title={c.title} items={c.items} icon={c.icon} className={c.cls} />
            ))}
          </div>
        )}

        {p.architecture && <Architecture data={p.architecture} title={p.title} />}

        {p.gallery.length > 0 && (
          <div className="shots-wrap">
            <h4>Screenshots — Interface</h4>
            {desktopShots.length > 0 && (
              <div className="shot-grid">
                {desktopShots.map((g) => (
                  <Shot key={g.src} item={g} title={p.title} />
                ))}
              </div>
            )}
            {mobileShots.length > 0 && (
              <div className="mobile-shot-grid">
                {mobileShots.map((g) => (
                  <Shot key={g.src} item={g} title={p.title} mobile />
                ))}
              </div>
            )}
          </div>
        )}

        {p.highlight && <Highlight data={p.highlight} title={p.title} />}
      </div>
    </dialog>
  );
}