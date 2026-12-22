import { useState } from "react";
import profile from "../data/profile.json";
import Terminal from "../components/Terminal.jsx";
import NodeCanvas from "../components/NodeCanvas.jsx";
import useReducedMotion from "../hooks/useReducedMotion.js";
import { asset } from "../utils/asset.js";
import "./Hero.css";

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  "aria-hidden": true,
};

export default function Hero() {
  const reduced = useReducedMotion();
  const [photoOk, setPhotoOk] = useState(true);

  return (
    <section className="hero" id="top">
      <NodeCanvas reducedMotion={reduced} />
      <div className="container hero-inner">
        <div>
          <div className="identity-row">
            {photoOk && (
              <img
                src={asset(profile.photo)}
                alt={`Photo de ${profile.name}`}
                onError={() => setPhotoOk(false)}
              />
            )}
            <div>
              <div className="id-name">{profile.name}</div>
              <div className="id-role">
                {profile.role} · {profile.location}
              </div>
            </div>
          </div>

          <div className="status-chip">
            <span className="dot" />
            OPEN TO JUNIOR DEVSECOPS / CLOUD ROLES
          </div>

          <h1>
            DevSecOps Junior <span className="accent">|</span>
            <br />
            Cloud, Infrastructure
            <br />
            &amp; Automation
          </h1>
          <p className="subtitle">
            Je conçois et déploie des projets autour de Docker, Kubernetes (k3s) et de
            l&apos;automatisation, avec la sécurité au cœur de la démarche. J&apos;avance
            avec la documentation, les tutoriels et les outils d&apos;IA, et mon autonomie
            progresse à chaque projet.
          </p>

          <div className="hero-ctas">
            <a href="#projects" className="btn btn-primary">View Projects</a>
            <a href="#contact" className="btn btn-ghost">Contact Me</a>
            <a href={asset(profile.cv)} className="btn btn-ghost" download>
              ↓ Resume (PDF)
            </a>
          </div>

          <div className="hero-meta">
            <div>
              <svg {...iconProps}>
                <path d="M12 21s-8-6.5-8-12a8 8 0 0 1 16 0c0 5.5-8 12-8 12z" />
                <circle cx="12" cy="9" r="2.5" />
              </svg>
              {profile.location}
            </div>
            <div>
              <svg {...iconProps}>
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m2 7 10 6 10-6" />
              </svg>
              {profile.email}
            </div>
          </div>
        </div>

        <Terminal />
      </div>
    </section>
  );
}
