import SafeImage from "./SafeImage.jsx";
import { STATUS_LABEL } from "../utils/projectMeta.js";

// Carte générique : tout vient de l'objet "project" (voir projects.json).
export default function ProjectCard({ project, onOpen }) {
  const p = project;
  const placeholder = (
    <div className="project-cover placeholder" aria-hidden="true">
      <span className="mono">{p.title.slice(0, 2).toUpperCase()}</span>
    </div>
  );

  return (
    <article className="proj-card">
      {p.image ? (
        <SafeImage
          key={p.image}
          src={p.image}
          alt=""
          className="project-cover"
          fallback={placeholder}
        />
      ) : (
        placeholder
      )}

      <div className="proj-card-body">
        <div className="proj-badges">
          <span className={`badge status-${p.status}`}>
            {STATUS_LABEL[p.status]}
          </span>
          {p.featured && <span className="badge featured">★ Featured</span>}
          <span className="proj-category">{p.category}</span>
        </div>

        <h3>{p.title}</h3>
        {p.subtitle && <p className="proj-subtitle">{p.subtitle}</p>}
        <p className="proj-desc">{p.description}</p>

        {p.technologies.length > 0 && (
          <div className="stack-row">
            {p.technologies.map((t) => (
              <span className="chip" key={t}>
                {t}
              </span>
            ))}
          </div>
        )}

        <div className="proj-actions">
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => onOpen(p.id)}
          >
            Voir le détail
          </button>
          {p.github && (
            <a
              className="btn btn-ghost btn-sm"
              href={p.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>
          )}
          {p.demo && (
            <a
              className="btn btn-ghost btn-sm"
              href={p.demo}
              target="_blank"
              rel="noopener noreferrer"
            >
              Démo ↗
            </a>
          )}
          {p.isPrivate && !p.github && (
            <span className="badge private">Dépôt privé</span>
          )}
        </div>
      </div>
    </article>
  );
}
