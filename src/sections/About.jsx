import SectionTitle from "../components/SectionTitle.jsx";
import "./About.css";

// Chiffres factuels uniquement (voir l'audit) : pas de "production".
const STATS = [
  { num: "56", label: "jours de self-training DevSecOps" },
  { num: "1", label: "projet cloud full-stack (Cloud-ISSAM)" },
  { num: "k3s", label: "expérimentation Kubernetes" },
  { num: "SIEM", label: "module Python de détection d'intrusion" },
];

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <SectionTitle eyebrow="01_about" title="About Me" />
        <div className="about-grid">
          <div>
            <p>
              Je suis un <strong>DevSecOps junior</strong> passionné par les infrastructures
              cloud et la cybersécurité. Mon approche : traiter la sécurité comme une
              contrainte de conception dès le premier commit, pas comme une étape ajoutée à
              la fin.
            </p>
            <p>
              J&apos;ai développé une expérience pratique à travers un projet complet,{" "}
              <strong>Cloud-ISSAM</strong>, et un{" "}
              <strong>challenge intensif de 56 jours</strong> couvrant Docker, Kubernetes
              (k3s), l&apos;administration Linux et la sécurité système, du déploiement d&apos;un
              cluster jusqu&apos;au débogage des problèmes rencontrés en chemin.
            </p>
            <p>
              Je réalise et livre mes projets avec l&apos;aide de documentations, de tutoriels
              et d&apos;outils d&apos;IA, et mon autonomie progresse à chaque réalisation.
              L&apos;objectif : construire des architectures{" "}
              <strong>sécurisées et automatisées</strong>, du cloud au monitoring.
            </p>
          </div>
          <div className="stat-grid">
            {STATS.map((s) => (
              <div className="stat-card" key={s.num}>
                <div className="num">{s.num}</div>
                <div className="label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
