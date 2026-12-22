import SectionTitle from "../components/SectionTitle.jsx";
import profile from "../data/profile.json";
import repos from "../data/repos.json";
import "./GitHub.css";

const GH_PATH =
  "M9 18c-4.5 2-5-1-7-1m14 3v-3.9c0-1.1.3-1.8 1-2.4-3.3-.4-6.8-1.6-6.8-7.3 0-1.6.6-3 1.5-4-.2-.4-.7-2 .1-4 0 0 1.3-.4 4.2 1.6a14.3 14.3 0 0 1 7.6 0c2.9-2 4.2-1.6 4.2-1.6.8 2 .3 3.6.1 4a5.8 5.8 0 0 1 1.5 4c0 5.7-3.5 6.9-6.8 7.3.5.5 1 1.4 1 2.9V21";

export default function GitHub() {
  return (
    <section id="github">
      <div className="container">
        <SectionTitle eyebrow="06_github" title="Repositories">
          Le code, pas seulement le pitch.{" "}
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "var(--accent)", fontWeight: 600 }}
          >
            github.com/{profile.githubHandle} ↗
          </a>
        </SectionTitle>
        <div className="repo-grid">
          {repos.map((repo) => (
            <a
              className="repo-card"
              key={repo.name}
              // Sans "url" renseignée dans repos.json, la carte mène au profil GitHub
              href={repo.url || profile.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="repo-name">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d={GH_PATH} />
                </svg>
                {repo.name}
              </div>
              <p>{repo.description}</p>
              <div className="repo-lang">
                {repo.languages.map((l) => (
                  <span key={l.name}>
                    <span className="dotc" style={{ background: l.color }} />
                    {l.name}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
