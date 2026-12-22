import SectionTitle from "../components/SectionTitle.jsx";
import profile from "../data/profile.json";
import "./Contact.css";

const ico = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  "aria-hidden": true,
};

const MAIL = (
  <svg {...ico}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m2 7 10 6 10-6" />
  </svg>
);
const LINKEDIN = (
  <svg {...ico}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);
const GITHUB = (
  <svg {...ico}>
    <path d="M9 18c-4.5 2-5-1-7-1m14 3v-3.9c0-1.1.3-1.8 1-2.4-3.3-.4-6.8-1.6-6.8-7.3 0-1.6.6-3 1.5-4-.2-.4-.7-2 .1-4 0 0 1.3-.4 4.2 1.6a14.3 14.3 0 0 1 7.6 0c2.9-2 4.2-1.6 4.2-1.6.8 2 .3 3.6.1 4a5.8 5.8 0 0 1 1.5 4c0 5.7-3.5 6.9-6.8 7.3.5.5 1 1.4 1 2.9V21" />
  </svg>
);
const PIN = (
  <svg {...ico}>
    <path d="M12 21s-8-6.5-8-12a8 8 0 0 1 16 0c0 5.5-8 12-8 12z" />
    <circle cx="12" cy="9" r="2.5" />
  </svg>
);

const WA = (
  <svg {...ico}>
    <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5z" />
  </svg>
);

// Lien officiel "Click to Chat" : https://wa.me/<numéro international sans +>?text=...
// Statique, sans backend ni clé API : compatible GitHub Pages.
// Tant que "whatsapp" est vide dans profile.json, rien n'est affiché.
function waLink(number, text) {
  const digits = String(number || "").replace(/\D/g, "");
  if (digits.length < 8) return "";
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export default function Contact() {
  const waDirect = waLink(profile.whatsapp, profile.whatsappMessage);

  // Le formulaire n'envoie rien : il ouvre le client mail avec le message pré-rempli.
  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = data.get("name");
    const email = data.get("email");
    const message = data.get("message");
    // Bouton "WhatsApp" du formulaire : ouvre la conversation avec le message pré-rempli
    if (e.nativeEvent.submitter?.dataset?.channel === "whatsapp") {
      const url = waLink(
        profile.whatsapp,
        `${message}\n\n— ${name} (${email})`,
      );
      if (url) window.open(url, "_blank", "noopener,noreferrer");
      return;
    }
    const subject = encodeURIComponent(`Contact portfolio — ${name}`);
    const body = encodeURIComponent(`${message}\n\n—\n${name}\n${email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact">
      <div className="container">
        <SectionTitle eyebrow="07_contact" title="Contact">
          Ouvert aux opportunités DevSecOps / Cloud Junior — Yaoundé ou remote.
        </SectionTitle>
        <div className="contact-grid">
          <ul className="contact-links">
            <li>
              {MAIL}
              <a href={`mailto:${profile.email}`}>
                <div className="lab">Email</div>
                <div className="val">{profile.email}</div>
              </a>
            </li>
            <li>
              {LINKEDIN}
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="lab">LinkedIn</div>
                <div className="val">{profile.linkedinHandle}</div>
              </a>
            </li>
            <li>
              {GITHUB}
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="lab">GitHub</div>
                <div className="val">{profile.githubHandle}</div>
              </a>
            </li>
            {waDirect && (
              <li>
                {WA}
                <a href={waDirect} target="_blank" rel="noopener noreferrer">
                  <div className="lab">WhatsApp</div>
                  <div className="val">Discuter sur WhatsApp</div>
                </a>
              </li>
            )}
            <li>
              {PIN}
              <div>
                <div className="lab">Location</div>
                <div className="val">{profile.location}</div>
              </div>
            </li>
          </ul>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="fname">Nom</label>
              <input
                type="text"
                id="fname"
                name="name"
                required
                placeholder="Votre nom"
                autoComplete="name"
              />
            </div>
            <div className="field">
              <label htmlFor="femail">Email</label>
              <input
                type="email"
                id="femail"
                name="email"
                required
                placeholder="vous@exemple.com"
                autoComplete="email"
              />
            </div>
            <div className="field">
              <label htmlFor="fmsg">Message</label>
              <textarea
                id="fmsg"
                name="message"
                required
                placeholder="Décrivez l'opportunité ou votre demande…"
              />
            </div>
            <div className="form-actions">
              <button
                type="submit"
                className="btn btn-primary"
                data-channel="email"
              >
                Send by Email
              </button>
              {waDirect && (
                <button
                  type="submit"
                  className="btn btn-ghost"
                  data-channel="whatsapp"
                >
                  Send on WhatsApp
                </button>
              )}
            </div>
            <p className="form-note">
              // Email : ouvre votre client mail avec le message pré-rempli
              {waDirect
                ? " · WhatsApp : ouvre la conversation avec le message pré-rempli"
                : ""}
              . Aucune donnée n&apos;est stockée sur ce site.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
