import SectionTitle from "../components/SectionTitle.jsx";
import experience from "../data/experience.json";
import "./Experience.css";

export default function Experience() {
  return (
    <section id="experience">
      <div className="container">
        <SectionTitle eyebrow="04_experience" title="Experience" />
        <div className="log-card">
          <div className="log-header">{experience.title}</div>
          <div className="log-body">
            {experience.entries.map((e) => (
              <div className="log-entry" key={e.tag + e.text}>
                <span className="tag">[{e.tag}]</span>
                <span className="txt">
                  {e.text}
                  {e.note && (
                    <>
                      {" "}
                      <span className="dim">// {e.note}</span>
                    </>
                  )}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
