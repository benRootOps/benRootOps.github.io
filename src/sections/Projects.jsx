import { useMemo, useState } from "react";
import SectionTitle from "../components/SectionTitle.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import ProjectDetail from "../components/ProjectDetail.jsx";
import useProjects from "../hooks/useProjects.js";
import "./Projects.css";

export default function Projects() {
  const { status, projects, issues, error, reload } = useProjects();
  const [filter, setFilter] = useState("all"); // "all" | "featured" | nom de catégorie
  const [openId, setOpenId] = useState(null);

  const categories = useMemo(() => [...new Set(projects.map((p) => p.category))], [projects]);
  const hasFeatured = projects.some((p) => p.featured);

  // Si le filtre choisi n'existe plus (JSON modifié), on revient à "all".
  const activeFilter =
    filter === "all" || (filter === "featured" && hasFeatured) || categories.includes(filter) ? filter : "all";

  const visible = useMemo(() => {
    const list = projects.filter((p) =>
      activeFilter === "all" ? true : activeFilter === "featured" ? p.featured : p.category === activeFilter,
    );
    // Les projets mis en avant d'abord (tri stable : l'ordre du JSON est conservé sinon)
    return [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [projects, activeFilter]);

  const opened = projects.find((p) => p.id === openId) || null;
  const showFilters = projects.length > 1 && (categories.length > 1 || hasFeatured);
  const filters = [
    { id: "all", label: "Tous" },
    ...(hasFeatured ? [{ id: "featured", label: "★ Featured" }] : []),
    ...categories.map((c) => ({ id: c, label: c })),
  ];

  return (
    <section id="projects">
      <div className="container">
        <SectionTitle eyebrow="03_projects" title="Projects">
          Mes projets, terminés ou en cours : de l&apos;infrastructure sécurisée à
          l&apos;automatisation et au monitoring.
        </SectionTitle>

        {status === "loading" && (
          <p className="proj-state" role="status">// chargement des projets…</p>
        )}

        {status === "error" && (
          <div className="proj-state error" role="alert">
            <p>Impossible de charger les projets ({error}).</p>
            <button type="button" className="btn btn-ghost btn-sm" onClick={reload}>
              Réessayer
            </button>
          </div>
        )}

        {status === "ready" && (
          <>
            {import.meta.env.DEV && issues.length > 0 && (
              <div className="proj-dev-warning" role="note">
                <strong>[dev] projects.json :</strong> {issues.length} problème(s) détecté(s) — détails dans la
                console du navigateur.
                <ul>
                  {issues.map((i, n) => (
                    <li key={n}>
                      <code>{i.id}</code> — {i.message}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {showFilters && (
              <div className="filter-bar" role="group" aria-label="Filtrer les projets">
                {filters.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    className="filter-btn"
                    aria-pressed={activeFilter === f.id}
                    onClick={() => setFilter(f.id)}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            )}

            <p className="sr-only" aria-live="polite">{visible.length} projet(s) affiché(s)</p>

            {visible.length === 0 ? (
              <p className="proj-state">// aucun projet à afficher pour le moment</p>
            ) : (
              <div className="proj-grid">
                {visible.map((p) => (
                  <ProjectCard key={p.id} project={p} onOpen={setOpenId} />
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {opened && <ProjectDetail key={opened.id} project={opened} onClose={() => setOpenId(null)} />}
    </section>
  );
}