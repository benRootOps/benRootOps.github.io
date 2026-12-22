import SectionTitle from "../components/SectionTitle.jsx";
import skills from "../data/skills.json";
import "./Skills.css";

const svg = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, "aria-hidden": true };

// Les icônes sont choisies par la clé "icon" de skills.json
const ICONS = {
  infra: (
    <svg {...svg}>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  ),
  security: (
    <svg {...svg}>
      <path d="M12 2 3 6v6c0 5 4 8.5 9 10 5-1.5 9-5 9-10V6l-9-4z" />
    </svg>
  ),
  dev: (
    <svg {...svg}>
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  ),
  monitoring: (
    <svg {...svg}>
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
    </svg>
  ),
};

export default function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <SectionTitle eyebrow="02_skills" title="Skills">
          Les outils et technologies que je pratique, regroupés par domaine. Pas de jauges
          ni de pourcentages : ce sont mes projets qui montrent ce que je sais faire.
        </SectionTitle>
        <div className="skills-grid">
          {skills.map((cat) => (
            <div className="skill-card" key={cat.id}>
              <div className="icon">{ICONS[cat.icon] ?? ICONS.dev}</div>
              <h3>{cat.title}</h3>
              <div className="chip-list">
                {cat.items.map((item) => (
                  <span className="chip" key={item}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
